import { readFile } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const resumePath = path.join(process.cwd(), "public", "Resume_Bunny_AWS_.pdf");
    const pdf = await readFile(resumePath);

    // Serve the bytes through a non-.pdf URL as an octet stream. This lets the
    // preview fetch the document as data instead of navigating to a PDF URL,
    // which can be intercepted by browser download-manager extensions.
    return new Response(new Uint8Array(pdf), {
      status: 200,
      headers: {
        "Content-Type": "application/octet-stream",
        "Content-Length": String(pdf.byteLength),
        "Cache-Control": "private, no-store, max-age=0",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Resume preview file could not be read:", error);
    return new Response("Resume file not found", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
}
