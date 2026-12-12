import { execFile } from "node:child_process";
import path from "node:path";

const limit = 25 * 1024 * 1024;
export async function POST(request: Request) {
  const host = request.headers.get("host") ?? "";
  const origin = request.headers.get("origin");
  if (!/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(host) ||
      (origin && origin !== "http://" + host && origin !== "https://" + host))
    return Response.json({ error: "Attachments are available on localhost." }, { status: 403 });
  if (Number(request.headers.get("content-length")) > limit + 65536)
    return Response.json({ error: "Choose a file under 25 MB." }, { status: 413 });
  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File) || file.size > limit)
    return Response.json({ error: "Choose a file under 25 MB." }, { status: 400 });
  const ext = path.extname(file.name).toLowerCase();
  if (!/^\.(docx|png|jpe?g|webp|gif|mp3|m4a|wav|ogg|flac|mp4|mov|webm)$/.test(ext))
    return Response.json({ error: "Unsupported file format." }, { status: 400 });
  const python = process.env.OBLIVION_MEDIA_PYTHON || path.join(process.cwd(), "node_modules/.media-python",
    process.platform === "win32" ? "Scripts/python.exe" : "bin/python");
  try {
    const bytes = Buffer.from(await file.arrayBuffer());
    const output = await new Promise<string>((resolve, reject) => {
      const child = execFile(python, [path.join(process.cwd(), "scripts/chat_media.py"), ext],
        { timeout: 240000, maxBuffer: 6 * 1024 * 1024, windowsHide: true, signal: request.signal },
        (err, stdout) => err ? reject(err) : resolve(stdout));
      child.stdin?.on("error", reject);
      child.stdin?.end(bytes);
    });
    const result = JSON.parse(output);
    return Response.json(result, { status: result.error ? 422 : 200 });
  } catch {
    return Response.json({ error: "Local attachment processing is unavailable. Check the media setup and try again." }, { status: 503 });
  }
}
