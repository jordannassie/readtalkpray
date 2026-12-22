import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = path.resolve(import.meta.dirname, "../../..");

function resolveTsPath(absoluteWithoutExt) {
  const candidates = [
    `${absoluteWithoutExt}.ts`,
    `${absoluteWithoutExt}.tsx`,
    path.join(absoluteWithoutExt, "index.ts"),
    path.join(absoluteWithoutExt, "index.tsx"),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return `${absoluteWithoutExt}.ts`;
}

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("@/")) {
    const absolute = path.join(ROOT, "src", specifier.slice(2));
    const resolved = path.extname(absolute) ? absolute : resolveTsPath(absolute);
    return nextResolve(pathToFileURL(resolved).href, context);
  }
  if (
    (specifier.startsWith("./") || specifier.startsWith("../")) &&
    !path.extname(specifier)
  ) {
    return nextResolve(`${specifier}.ts`, context);
  }
  return nextResolve(specifier, context);
}
