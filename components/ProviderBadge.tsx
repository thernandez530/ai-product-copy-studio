const LABELS: Record<string, string> = {
  OPENAI: "OpenAI",
  ANTHROPIC: "Claude",
  GOOGLE: "Gemini",
};

export function ProviderBadge({ provider }: { provider: string | null | undefined }) {
  if (!provider) return null;

  return (
    <span className="inline-flex items-center rounded-sm border border-ink-800/20 bg-paper-100 px-2 py-0.5 font-mono text-xs uppercase tracking-wide text-ink-700">
      {LABELS[provider] ?? provider}
    </span>
  );
}
