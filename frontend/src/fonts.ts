import rajdhani500 from "@fontsource/rajdhani/files/rajdhani-latin-500-normal.woff2";
import rajdhani600 from "@fontsource/rajdhani/files/rajdhani-latin-600-normal.woff2";
import rajdhani700 from "@fontsource/rajdhani/files/rajdhani-latin-700-normal.woff2";

const STYLE_ID = "home-panel-fonts";

/**
 * Fonts have to be declared on the document, not inside a shadow root.
 * They ship inside the bundle, so the panel makes no request to a font CDN.
 */
export function loadFonts(): void {
  if (document.getElementById(STYLE_ID)) return;
  const faces = [
    [500, rajdhani500],
    [600, rajdhani600],
    [700, rajdhani700],
  ]
    .map(
      ([weight, url]) =>
        `@font-face{font-family:"Rajdhani";font-style:normal;font-display:swap;font-weight:${weight};src:url(${url}) format("woff2")}`,
    )
    .join("");
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = faces;
  document.head.append(style);
}
