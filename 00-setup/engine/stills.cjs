// node stills.cjs <bundle|build> <CompId> <outdir> <scale> sec sec ...   one browser, 4 pages: fast contact-sheet stills
const { bundle } = require("@remotion/bundler"); const { renderStill, selectComposition, openBrowser } = require("@remotion/renderer"); const path = require("path"), fs = require("fs");
(async () => { let [b, id, out, scale, ...secs] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true }); if (!fs.existsSync(path.join(b, "index.html"))) await bundle({ entryPoint: path.resolve("src/index.ts"), outDir: b });
  const br = await openBrowser("chrome"); const c = await selectComposition({ serveUrl: b, id, puppeteerInstance: br }); let i = 0;
  const w = async () => { while (i < secs.length) { const t = Number(secs[i++]); try { await renderStill({ composition: c, serveUrl: b, frame: Math.min(c.durationInFrames - 1, Math.round(t * c.fps)), output: path.join(out, t.toFixed(2).padStart(8, "0") + ".jpg"), imageFormat: "jpeg", scale: Number(scale), puppeteerInstance: br }); } catch (e) { console.log("ERR", t, String(e).slice(0, 300)); } } };
  await Promise.all([w(), w(), w(), w()]); await br.close({ silent: true }); process.exit(0); })();
