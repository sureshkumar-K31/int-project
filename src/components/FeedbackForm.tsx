import { useState } from 'react';
import { ThumbsUp, ThumbsDown, Send } from 'lucide-react';
import type { FeedbackEntry } from '../types';

interface FeedbackFormProps {
  serviceId: string;
  onSubmit: (entry: FeedbackEntry) => void;
  existingFeedback: FeedbackEntry | null;
}

export default function FeedbackForm({
  serviceId,
  onSubmit,
  existingFeedback,
}: FeedbackFormProps) {
  const [helpful, setHelpful] = useState<boolean | null>(null);
  const [suggestion, setSuggestion] = useState('');

  if (existingFeedback) {
    return (
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4">
        <p className="text-sm text-[var(--color-text-secondary)]">
          ✓ Thanks for your feedback!
        </p>
      </div>
    );
  }

  const handleSubmit = () => {
    if (helpful === null) return;
    onSubmit({
      serviceId,
      helpful,
      suggestion: suggestion.trim() || undefined,
      timestamp: Date.now(),
    });
  };

  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4">
      {helpful === null ? (
        /* Step 1: Thumbs up / down */
        <div className="flex items-center gap-4">
          <span className="text-sm text-[var(--color-text-secondary)]">
            Was this helpful?
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setHelpful(true)}
              aria-label="Helpful"
              className="rounded-lg border border-[var(--color-border)] p-2 text-[var(--color-text-secondary)] transition-all duration-200 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
            >
              <ThumbsUp className="h-4 w-4" />
            </button>
            <button
              onClick={() => setHelpful(false)}
              aria-label="Not helpful"
              className="rounded-lg border border-[var(--color-border)] p-2 text-[var(--color-text-secondary)] transition-all duration-200 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
            >
              <ThumbsDown className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Step 2: Optional suggestion */
        <div className="space-y-3">
          <p className="text-sm text-[var(--color-text-secondary)]">
            {helpful ? 'Glad it helped!' : 'Sorry about that.'} Any
            suggestions?{' '}
            <span className="text-xs opacity-60">(optional)</span>
          </p>
          <textarea
            value={suggestion}
            onChange={(e) => setSuggestion(e.target.value)}
            placeholder="Tell us how we can improve…"
            rows={2}
            className="w-full resize-none rounded-lg border border-[var(--color-border)] bg-white px-3 py-2 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)]/50 focus:border-[var(--color-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)]"
          />
          <div className="flex justify-end gap-2">
            <button
              onClick={handleSubmit}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-primary)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--color-primary-dark)]"
            >
              <Send className="h-3.5 w-3.5" />
              Submit
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
