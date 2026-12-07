import { statSync, realpathSync } from "node:fs";
import { isAbsolute, relative, resolve, sep } from "node:path";

// Validate approved relative paths, dimensions metadata and actual file existence.
// The build check also decodes the image to compare dimensions.
export function assertLocalMedia(src: string, width: number, height: number, prefix: string, publicDir = resolve(process.cwd(), "public")) {
  if (!src.startsWith(prefix) || !/^\/images\/[a-zA-Z0-9/_-]+\.(webp|png|jpg|jpeg|avif)$/.test(src) ||
      !Number.isInteger(width) || width <= 0 || !Number.isInteger(height) || height <= 0) {
    throw new Error(`[portfolio media] Invalid approved asset: ${src}`);
  }
  const root = realpathSync(publicDir);
  const file = realpathSync(resolve(root, src.slice(1)));
  const rel = relative(root, file);
  if (!rel || rel === ".." || rel.startsWith(".." + sep) || isAbsolute(rel) || !statSync(file).isFile()) {
    throw new Error(`[portfolio media] Invalid local file: ${src}`);
  }
  return file;
}
