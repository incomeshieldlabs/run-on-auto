"use client";

import { AssistantMessage } from "@/lib/assistant/types";

export function AssistantMessageList({
  messages,
  isLoading,
}: {
  messages: AssistantMessage[];
  isLoading: boolean;
}) {
  return (
    <div className="glass-panel p-6 md:p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="section-kicker">Conversation</p>
          <h2 className="mt-3 font-display text-3xl text-white">Structured Assistant Flow</h2>
        </div>
        <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-slate-300">
          {isLoading ? "Thinking" : "Ready"}
        </div>
      </div>
      <div className="mt-8 space-y-4">
        {messages.map((message) => {
          const isUser = message.role === "user";
          return (
            <div
              key={message.id}
              className={`flex ${isUser ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[88%] rounded-[26px] px-5 py-4 text-sm leading-7 md:max-w-[80%] ${
                  isUser
                    ? "bg-cyan text-ink shadow-[0_18px_50px_rgba(34,211,238,0.18)]"
                    : "border border-white/10 bg-white/6 text-slate-100"
                }`}
              >
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] opacity-70">
                  {isUser ? "You" : "AI Automation Consultant"}
                </p>
                <p>{message.content}</p>
              </div>
            </div>
          );
        })}
        {isLoading ? (
          <div className="flex justify-start">
            <div className="rounded-[26px] border border-white/10 bg-white/6 px-5 py-4 text-sm text-slate-300">
              Generating the next stage...
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
