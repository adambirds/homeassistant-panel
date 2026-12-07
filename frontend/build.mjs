import { build } from "esbuild";

await build({
  entryPoints: ["src/home-panel.ts"],
  outfile: "../custom_components/home_panel/frontend/home-panel.js",
  bundle: true,
  format: "esm",
  target: "es2022",
  minify: true,
  legalComments: "eof",
  loader: { ".css": "text", ".woff2": "dataurl" },
  logLevel: "info",
});
