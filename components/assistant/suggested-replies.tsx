"use client";

export function AssistantSuggestedReplies({
  replies,
  onSelect,
  disabled,
}: {
  replies: string[];
  onSelect: (value: string) => void;
  disabled?: boolean;
}) {
  if (!replies.length) return null;

  return (
    <div className="mt-5 flex flex-wrap gap-3">
      {replies.map((reply) => (
        <button
          key={reply}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(reply)}
          className="rounded-full border border-white/12 bg-white/6 px-4 py-3 text-left text-sm font-medium text-white transition hover:border-cyan hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {reply}
        </button>
      ))}
    </div>
  );
}
