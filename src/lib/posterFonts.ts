// Fonts for the share poster, embedded as data URLs so the picture renders the same offline.
// Only the faces the poster uses: Geist (Latin), Geist Mono (Latin), Noto Sans Ethiopic.
import geistLatin from "@fontsource-variable/geist/files/geist-latin-wght-normal.woff2?url";
import geistMonoLatin from "@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2?url";
import ethiopic400 from "@fontsource/noto-sans-ethiopic/files/noto-sans-ethiopic-ethiopic-400-normal.woff2?url";
import ethiopic700 from "@fontsource/noto-sans-ethiopic/files/noto-sans-ethiopic-ethiopic-700-normal.woff2?url";

async function dataUrl(url: string): Promise<string> {
  const blob = await (await fetch(url)).blob();
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });
}

const FACES: [family: string, weight: string, url: string][] = [
  ["Geist Variable", "100 900", geistLatin],
  ["Geist Mono Variable", "100 900", geistMonoLatin],
  ["Noto Sans Ethiopic", "400", ethiopic400],
  ["Noto Sans Ethiopic", "700", ethiopic700],
];

let cache: Promise<string> | null = null;

export function posterFontCSS(): Promise<string> {
  cache ??= Promise.all(
    FACES.map(
      async ([family, weight, url]) =>
        `@font-face{font-family:"${family}";font-style:normal;font-weight:${weight};font-display:block;src:url(${await dataUrl(url)}) format("woff2");}`,
    ),
  )
    .then((rules) => rules.join("\n"))
    .catch((e) => {
      cache = null;
      throw e;
    });
  return cache;
}
