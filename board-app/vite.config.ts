import { defineConfig, type Connect } from "vite";
import react from "@vitejs/plugin-react";
import basicSsl from "@vitejs/plugin-basic-ssl";
import sirv from "sirv";
import path from "node:path";
import fs from "node:fs";
import os from "node:os";
import crypto from "node:crypto";
import { execFile } from "node:child_process";

// Repo root: content/posts.json is imported from there, and finished reels/slides
// (video/…) are served read-only under /media so the board can preview them.
const repo = path.resolve(__dirname, "..");
const python = process.env.PYTHON || "python";

// `npm run phone` = HTTPS on the Wi-Fi network so Salah's phone can record (mics need https).
// Off this PC, every /api/voice call must carry the key from the QR code.
const PHONE_PORT = 5443;
const tokenFile = path.join(__dirname, ".phone-token");
const phoneToken = () => {
  if (!fs.existsSync(tokenFile)) fs.writeFileSync(tokenFile, crypto.randomBytes(9).toString("base64url"));
  return fs.readFileSync(tokenFile, "utf-8").trim();
};
const lanIps = () =>
  Object.values(os.networkInterfaces()).flat()
    .filter((i) => i && i.family === "IPv4" && !i.internal && !/^169\.254\./.test(i.address))
    .map((i) => i!.address);

// ---------- voice studio API (local only) ----------
// Audio is read only from audio/ and recordings/; writes go only to audio/ and recordings/takes/.
const rel = (p: string) => path.relative(repo, p).split(path.sep).join("/");
const inside = (p: string, ...roots: string[]) => {
  const abs = path.resolve(repo, p);
  return roots.some((r) => abs.startsWith(path.join(repo, r) + path.sep)) ? abs : null;
};
const slug = (s: string) => s.trim().replace(/[^\w؀-ۿ.-]+/g, "-").replace(/^-+|-+$/g, "") || "voice";
const scriptId = (s: string | null) => (s && /^[\w.-]+$/.test(s) && fs.existsSync(path.join(repo, "scripts", `${s}.txt`)) ? s : null);
const scriptLines = (id: string) =>
  fs.readFileSync(path.join(repo, "scripts", `${id}.txt`), "utf-8").split(/\r?\n/)
    .map((l) => l.replace(/\[[^\]]*\]/g, "").trim()).filter(Boolean);

type Take = { file: string; pass: boolean; score: number; heard: string; reason: string; words: { text: string; ok: boolean }[]; at: string };
type Session = { script: string; lines: { text: string; takes: Take[]; chosen?: string }[] };
const sessionDir = (id: string) => path.join(repo, "recordings", "takes", id);
const loadSession = (id: string): Session => {
  const f = path.join(sessionDir(id), "session.json");
  const lines = scriptLines(id);
  const s: Session = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf-8")) : { script: id, lines: [] };
  // keep takes, but follow the current script text
  s.lines = lines.map((text, i) => ({ ...(s.lines[i] || { takes: [] }), text }));
  return s;
};
const saveSession = (s: Session) => {
  fs.mkdirSync(sessionDir(s.script), { recursive: true });
  fs.writeFileSync(path.join(sessionDir(s.script), "session.json"), JSON.stringify(s, null, 1));
};

function walkWav(dir: string, out: string[] = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (!/^(layers|_steps|\.cache|takes)/.test(e.name)) walkWav(p, out);
    } else if (/\.wav$/i.test(e.name) && !/\.(in|stage)\.wav$/i.test(e.name)) out.push(p);
  }
  return out;
}

const readBody = (req: Connect.IncomingMessage) =>
  new Promise<Buffer>((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on("data", (c: Buffer) => chunks.push(c));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });

/** Streams a file with HTTP Range support (iPhone Safari refuses to play audio without it). */
function sendFile(abs: string, req: Connect.IncomingMessage, res: import("node:http").ServerResponse, type: string) {
  const size = fs.statSync(abs).size;
  res.setHeader("Content-Type", type);
  res.setHeader("Accept-Ranges", "bytes");
  res.setHeader("Cache-Control", "no-store");
  const m = /^bytes=(\d*)-(\d*)$/.exec(String(req.headers.range || ""));
  if (m && (m[1] || m[2])) {
    const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
    const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
    if (start >= size || start > end) {
      res.statusCode = 416;
      res.setHeader("Content-Range", `bytes */${size}`);
      return res.end();
    }
    res.statusCode = 206;
    res.setHeader("Content-Range", `bytes ${start}-${end}/${size}`);
    res.setHeader("Content-Length", end - start + 1);
    return fs.createReadStream(abs, { start, end }).pipe(res);
  }
  res.setHeader("Content-Length", size);
  return fs.createReadStream(abs).pipe(res);
}

const runPy = (script: string, args: string[]) =>
  new Promise<string>((resolve, reject) =>
    execFile(python, [path.join(repo, "tools", script), ...args], { cwd: repo, env: { ...process.env, PYTHONUTF8: "1" }, maxBuffer: 4 << 20 },
      (err, stdout, stderr) => (err ? reject(new Error(stderr || err.message)) : resolve(stdout.trim()))));

const voiceApi = (phone: boolean): Connect.NextHandleFunction => async (req, res, next) => {
  const url = new URL(req.url || "/", "http://x");
  const json = (code: number, body: unknown) => {
    res.statusCode = code;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify(body));
  };
  const local = ["127.0.0.1", "::1", "::ffff:127.0.0.1"].includes(req.socket.remoteAddress || "");
  if (phone && !local && (req.headers["x-nova-key"] || url.searchParams.get("k")) !== phoneToken()) return json(401, { error: "المفتاح غلط، امسح الـQR من جديد" });
  try {
    if (url.pathname === "/phone-info") {
      return json(200, { ips: lanIps(), port: PHONE_PORT, token: phoneToken() });
    }
    if (url.pathname === "/sources") {
      const files = [...walkWav(path.join(repo, "recordings")), ...walkWav(path.join(repo, "audio"))]
        .filter((p) => !/[\\/]voice-previews[\\/]/.test(p) && !/[\\/]work[\\/](seg\d+|gap)\.wav$/.test(p))
        .map((p) => ({ path: rel(p), size: fs.statSync(p).size, mtime: fs.statSync(p).mtimeMs }))
        .sort((a, b) => b.mtime - a.mtime);
      return json(200, files);
    }
    if (url.pathname === "/file") {
      const abs = inside(url.searchParams.get("path") || "", "audio", "recordings");
      if (!abs || !fs.existsSync(abs)) return json(404, { error: "not found" });
      if (url.searchParams.get("play")) {
        // phones: AAC copy, cached by file + mtime
        const st = fs.statSync(abs);
        const key = crypto.createHash("sha1").update(`${abs}|${st.mtimeMs}`).digest("hex").slice(0, 16);
        const out = path.join(os.tmpdir(), "nova-play", `${key}.m4a`);
        if (!fs.existsSync(out)) await runPy("voice_util.py", ["preview", abs, out]);
        return sendFile(out, req, res, "audio/mp4");
      }
      return sendFile(abs, req, res, "audio/wav");
    }
    if (url.pathname === "/presets" && req.method === "GET") {
      const dir = path.join(repo, "audio", "presets");
      const list = fs.existsSync(dir)
        ? fs.readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf-8")))
        : [];
      return json(200, list);
    }
    if (url.pathname === "/presets" && req.method === "POST") {
      const body = JSON.parse((await readBody(req)).toString("utf-8"));
      const dir = path.join(repo, "audio", "presets");
      fs.mkdirSync(dir, { recursive: true });
      const file = path.join(dir, `${slug(body.name)}.json`);
      fs.writeFileSync(file, JSON.stringify({ name: body.name, params: body.params, saved: new Date().toISOString() }, null, 1));
      return json(200, { path: rel(file) });
    }
    if (url.pathname === "/denoise" && req.method === "POST") {
      const { path: src, amount } = JSON.parse((await readBody(req)).toString("utf-8"));
      const abs = inside(src, "audio", "recordings");
      if (!abs) return json(400, { error: "bad path" });
      const pct = Math.round(Number(amount) * 100);
      const out = path.join(repo, "audio", "studio-sources", `${path.parse(abs).name}-denoise${pct}.wav`);
      await runPy("voice_util.py", ["denoise", abs, out, String(amount)]);
      return json(200, { path: rel(out) });
    }
    if (url.pathname === "/declick" && req.method === "POST") {
      const { path: src } = JSON.parse((await readBody(req)).toString("utf-8"));
      const abs = inside(src, "audio", "recordings");
      if (!abs) return json(400, { error: "bad path" });
      const out = path.join(repo, "audio", "studio-sources", `${path.parse(abs).name}-declick.wav`);
      await runPy("voice_util.py", ["declick", abs, out]);
      return json(200, { path: rel(out) });
    }
    if (url.pathname === "/export" && req.method === "POST") {
      const folder = inside(url.searchParams.get("folder") || "audio", "audio") ?? path.join(repo, "audio");
      const name = slug(url.searchParams.get("name") || "studio");
      const preset = JSON.parse(Buffer.from(String(req.headers["x-preset"] || "e30="), "base64").toString("utf-8"));
      const tmp = path.join(os.tmpdir(), `nova-voice-${Date.now()}.wav`);
      fs.writeFileSync(tmp, await readBody(req));
      const out = path.join(folder, `${name}.wav`);
      await runPy("voice_util.py", ["finalize", tmp, out]);
      fs.unlinkSync(tmp);
      fs.writeFileSync(path.join(folder, `${name}.json`), JSON.stringify({ ...preset, exported: new Date().toISOString(), file: rel(out) }, null, 1));
      return json(200, { path: rel(out) });
    }

    // ---------- phone recorder ----------
    if (url.pathname === "/scripts") {
      const ids = fs.readdirSync(path.join(repo, "scripts"))
        .filter((f) => f.endsWith(".txt") && !/captions|-v\d|-final/.test(f))
        .map((f) => f.replace(/\.txt$/, ""));
      const list = ids.map((id) => {
        const s = loadSession(id);
        return { id, lines: s.lines.length, done: s.lines.filter((l) => l.chosen).length, mtime: fs.statSync(path.join(repo, "scripts", `${id}.txt`)).mtimeMs };
      }).sort((a, b) => b.mtime - a.mtime);
      return json(200, list);
    }
    if (url.pathname === "/session") {
      const id = scriptId(url.searchParams.get("script"));
      if (!id) return json(404, { error: "ما لقيت السكريبت" });
      return json(200, loadSession(id));
    }
    if (url.pathname === "/take" && req.method === "POST") {
      const id = scriptId(url.searchParams.get("script"));
      const line = Number(url.searchParams.get("line"));
      if (!id) return json(404, { error: "ما لقيت السكريبت" });
      const s = loadSession(id);
      if (!(line >= 0 && line < s.lines.length)) return json(400, { error: "bad line" });
      const n = s.lines[line].takes.length + 1;
      const file = `line-${String(line + 1).padStart(2, "0")}-take-${n}.wav`;
      fs.mkdirSync(sessionDir(id), { recursive: true });
      const abs = path.join(sessionDir(id), file);
      fs.writeFileSync(abs, await readBody(req));
      const check = JSON.parse(await runPy("take_check.py", [abs, s.lines[line].text]));
      const take: Take = { file, pass: check.pass, score: check.score, heard: check.heard, reason: check.reason, words: check.words, at: new Date().toISOString() };
      s.lines[line].takes.push(take);
      if (take.pass) s.lines[line].chosen = file;
      saveSession(s);
      return json(200, { ...take, path: rel(abs) });
    }
    if (url.pathname === "/choose" && req.method === "POST") {
      const id = scriptId(url.searchParams.get("script"));
      if (!id) return json(404, { error: "ما لقيت السكريبت" });
      const s = loadSession(id);
      const line = Number(url.searchParams.get("line"));
      const file = url.searchParams.get("file") || "";
      if (!s.lines[line]?.takes.some((t) => t.file === file)) return json(400, { error: "bad take" });
      s.lines[line].chosen = file;
      saveSession(s);
      return json(200, s);
    }
    if (url.pathname === "/assemble" && req.method === "POST") {
      const id = scriptId(url.searchParams.get("script"));
      if (!id) return json(404, { error: "ما لقيت السكريبت" });
      const out = path.join(repo, "audio", id.replace(/-test$/, ""), "work", "phone-assembled.wav");
      await runPy("assemble_takes.py", [sessionDir(id), out]);
      return json(200, { path: rel(out) });
    }
    next();
  } catch (e) {
    json(500, { error: String((e as Error).message || e).slice(-600) });
  }
};

export default defineConfig(({ mode }) => {
  const phone = mode === "phone";
  return {
    plugins: [
      react(),
      ...(phone ? [basicSsl()] : []),
      {
        name: "nova-media",
        configureServer(server) {
          server.middlewares.use("/media/video", sirv(path.join(repo, "video"), { dev: true }));
          server.middlewares.use("/api/voice", voiceApi(phone));
          if (phone) {
            server.httpServer?.once("listening", () => {
              const ip = lanIps()[0];
              console.log(`\n  📱 افتح من موبايلك: https://${ip}:${PHONE_PORT}/?rec=1&k=${phoneToken()}\n`);
            });
          }
        },
      },
    ],
    server: phone
      ? { port: PHONE_PORT, strictPort: true, host: "0.0.0.0", fs: { allow: [repo] } }
      : { port: 5180, strictPort: true, host: "127.0.0.1", fs: { allow: [repo] } },
  };
});
