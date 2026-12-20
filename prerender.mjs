import { createServer } from "vite";
import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

// Send the first screen with the HTML so visitors can see it before React starts.
const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: "custom",
  optimizeDeps: { noDiscovery: true },
});
try {
  const { App } = await vite.ssrLoadModule("/src/App.tsx");
  let html = await readFile("dist/index.html", "utf8");
  const stylesheet = html.match(
    /<link rel="stylesheet" crossorigin href="(\/assets\/[^"]+\.css)">/,
  );
  if (stylesheet) {
    const css = await readFile("dist" + stylesheet[1], "utf8");
    html = html.replace(stylesheet[0], () => "<style>" + css + "</style>");
  }
  const markup = renderToString(createElement(App));
  await writeFile(
    "dist/index.html",
    html.replace(
      '<div id="root"></div>',
      () => '<div id="root">' + markup + "</div>",
    ),
  );
} finally {
  await vite.close();
}
