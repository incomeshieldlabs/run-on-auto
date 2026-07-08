import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { appEnv } from "@/lib/env";
import { AnyLead, LeadStorage } from "@/lib/intake-types";
import { ensureDirectory, safeWriteJson } from "@/lib/persistence/safe-json";

export interface LeadRepository {
  saveLead(lead: AnyLead): Promise<AnyLead>;
  listLeads(): Promise<AnyLead[]>;
  getLeadById(id: string): Promise<AnyLead | null>;
}

const dataDir = path.join(process.cwd(), "data");
const dataFile = path.join(dataDir, "leads.json");

async function ensureStorage(): Promise<LeadStorage> {
  await ensureDirectory(dataDir);

  try {
    const raw = await readFile(dataFile, "utf8");
    return JSON.parse(raw) as LeadStorage;
  } catch {
    const initial: LeadStorage = { leads: [] };
    await safeWriteJson(dataFile, initial);
    return initial;
  }
}

export class LocalJsonLeadRepository implements LeadRepository {
  async saveLead(lead: AnyLead) {
    const storage = await ensureStorage();
    storage.leads.unshift(lead);
    await safeWriteJson(dataFile, storage);
    return lead;
  }

  async listLeads() {
    const storage = await ensureStorage();
    return storage.leads;
  }

  async getLeadById(id: string) {
    const storage = await ensureStorage();
    return storage.leads.find((lead) => lead.id === id) ?? null;
  }
}

export class SupabaseLeadRepository implements LeadRepository {
  async saveLead(lead: AnyLead) {
    console.log("[SupabaseLeadRepository] Placeholder saveLead", lead.id);
    return lead;
  }

  async listLeads() {
    console.log("[SupabaseLeadRepository] Placeholder listLeads");
    return [];
  }

  async getLeadById(id: string) {
    console.log("[SupabaseLeadRepository] Placeholder getLeadById", id);
    return null;
  }
}

export class PostgresLeadRepository implements LeadRepository {
  async saveLead(lead: AnyLead) {
    console.log("[PostgresLeadRepository] Placeholder saveLead", lead.id);
    return lead;
  }

  async listLeads() {
    console.log("[PostgresLeadRepository] Placeholder listLeads");
    return [];
  }

  async getLeadById(id: string) {
    console.log("[PostgresLeadRepository] Placeholder getLeadById", id);
    return null;
  }
}

export function getLeadRepository(): LeadRepository {
  switch (appEnv.leadRepositoryProvider) {
    case "supabase":
      return new SupabaseLeadRepository();
    case "postgres":
      return new PostgresLeadRepository();
    case "local-json":
    default:
      return new LocalJsonLeadRepository();
  }
}

export const leadRepository = getLeadRepository();
