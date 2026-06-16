import path from "node:path";
import fsp from "node:fs/promises";
import { fileURLToPath } from "node:url";
// 本地执行build:font时，需要在devDpendence中安装font-slice和clean-css
// import createFontSlice from "font-slice";
// import CleanCSS from "clean-css";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "fonts", "harmony");
const dist = path.join(root, "fonts", "dist");
const cleanCss = new CleanCSS({
  level: 2,
});
const fontMap = [
  {
    source: "HarmonyOS_SansSC_Regular.ttf",
    weight: "regular",
    style: "normal",
    fontFamily: "HarmonyOS-Hans",
    localNames: ["HarmonyOS Sans SC", "HarmonyOS_Sans_SC", "鸿蒙黑体"],
  },
  {
    source: "HarmonyOS_SansSC_Medium.ttf",
    weight: "medium",
    style: "normal",
    fontFamily: "HarmonyOS-Hans",
    localNames: ["HarmonyOS Sans SC Medium", "HarmonyOS_Sans_SC_Medium", "鸿蒙黑体 Medium"],
  },
  {
    source: "HarmonyOS_SansSC_Bold.ttf",
    weight: "bold",
    style: "normal",
    fontFamily: "HarmonyOS-Hans",
    localNames: ["HarmonyOS Sans SC Bold", "HarmonyOS_Sans_SC_Bold", "鸿蒙黑体 Bold"],
  },
  {
    source: "HarmonyOS_SansItalic_Regular.ttf",
    weight: "regular",
    style: "italic",
    fontFamily: "HarmonyOS-Hans",
    localNames: ["HarmonyOS Sans Italic", "HarmonyOS_Sans_Italic"],
  },
  {
    source: "HarmonyOS_SansItalic_Medium.ttf",
    weight: "medium",
    style: "italic",
    fontFamily: "HarmonyOS-Hans",
    localNames: ["HarmonyOS Sans Medium Italic", "HarmonyOS_Sans_Medium_Italic"],
  },
  {
    source: "HarmonyOS_SansItalic_Bold.ttf",
    weight: "bold",
    style: "italic",
    fontFamily: "HarmonyOS-Hans",
    localNames: ["HarmonyOS Sans Bold Italic", "HarmonyOS_Sans_Bold_Italic"],
  },
];

function getFontWeightNumber(weight) {
  switch (weight) {
    case "regular":
      return "400";
    case "medium":
      return "500";
    case "bold":
      return "700";
    default:
      return "400";
  }
}

function getDirName(weight, style) {
  if (style === "normal") {
    return weight;
  }
  return `${weight}-${style}`;
}

function updateFontCss(cssContent, localNames) {
  const localEntries = localNames
    .map((name) => `    local("${name}"),`)
    .join("\n");
  return cssContent.replace(
    /src:\s*url\(/g,
    `src:\n${localEntries}\n    url(`
  ).replace(
    /,\nurl\(/g,
    `,\n    url(`
  );
}

(async () => {
  await fsp.rm(dist, { recursive: true, force: true });
  await fsp.mkdir(path.join(dist, "all"), { recursive: true });
  const dirNames = fontMap.map((item) =>
    getDirName(item.weight, item.style)
  );
  await Promise.all(
    fontMap.map(async (item) => {
      const outputDir = path.join(dist, getDirName(item.weight, item.style));
      const cssPath = path.join(outputDir, "font.css");
      await createFontSlice({
        fontPath: path.join(source, item.source),
        outputDir,
        fontWeight: getFontWeightNumber(item.weight),
        fontStyle: item.style,
        preview: false,
        fontFamily: item.fontFamily,
        formats: ["woff2", "woff"],
      });
      const cssContent = await fsp.readFile(cssPath, "utf-8");
      const updatedCss = updateFontCss(cssContent, item.localNames);
      await fsp.writeFile(cssPath, updatedCss);
      await fsp.writeFile(
        path.join(outputDir, "font.min.css"),
        cleanCss.minify(updatedCss).styles
      );
    })
  );
  const importLines = dirNames
    .map((dir) => `@import url('../${dir}/font.css');`)
    .join("\n");
  await fsp.writeFile(path.join(dist, "all", "font.css"), importLines);
  const importMinLines = dirNames
    .map((dir) => `@import url('../${dir}/font.min.css');`)
    .join("\n");
  await fsp.writeFile(path.join(dist, "all", "font.min.css"), importMinLines);
})();