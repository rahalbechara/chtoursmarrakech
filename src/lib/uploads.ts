import fs from "fs/promises";
import path from "path";
import { randomBytes } from "crypto";

const MIME_EXT: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
};

export async function saveImageUpload(
  file: FormDataEntryValue | null,
  prefix: string,
  maxBytes = 2 * 1024 * 1024
): Promise<string | null> {
  if (!file || typeof file === "string" || file.size === 0) return null;
  if (file.size > maxBytes) throw new Error(`Le fichier doit faire moins de ${Math.round(maxBytes / 1024 / 1024)} Mo.`);
  const ext = MIME_EXT[file.type];
  if (!ext) throw new Error("Format non supporté : utilisez PNG, JPG, WebP ou GIF.");
  const dir = path.join(process.cwd(), "uploads");
  await fs.mkdir(dir, { recursive: true });
  const name = `${prefix}-${randomBytes(8).toString("hex")}.${ext}`;
  await fs.writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  return `/api/uploads/${name}`;
}
