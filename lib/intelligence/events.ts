import {
  IntelligenceSourceAttribution,
  SignalConfidence,
} from "@/lib/intelligence/types";

export type IntelligenceEventType =
  | "intelligence.identity.verified"
  | "intelligence.profile.enriched"
  | "intelligence.signal.detected"
  | "intelligence.readiness.predicted"
  | "intelligence.monitoring.change_detected"
  | "intelligence.outcome.feedback_recorded"
  | "radiuslead.company.discovered"
  | "radiuslead.company.enriched"
  | "radiuslead.opportunity.recommended";

export type IntelligenceEvent = {
  id: string;
  type: IntelligenceEventType;
  sourceProduct: "radiuslead" | "runonauto" | "peekop" | "careeriq" | "platform";
  occurredAt: string;
  companyId?: string;
  externalEntityId?: string;
  confidence: SignalConfidence;
  payload: Record<string, unknown>;
  attribution: IntelligenceSourceAttribution;
};

function makeId(prefix: string) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function createIntelligenceEvent(
  input: Omit<IntelligenceEvent, "id" | "occurredAt"> & { occurredAt?: string },
): IntelligenceEvent {
  return {
    ...input,
    id: makeId("intel_event"),
    occurredAt: input.occurredAt ?? new Date().toISOString(),
  };
}
