// Minimal stand-in for the Claude dashboard's `dash` API, so content/board/index.html
// also runs on a plain local server (python -m http.server). Supports what the board uses:
// file datasets (JSON), dash.calc, dash.data, dash.onData, dash.draw. Read-only, no sources panel.
(function () {
  const datasets = { posts: { url: "../posts.json" } };
  const store = {};
  const calcs = {};
  const onDataFns = [];
  const draws = {};

  const result = (id) => {
    if (calcs[id]) {
      const c = calcs[id];
      const inputs = c.inputs.map((i) => result(i));
      if (inputs.some((r) => r.status !== "ok")) return { status: "loading", data: [] };
      try {
        return { status: "ok", data: c.fn(...inputs.map((r) => r.data)) };
      } catch (e) {
        console.error(`calc ${id} failed`, e);
        return { status: "error", data: [], message: String(e) };
      }
    }
    return store[id] || { status: "missing", data: [] };
  };

  const runDraw = (name) => {
    const fn = draws[name];
    if (!fn) return;
    document.querySelectorAll(`[data-draw="${name}"]`).forEach((el) => {
      if (el.closest("[hidden]")) return;
      try {
        fn(el);
      } catch (e) {
        console.error(`draw ${name} failed`, e);
      }
    });
  };

  const refreshAll = () => {
    onDataFns.forEach((fn) => {
      try {
        fn();
      } catch (e) {
        console.error("onData failed", e);
      }
    });
    Object.keys(draws).forEach(runDraw);
  };

  window.dash = {
    data: (id) => result(id),
    calc: (id, def) => {
      calcs[id] = def;
    },
    onData: (fn) => {
      onDataFns.push(fn);
      fn();
    },
    draw: (name, fn) => {
      if (fn) draws[name] = typeof fn === "function" ? fn : (el) => fn.update(el, fn.mount(el));
      runDraw(name);
    },
    colors: ["#3d6fb6", "#b8b441", "#7a1f1d", "#d8a528", "#5b5e5c", "#b7aab1", "#10141c", "#660b15"],
    params: () => ({}),
    setParams: () => {},
    resetParams: () => {},
    setLink: () => {},
    refresh: () => load(),
  };

  // Re-run hidden-dependent drawings when a block becomes visible.
  new MutationObserver(() => Object.keys(draws).forEach(runDraw)).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["hidden"],
    subtree: true,
  });

  const load = () =>
    Promise.all(
      Object.entries(datasets).map(([id, d]) =>
        fetch(`${d.url}?t=${Date.now()}`)
          .then((r) => r.json())
          .then((data) => {
            const rows = Array.isArray(data) ? data : data.rows || data.data || [];
            store[id] = { status: "ok", data: rows, columns: rows[0] ? Object.keys(rows[0]) : [] };
          })
          .catch((e) => {
            store[id] = { status: "error", data: [], message: String(e) };
          }),
      ),
    ).then(refreshAll);

  window.dashShimLoad = load;
})();
