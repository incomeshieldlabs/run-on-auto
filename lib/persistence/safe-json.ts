import { access, copyFile, mkdir, rename, writeFile } from "node:fs/promises";

export async function safeWriteJson(targetPath: string, data: unknown) {
  const tempPath = `${targetPath}.tmp`;
  const backupPath = `${targetPath}.bak`;
  const json = JSON.stringify(data, null, 2);

  try {
    await access(targetPath);
    await copyFile(targetPath, backupPath);
  } catch {
    // No previous file yet, so no backup is needed.
  }

  await writeFile(tempPath, json, "utf8");
  await rename(tempPath, targetPath);
}

export async function ensureDirectory(path: string) {
  await mkdir(path, { recursive: true });
}
