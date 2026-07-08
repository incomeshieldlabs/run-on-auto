"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AuditDeliverablesPreview } from "@/components/audit-deliverables-preview";
import { AssistantMessageList } from "@/components/assistant/message-list";
import { AssistantReadinessOutput } from "@/components/assistant/readiness-output";
import { AssistantRoadmapOutput } from "@/components/assistant/roadmap-output";
import { AssistantSuggestedReplies } from "@/components/assistant/suggested-replies";
import { BookingHandoff } from "@/components/booking-handoff";
import { PrivacyNote } from "@/components/privacy-note";
import {
  AssistantMessage,
  AssistantStage,
  AssistantStructuredOutput,
  AssistantTurnResponse,
} from "@/lib/assistant/types";

const storageKeys = {
  draft: "runonauto_assistant_draft",
  sessionId: "runonauto_assistant_session_id",
  messages: "runonauto_assistant_messages",
};

const stageDescriptions: Record<AssistantStage, string> = {
  introduction: "Set expectations and frame the assistant as a structured consultant.",
  business_profile: "Capture the business context and primary contact information.",
  current_systems: "Understand the tool stack and current lead or client workflow.",
  operational_friction: "Identify repetitive work, lead-response friction, and scheduling drag.",
  readiness_qualification: "Assess reporting visibility and outcome priorities.",
  recommendation: "Return the readiness score, roadmap, and recommended solutions.",
  handoff: "Prepare the booking handoff and internal follow-up context.",
};

export function AssistantShell() {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [stage, setStage] = useState<AssistantStage>("introduction");
  const [suggestedReplies, setSuggestedReplies] = useState<string[]>([]);
  const [structuredOutput, setStructuredOutput] = useState<AssistantStructuredOutput | undefined>();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const storedDraft = localStorage.getItem(storageKeys.draft);
    const storedSessionId = localStorage.getItem(storageKeys.sessionId);
    const storedMessages = localStorage.getItem(storageKeys.messages);

    if (storedDraft) setDraft(storedDraft);
    if (storedSessionId) setSessionId(storedSessionId);
    if (storedMessages) {
      try {
        setMessages(JSON.parse(storedMessages) as AssistantMessage[]);
      } catch {
        localStorage.removeItem(storageKeys.messages);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(storageKeys.draft, draft);
  }, [draft]);

  useEffect(() => {
    if (sessionId) {
      localStorage.setItem(storageKeys.sessionId, sessionId);
    }
  }, [sessionId]);

  useEffect(() => {
    if (messages.length) {
      localStorage.setItem(storageKeys.messages, JSON.stringify(messages));
    }
  }, [messages]);

  useEffect(() => {
    if (!messages.length) {
      void startSession();
    }
  }, [messages.length]);

  async function startSession() {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/assistant/turn", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
      const payload = (await response.json()) as AssistantTurnResponse | { error?: string };
      if (!response.ok || !("assistantMessage" in payload)) {
        throw new Error(payload.error ?? "Unable to start the assistant.");
      }
      setSessionId(payload.sessionId);
      setStage(payload.stage);
      setMessages(payload.session.messages);
      setSuggestedReplies(payload.suggestedReplies);
      setStructuredOutput(payload.structuredOutput);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to start the assistant.");
    } finally {
      setIsLoading(false);
    }
  }

  async function sendTurn(message: string) {
    if (!message.trim()) return;
    setIsLoading(true);
    setError(null);
    setDraft("");

    const optimisticMessage: AssistantMessage = {
      id: `user_draft_${Date.now()}`,
      role: "user",
      content: message.trim(),
      createdAt: new Date().toISOString(),
    };
    setMessages((current) => [...current, optimisticMessage]);

    try {
      const response = await fetch("/api/assistant/turn", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          stage,
          message,
        }),
      });
      const payload = (await response.json()) as AssistantTurnResponse | { error?: string };
      if (!response.ok || !("assistantMessage" in payload)) {
        throw new Error(payload.error ?? "The assistant could not complete this turn.");
      }

      setSessionId(payload.sessionId);
      setStage(payload.stage);
      setMessages(payload.session.messages);
      setSuggestedReplies(payload.suggestedReplies);
      setStructuredOutput(payload.structuredOutput);
      localStorage.setItem(storageKeys.messages, JSON.stringify(payload.session.messages));
    } catch (err) {
      setMessages((current) => current.filter((item) => item.id !== optimisticMessage.id));
      setDraft(message);
      setError(
        err instanceof Error
          ? err.message
          : "The assistant endpoint failed. You can continue manually or request the audit directly.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  const showBookingHandoff = Boolean(structuredOutput?.bookingHandoff?.bookingContext && stage === "handoff");
  const stageCopy = useMemo(() => stageDescriptions[stage], [stage]);

  return (
    <div className="grid gap-8 xl:grid-cols-[1.08fr_0.92fr]">
      <div className="space-y-6">
        <AssistantMessageList messages={messages} isLoading={isLoading} />
        <div className="glass-panel p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="section-kicker">Current Stage</p>
              <h3 className="mt-3 font-display text-3xl text-white">{stage.replace(/_/g, " ")}</h3>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">{stageCopy}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
              Session memory stays local for continuity, and the final audit handoff is prepared only when enough context exists.
            </div>
          </div>
          <form
            className="mt-8"
            onSubmit={(event) => {
              event.preventDefault();
              void sendTurn(draft);
            }}
          >
            <textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Answer the current question or use one of the suggested replies below."
              className="min-h-28 w-full rounded-[24px] border border-white/10 bg-white/6 px-5 py-4 text-white outline-none placeholder:text-slate-400"
            />
            <AssistantSuggestedReplies
              replies={suggestedReplies}
              onSelect={(value) => {
                void sendTurn(value);
              }}
              disabled={isLoading}
            />
            <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="text-slate-200 [&_p]:text-slate-200">
                <PrivacyNote />
              </div>
              <button
                disabled={isLoading || !draft.trim()}
                className="rounded-full bg-cyan px-6 py-4 text-sm font-semibold text-ink disabled:opacity-60"
              >
                {isLoading ? "Working..." : "Continue"}
              </button>
            </div>
          </form>
          {error ? (
            <div className="mt-6 rounded-[24px] border border-red-400/25 bg-red-500/10 p-5 text-sm text-red-100">
              <p>{error}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link href="/contact/assessment" className="rounded-full border border-white/12 px-4 py-2 text-white">
                  Manual Assessment
                </Link>
                <Link href="/contact" className="rounded-full border border-white/12 px-4 py-2 text-white">
                  Contact Form
                </Link>
                <Link href="/contact" className="rounded-full bg-white px-4 py-2 text-ink">
                  Book Free Automation Audit
                </Link>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className="space-y-6">
        <div className="light-panel p-7">
          <p className="section-kicker text-slateblue">Assistant Guardrails</p>
          <h3 className="mt-4 font-display text-3xl text-ink">Consultative by design</h3>
          <div className="mt-5 space-y-3 text-sm leading-6 text-steel">
            <p>This MVP asks one focused question at a time and moves through fixed discovery stages.</p>
            <p>It does not act like a generic chatbot and it does not promise unrealistic ROI claims.</p>
            <p>When enough context exists, it produces a readiness score, roadmap, and a booking-ready recap.</p>
          </div>
        </div>
        {structuredOutput?.readinessScore ? (
          <AssistantReadinessOutput readiness={structuredOutput.readinessScore} />
        ) : null}
        {structuredOutput ? <AssistantRoadmapOutput output={structuredOutput} /> : null}
        {showBookingHandoff && structuredOutput?.bookingHandoff ? (
          <div className="space-y-5">
            <div className="light-panel p-7">
              <p className="section-kicker text-slateblue">Handoff Complete</p>
              <h3 className="mt-4 font-display text-3xl text-ink">Prepared for the audit call</h3>
              <p className="mt-4 text-steel">{structuredOutput.bookingHandoff.recap}</p>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slateblue">What we captured</p>
                  <p className="mt-2 text-sm text-ink">Business context, operating friction, readiness signals, and recommended solutions.</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slateblue">What happens next</p>
                  <p className="mt-2 text-sm text-ink">Your audit agenda and booking context are already prepared below.</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slateblue">What to do now</p>
                  <p className="mt-2 text-sm text-ink">Book the audit now or expect follow-up within one business day.</p>
                </div>
              </div>
              <div className="mt-6 rounded-[24px] border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slateblue">
                  Suggested Audit Agenda
                </p>
                <ul className="mt-4 space-y-3 text-sm text-steel">
                  {structuredOutput.bookingHandoff.suggestedAuditAgenda.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-6">
                <AuditDeliverablesPreview description="What RunOnAuto will prepare from your assistant session before the audit conversation." />
              </div>
            </div>
            <BookingHandoff
              bookingContext={structuredOutput.bookingHandoff.bookingContext}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
