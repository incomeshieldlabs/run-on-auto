import test from "node:test";
import assert from "node:assert/strict";
import { createContactLead } from "@/lib/lead-factory";
import { resetDemoData } from "@/lib/demo-data";
import { getTimeline, ingestLeadIntoOperationsHub } from "@/lib/operations-hub/services";
import { companyRepository, contactRepository } from "@/lib/operations-hub/repositories";

test("ingesting similar leads reuses existing company and contact records", async () => {
  await resetDemoData();

  const firstLead = createContactLead({
    contact: {
      name: "Olivia Grant",
      email: "olivia@harboradvisory.com",
    },
    companyName: "Harbor Advisory Group LLC",
    businessType: "Financial advisory firm",
    notes: "We need faster follow-up and cleaner reporting across the advisory workflow.",
  });

  const secondLead = createContactLead({
    contact: {
      name: "Olivia Grant",
      email: "olivia@harboradvisory.com",
    },
    companyName: "Harbor Advisory Group",
    businessType: "Financial advisory firm",
    notes: "Still reviewing intake handoffs and follow-up discipline.",
  });

  await ingestLeadIntoOperationsHub(firstLead);
  await ingestLeadIntoOperationsHub(secondLead);

  const companies = await companyRepository.list();
  const contacts = await contactRepository.list();
  const timeline = await getTimeline();

  assert.equal(companies.length, 1);
  assert.equal(contacts.length, 1);
  assert.ok(timeline.some((item) => item.type === "Record reused" && item.entityType === "company"));
  assert.ok(timeline.some((item) => item.type === "Record reused" && item.entityType === "contact"));
});
