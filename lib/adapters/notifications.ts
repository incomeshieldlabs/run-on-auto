import { appEnv } from "@/lib/env";
import { AnyLead } from "@/lib/intake-types";

export interface NotificationAdapter {
  notifyOwnerOfNewLead(lead: AnyLead): Promise<void>;
  sendLeadConfirmation(lead: AnyLead): Promise<void>;
}

class BasePlaceholderNotificationAdapter implements NotificationAdapter {
  constructor(private readonly providerName: string, private readonly note: string) {}

  async notifyOwnerOfNewLead(lead: AnyLead) {
    console.log(`[${this.providerName}] notifyOwnerOfNewLead`, lead.id, this.note);
  }

  async sendLeadConfirmation(lead: AnyLead) {
    console.log(`[${this.providerName}] sendLeadConfirmation`, lead.contact.email, this.note);
  }
}

export class MockNotificationAdapter extends BasePlaceholderNotificationAdapter {
  constructor() {
    super("MockNotify", "Mock notifications active for local development.");
  }
}

export class EmailNotificationAdapter extends BasePlaceholderNotificationAdapter {
  constructor() {
    super("EmailNotify", "Placeholder email adapter only. Configure SMTP or provider before production.");
  }
}

export class SlackNotificationAdapter extends BasePlaceholderNotificationAdapter {
  constructor() {
    super("SlackNotify", "Placeholder Slack/Teams adapter only. Configure webhook integration before production.");
  }
}

export function getNotificationAdapter(): NotificationAdapter {
  switch (appEnv.notificationProvider) {
    case "email":
      return new EmailNotificationAdapter();
    case "slack":
      return new SlackNotificationAdapter();
    case "mock":
    default:
      return new MockNotificationAdapter();
  }
}

export const notificationAdapter: NotificationAdapter = getNotificationAdapter();
