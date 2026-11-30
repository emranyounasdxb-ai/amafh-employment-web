import { createHash, randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import net from "node:net";
import path from "node:path";
import { db } from "@/db";
import { privateFile } from "@/db/schema";

export function inspectCv(data: Buffer, name: string) {
  if (!data.length || data.length > 8 * 1024 * 1024)
    throw new Error("Choose a PDF or DOCX file up to 8 MB.");
  const ext = path.extname(name).toLowerCase();
  if (
    ext === ".pdf" &&
    data.subarray(0, 5).toString() === "%PDF-" &&
    data.subarray(-2048).includes(Buffer.from("%%EOF"))
  )
    return { ext, mime: "application/pdf" };
  if (ext !== ".docx" || data.readUInt32LE(0) !== 0x04034b50)
    throw new Error("The file content must match its PDF or DOCX extension.");
  let end = -1;
  for (let i = data.length - 22; i >= Math.max(0, data.length - 65557); i--)
    if (data.readUInt32LE(i) === 0x06054b50) {
      end = i;
      break;
    }
  if (end < 0) throw new Error("This DOCX file is incomplete.");
  const entries = data.readUInt16LE(end + 10);
  let offset = data.readUInt32LE(end + 16);
  const centralEnd = offset + data.readUInt32LE(end + 12);
  if (entries > 2048 || centralEnd > end) throw new Error("This DOCX archive is too complex.");
  const names = new Set<string>();
  let expanded = 0;
  for (let i = 0; i < entries; i++) {
    if (offset + 46 > centralEnd || data.readUInt32LE(offset) !== 0x02014b50)
      throw new Error("This DOCX archive is invalid.");
    const flags = data.readUInt16LE(offset + 8);
    const method = data.readUInt16LE(offset + 10);
    const len = data.readUInt16LE(offset + 28);
    const extra = data.readUInt16LE(offset + 30);
    const comment = data.readUInt16LE(offset + 32);
    expanded += data.readUInt32LE(offset + 24);
    const name = data.subarray(offset + 46, offset + 46 + len).toString("utf8");
    if (
      offset + 46 + len + extra + comment > centralEnd ||
      flags & 1 ||
      ![0, 8].includes(method) ||
      expanded > 25 * 1024 * 1024 ||
      name.includes("..") ||
      name.startsWith("/") ||
      name.includes("\\") ||
      /vbaProject|\.exe$|\.js$/i.test(name)
    )
      throw new Error("Encrypted, executable or oversized DOCX content is not accepted.");
    names.add(name);
    offset += 46 + len + extra + comment;
  }
  if (!names.has("[Content_Types].xml") || !names.has("word/document.xml"))
    throw new Error("This is not a Word DOCX document.");
  return { ext, mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" };
}
async function scan(data: Buffer): Promise<string> {
  if (!process.env.CLAMAV_HOST && !process.env.CLAMAV_SOCKET) {
    if (process.env.NODE_ENV === "production" || process.env.REQUIRE_CV_SCAN === "true")
      throw new Error("CV scanning is unavailable. Try uploading again later.");
    return "unscanned-local";
  }
  return new Promise((resolve, reject) => {
    const socket = net.createConnection(
      process.env.CLAMAV_SOCKET
        ? { path: process.env.CLAMAV_SOCKET }
        : { host: process.env.CLAMAV_HOST, port: Number(process.env.CLAMAV_PORT || 3310) },
    );
    let response = "";
    socket.setTimeout(30000, () => socket.destroy(new Error("CV scan timed out.")));
    socket.on("error", () => reject(new Error("CV scanning is unavailable. Try again later.")));
    socket.on("connect", () => {
      socket.write(Buffer.from("zINSTREAM\0"));
      for (let offset = 0; offset < data.length; offset += 65536) {
        const chunk = data.subarray(offset, offset + 65536);
        const size = Buffer.alloc(4);
        size.writeUInt32BE(chunk.length);
        socket.write(size);
        socket.write(chunk);
      }
      socket.write(Buffer.alloc(4));
    });
    socket.on("data", (chunk) => {
      response += chunk.toString();
      if (response.length > 2048) socket.destroy(new Error("Invalid scanner response."));
    });
    socket.on("end", () =>
      /: OK\0?$/.test(response.trim())
        ? resolve("clean")
        : reject(new Error("The CV could not pass the file safety check.")),
    );
  });
}
export function uploadPath(storageName: string) {
  if (!/^[a-f0-9-]{36}\.(pdf|docx)$/.test(storageName)) throw new Error("Invalid file reference.");
  return path.join(
    /* turbopackIgnore: true */ path.resolve(
      /* turbopackIgnore: true */ process.env.PRIVATE_UPLOAD_DIR || "private/uploads",
    ),
    storageName,
  );
}
export async function storeCv(file: File, ownerId: string) {
  if (file.size > 8 * 1024 * 1024) throw new Error("Choose a file up to 8 MB.");
  const data = Buffer.from(await file.arrayBuffer());
  const kind = inspectCv(data, file.name);
  const scanStatus = await scan(data);
  const id = randomUUID();
  const storageName = `${id}${kind.ext}`;
  await mkdir(path.dirname(uploadPath(storageName)), { recursive: true, mode: 0o700 });
  await writeFile(uploadPath(storageName), data, { flag: "wx", mode: 0o600 });
  await db.insert(privateFile).values({
    id,
    ownerId,
    storageName,
    originalName: path
      .basename(file.name)
      .split("")
      .filter((c) => c.charCodeAt(0) >= 32)
      .join("")
      .slice(0, 200),
    mime: kind.mime,
    size: data.length,
    sha256: createHash("sha256").update(data).digest("hex"),
    scanStatus,
  });
  return id;
}
