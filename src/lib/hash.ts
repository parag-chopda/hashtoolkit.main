import CryptoJS from "crypto-js";

export type HashAlgorithm = "MD5" | "SHA-1" | "SHA-256" | "SHA-512";

export const ALGORITHMS: HashAlgorithm[] = ["MD5", "SHA-1", "SHA-256", "SHA-512"];

export async function hashText(text: string, algo: HashAlgorithm): Promise<string> {
  if (algo === "MD5") return CryptoJS.MD5(text).toString();
  const subtleName = algo;
  const buf = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest(subtleName, buf);
  return bufToHex(digest);
}

export async function hashFile(
  file: File,
  algo: HashAlgorithm,
  onProgress?: (pct: number) => void
): Promise<string> {
  if (algo === "MD5") {
    const md5 = CryptoJS.algo.MD5.create();
    await streamFile(file, (wa) => md5.update(wa), onProgress);
    return md5.finalize().toString();
  }
  // Web Crypto needs full buffer; stream to show progress.
  const chunks: Uint8Array[] = [];
  await streamFile(
    file,
    (_wa, chunk) => {
      chunks.push(new Uint8Array(chunk));
    },
    onProgress
  );
  const total = chunks.reduce((n, c) => n + c.length, 0);
  const merged = new Uint8Array(total);
  let off = 0;
  for (const c of chunks) {
    merged.set(c, off);
    off += c.length;
  }
  const digest = await crypto.subtle.digest(algo, merged);
  return bufToHex(digest);
}

async function streamFile(
  file: File,
  onChunk: (wordArray: CryptoJS.lib.WordArray, raw: ArrayBuffer) => void,
  onProgress?: (pct: number) => void
) {
  const CHUNK = 2 * 1024 * 1024;
  let offset = 0;
  while (offset < file.size) {
    const slice = file.slice(offset, offset + CHUNK);
    const buf = await slice.arrayBuffer();
    const wa = CryptoJS.lib.WordArray.create(buf as unknown as number[]);
    onChunk(wa, buf);
    offset += buf.byteLength;
    onProgress?.(Math.min(100, (offset / file.size) * 100));
  }
}

function bufToHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i]}`;
}
