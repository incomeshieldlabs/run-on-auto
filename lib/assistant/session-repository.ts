import { readFile } from "node:fs/promises";
import path from "node:path";
import { AssistantSession } from "@/lib/assistant/types";
import { ensureDirectory, safeWriteJson } from "@/lib/persistence/safe-json";

type AssistantSessionStorage = {
  sessions: AssistantSession[];
};

const dataDir = path.join(process.cwd(), "data");
const dataFile = path.join(dataDir, "assistant-sessions.json");

async function ensureStorage(): Promise<AssistantSessionStorage> {
  await ensureDirectory(dataDir);

  try {
    const raw = await readFile(dataFile, "utf8");
    return JSON.parse(raw) as AssistantSessionStorage;
  } catch {
    const initial: AssistantSessionStorage = { sessions: [] };
    await safeWriteJson(dataFile, initial);
    return initial;
  }
}

export interface AssistantSessionRepository {
  save(session: AssistantSession): Promise<AssistantSession>;
  getById(id: string): Promise<AssistantSession | null>;
  list(): Promise<AssistantSession[]>;
  listByCompanyId(companyId: string): Promise<AssistantSession[]>;
  listByLeadId(leadId: string): Promise<AssistantSession[]>;
}

class LocalJsonAssistantSessionRepository implements AssistantSessionRepository {
  async save(session: AssistantSession) {
    const storage = await ensureStorage();
    const existingIndex = storage.sessions.findIndex((item) => item.id === session.id);
    if (existingIndex >= 0) {
      storage.sessions[existingIndex] = session;
    } else {
      storage.sessions.unshift(session);
    }
    await safeWriteJson(dataFile, storage);
    return session;
  }

  async getById(id: string) {
    const storage = await ensureStorage();
    return storage.sessions.find((item) => item.id === id) ?? null;
  }

  async list() {
    const storage = await ensureStorage();
    return storage.sessions;
  }

  async listByCompanyId(companyId: string) {
    const storage = await ensureStorage();
    return storage.sessions.filter((item) => item.companyId === companyId);
  }

  async listByLeadId(leadId: string) {
    const storage = await ensureStorage();
    return storage.sessions.filter((item) => item.leadId === leadId);
  }
}

export const assistantSessionRepository: AssistantSessionRepository =
  new LocalJsonAssistantSessionRepository();
