// Canvas-drawn textures for the 3D scenes, in the Nova identity (brand/BRAND.md): label, cap engraving,
// plaster wall, and the leaf-shadow gobo the key light projects — the same leaf shadow as the 2D stone background.
// «عود نوفا / OUD NOVA» is a Nova CONCEPT product for the reels (never presented as a client's perfume).
import { useEffect, useState } from "react";
import { continueRender, delayRender, random } from "remotion";
import * as THREE from "three";
import { AMIN, B } from "../brand";

const canvas = (w: number, h: number) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")!] as const;
};

const tex = (c: HTMLCanvasElement, srgb = true) => {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};

/** Olive sprig: stem + leaves, drawn like the brand ornament. */
const sprig = (g: CanvasRenderingContext2D, x: number, y: number, len: number, angle: number, color: string, w = 3) => {
  g.save();
  g.translate(x, y);
  g.rotate(angle);
  g.strokeStyle = color;
  g.fillStyle = color;
  g.lineWidth = w;
  g.beginPath();
  g.moveTo(0, 0);
  g.quadraticCurveTo(len * 0.5, -len * 0.12, len, 0);
  g.stroke();
  for (let i = 1; i <= 4; i++) {
    const px = (len * i) / 5;
    const side = i % 2 ? -1 : 1;
    g.save();
    g.translate(px, -len * 0.05);
    g.rotate(side * 0.7);
    g.beginPath();
    g.ellipse(len * 0.07, 0, len * 0.09, len * 0.03, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }
  g.restore();
};

const monogram = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, ink: string, accent: string) => {
  g.strokeStyle = accent;
  g.lineWidth = r * 0.07;
  g.beginPath();
  g.moveTo(cx, cy - r);
  g.lineTo(cx + r, cy);
  g.lineTo(cx, cy + r);
  g.lineTo(cx - r, cy);
  g.closePath();
  g.stroke();
  g.fillStyle = ink;
  g.font = `${r * 1.15}px Georgia, serif`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("N", cx, cy + r * 0.05);
};

export const makeLuxLabel = () => {
  const [c, g] = canvas(1024, 830);
  g.fillStyle = "#efe4cf";
  g.fillRect(0, 0, 1024, 830);
  // paper grain
  for (let i = 0; i < 9000; i++) {
    g.fillStyle = `rgba(120,95,60,${random(`lg${i}`) * 0.06})`;
    g.fillRect(random(`lx${i}`) * 1024, random(`ly${i}`) * 830, 2, 2);
  }
  // gold foil double frame
  g.strokeStyle = B.gold;
  g.lineWidth = 10;
  g.strokeRect(34, 34, 956, 762);
  g.lineWidth = 3;
  g.strokeRect(58, 58, 908, 714);
  monogram(g, 512, 190, 70, B.maroon, B.gold);
  g.textAlign = "center";
  g.textBaseline = "alphabetic";
  g.direction = "rtl";
  g.fillStyle = B.maroon;
  g.font = `170px ${AMIN}`;
  g.fillText("عود نوفا", 512, 470);
  g.direction = "ltr";
  g.fillStyle = B.gold;
  g.font = "52px Georgia, serif";
  g.fillText("O U D   N O V A", 512, 560);
  sprig(g, 300, 615, 180, 0, B.olive, 4);
  sprig(g, 724, 615, 180, Math.PI, B.olive, 4);
  g.fillStyle = B.ink;
  g.font = "34px Georgia, serif";
  g.fillText("EAU DE PARFUM  —  100 ml", 512, 700);
  return tex(c);
};

export const makeCheapLabel = () => {
  const [c, g] = canvas(1024, 512);
  g.fillStyle = "#f4f4f2";
  g.fillRect(0, 0, 1024, 512);
  g.fillStyle = "#8d8d8d";
  g.textAlign = "center";
  g.font = "64px Arial, sans-serif";
  g.fillText("PARFUM", 512, 250);
  g.font = "30px Arial, sans-serif";
  g.fillText("100 ml", 512, 310);
  return tex(c);
};

/** Brushed gold with an engraved monogram (front face of the cap). */
export const makeCapFace = () => {
  const [c, g] = canvas(512, 512);
  const grd = g.createLinearGradient(0, 0, 512, 512);
  grd.addColorStop(0, "#f3d27a");
  grd.addColorStop(0.5, B.gold);
  grd.addColorStop(1, "#9c6f12");
  g.fillStyle = grd;
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 260; i++) {
    g.strokeStyle = `rgba(255,255,255,${0.04 + random(`b${i}`) * 0.05})`;
    g.beginPath();
    const y = random(`by${i}`) * 512;
    g.moveTo(0, y);
    g.lineTo(512, y + 6);
    g.stroke();
  }
  // engraving = darker cut + light lip under it
  g.save();
  g.translate(2, 3);
  monogram(g, 256, 256, 120, "rgba(255,240,200,0.55)", "rgba(255,240,200,0.45)");
  g.restore();
  monogram(g, 256, 256, 120, "#7a5208", "#7a5208");
  return tex(c);
};

/** Plaster wall in the brand stone colours. */
export const makePlaster = () => {
  const [c, g] = canvas(1024, 1024);
  g.fillStyle = B.stone;
  g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 2600; i++) {
    const r = 6 + random(`pr${i}`) * 40;
    g.fillStyle = random(`pc${i}`) > 0.5 ? `rgba(255,250,240,${0.015 + random(`pa${i}`) * 0.025})` : `rgba(90,70,50,${0.01 + random(`pb${i}`) * 0.02})`;
    g.beginPath();
    g.arc(random(`px${i}`) * 1024, random(`py${i}`) * 1024, r, 0, Math.PI * 2);
    g.fill();
  }
  const t = tex(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};

/** Leaf-shadow gobo for the key light: white = light, dark leaves = shadow. */
export const makeLeafGobo = () => {
  const [c, g] = canvas(1024, 1024);
  g.fillStyle = "#ffffff";
  g.fillRect(0, 0, 1024, 1024);
  g.filter = "blur(10px)";
  for (let b = 0; b < 16; b++) {
    const x = random(`gx${b}`) * 1024;
    const y = random(`gy${b}`) * 1024;
    sprig(g, x, y, 320 + random(`gl${b}`) * 260, random(`ga${b}`) * Math.PI * 2, "rgba(20,14,8,0.95)", 10);
  }
  g.filter = "none";
  return tex(c, false);
};

export type NovaTextures = {
  luxLabel: THREE.Texture;
  cheapLabel: THREE.Texture;
  capFace: THREE.Texture;
  plaster: THREE.Texture;
  gobo: THREE.Texture;
};

/** All textures, built once the Amin font is ready (holds the render until then). */
export const useNovaTextures = (): NovaTextures | null => {
  const [t, setT] = useState<NovaTextures | null>(null);
  const [handle] = useState(() => delayRender("Nova 3D textures"));
  useEffect(() => {
    document.fonts.load(`100px ${AMIN}`).then(() => {
      setT({ luxLabel: makeLuxLabel(), cheapLabel: makeCheapLabel(), capFace: makeCapFace(), plaster: makePlaster(), gobo: makeLeafGobo() });
      continueRender(handle);
    });
  }, [handle]);
  return t;
};
