import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { getExistingAssetPath } from "@/lib/image-assets";

export const runtime = "nodejs";

function inferContentType(buffer: Buffer, filePath: string) {
  if (
    buffer.length >= 8 &&
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return "image/png";
  }

  if (
    buffer.length >= 12 &&
    buffer[0] === 0x52 &&
    buffer[1] === 0x49 &&
    buffer[2] === 0x46 &&
    buffer[3] === 0x46 &&
    buffer[8] === 0x57 &&
    buffer[9] === 0x45 &&
    buffer[10] === 0x42 &&
    buffer[11] === 0x50
  ) {
    return "image/webp";
  }

  if (path.extname(filePath).toLowerCase() === ".jpg" || path.extname(filePath).toLowerCase() === ".jpeg") {
    return "image/jpeg";
  }

  return "application/octet-stream";
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ filename: string }> },
) {
  const { filename } = await params;
  const assetPath = getExistingAssetPath(filename);

  if (!assetPath) {
    return NextResponse.json({ error: "Asset not found." }, { status: 404 });
  }

  const buffer = await fs.readFile(assetPath);
  return new NextResponse(buffer, {
    headers: {
      "Content-Type": inferContentType(buffer, assetPath),
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
