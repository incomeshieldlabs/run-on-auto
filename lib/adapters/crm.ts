import { appEnv } from "@/lib/env";
import { AnyLead, FollowUpPriority } from "@/lib/intake-types";

export interface CRMAdapter {
  createLead(lead: AnyLead): Promise<void>;
  updateLead(leadId: string, patch: Partial<AnyLead>): Promise<void>;
  addNote(leadId: string, note: string): Promise<void>;
  addTag(leadId: string, tag: string): Promise<void>;
  assignPriority(leadId: string, priority: FollowUpPriority): Promise<void>;
}

class BasePlaceholderCRMAdapter implements CRMAdapter {
  constructor(private readonly providerName: string, private readonly note: string) {}

  async createLead(lead: AnyLead) {
    console.log(`[${this.providerName}] createLead`, lead.id, this.note);
  }

  async updateLead(leadId: string, patch: Partial<AnyLead>) {
    console.log(`[${this.providerName}] updateLead`, leadId, Object.keys(patch), this.note);
  }

  async addNote(leadId: string, note: string) {
    console.log(`[${this.providerName}] addNote`, leadId, note, this.note);
  }

  async addTag(leadId: string, tag: string) {
    console.log(`[${this.providerName}] addTag`, leadId, tag, this.note);
  }

  async assignPriority(leadId: string, priority: FollowUpPriority) {
    console.log(`[${this.providerName}] assignPriority`, leadId, priority, this.note);
  }
}

export class MockCRMAdapter extends BasePlaceholderCRMAdapter {
  constructor() {
    super("MockCRM", "Mock adapter active for local development.");
  }
}

export class HubSpotCRMAdapter extends BasePlaceholderCRMAdapter {
  constructor() {
    super("HubSpotCRM", "Placeholder adapter only. Add credentials and API calls before production.");
  }
}

export class GoHighLevelCRMAdapter extends BasePlaceholderCRMAdapter {
  constructor() {
    super("GoHighLevelCRM", "Placeholder adapter only. Add credentials and API calls before production.");
  }
}

export class AirtableCRMAdapter extends BasePlaceholderCRMAdapter {
  constructor() {
    super("AirtableCRM", "Placeholder adapter only. Add credentials and API calls before production.");
  }
}

export function getCRMAdapter(): CRMAdapter {
  switch (appEnv.crmProvider) {
    case "hubspot":
      return new HubSpotCRMAdapter();
    case "gohighlevel":
      return new GoHighLevelCRMAdapter();
    case "airtable":
      return new AirtableCRMAdapter();
    case "mock":
    default:
      return new MockCRMAdapter();
  }
}

export const crmAdapter: CRMAdapter = getCRMAdapter();
