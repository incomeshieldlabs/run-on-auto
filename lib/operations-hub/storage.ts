import { readFile } from "node:fs/promises";
import path from "node:path";
import { OperationsHubStorage } from "@/lib/operations-hub/types";
import { ensureDirectory, safeWriteJson } from "@/lib/persistence/safe-json";

const dataDir = path.join(process.cwd(), "data");
const filePath = path.join(dataDir, "operations-hub.json");

const emptyStorage: OperationsHubStorage = {
  companies: [],
  contacts: [],
  opportunities: [],
  tasks: [],
  activities: [],
  roadmaps: [],
  assessments: [],
  consultantSessions: [],
};

export async function readOperationsHubStorage(): Promise<OperationsHubStorage> {
  await ensureDirectory(dataDir);

  try {
    const raw = await readFile(filePath, "utf8");
    return JSON.parse(raw) as OperationsHubStorage;
  } catch {
    await safeWriteJson(filePath, emptyStorage);
    return emptyStorage;
  }
}

export async function writeOperationsHubStorage(storage: OperationsHubStorage) {
  await ensureDirectory(dataDir);
  await safeWriteJson(filePath, storage);
}
