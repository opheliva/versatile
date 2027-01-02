"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { lora, plusJakartaSans } from "@/lib/fonts";

type Question = {
  no: number;
  before: string;
  after: string;
  answer: string;
  accepted?: string[];
  explanation: string;
};

const QUESTIONS: Question[] = [
  {
    no: 1,
    before: "Elaine, the vocalist, is someone",
    after: "my brother admires.",
    answer: "whom",
    accepted: ["whom", "who"],
    explanation:
      '"Whom" refers to a person ("someone") acting as the object of the verb "admires" (my brother admires her). "Who" is also used in informal speech.',
  },
  {
    no: 2,
    before: "Tell me",
    after: "you missed the choir practice.",
    answer: "why",
    explanation:
      '"Why" introduces a clause explaining the reason for missing choir practice.',
  },
  {
    no: 3,
    before: "I am the one",
    after: "requested for an upbeat song.",
    answer: "who",
    explanation:
      '"Who" refers to a person ("the one") functioning as the subject of the relative clause "requested...".',
  },
  {
    no: 4,
    before: "It was very cold",
    after: "the band performed a concert before the break.",
    answer: "when",
    explanation:
      '"When" refers to the time of the event—when the band performed the concert.',
  },
  {
    no: 5,
    before: "The concert tickets,",
    after: "my dad initially reserved, had been sold to another person.",
    answer: "which",
    explanation:
      '"Which" refers to things ("the concert tickets").',
  },
  {
    no: 6,
    before: "That's the stop",
    after: "we get our bus.",
    answer: "where",
    explanation:
      '"Where" refers to a specific place ("the stop") where the action takes place (at which we get our bus).',
  },
];

const WORD_BANK = ["who", "whom", "which", "whose", "where", "when", "why"];

export default function RelativePronounsAdverbsDragPage() {
  const [placements, setPlacements] = useState<Record<number, string>>({});
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [draggingWord, setDraggingWord] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const placedWords = useMemo(
    () => new Set(Object.values(placements).filter(Boolean)),
    [placements]
  );

  const answeredCount = useMemo(
    () => QUESTIONS.filter((q) => Boolean(placements[q.no])).length,
    [placements]
  );

  const isItemCorrect = (q: Question, val: string) => {
    const v = val.trim().toLowerCase();
    if (!v) return false;
    const pool = [q.answer, ...(q.accepted ?? [])].map((x) => x.toLowerCase());
    return pool.includes(v);
  };

  const score = useMemo(() => {
    if (!submitted) return 0;
    return QUESTIONS.reduce(
      (acc, q) => acc + (isItemCorrect(q, placements[q.no] ?? "") ? 1 : 0),
      0
    );
  }, [submitted, placements]);

  const assignToSlot = (no: number, word: string) => {
    if (submitted) return;
    setPlacements((prev) => ({ ...prev, [no]: word }));
    setSelectedWord(null);
    setDraggingWord(null);
  };

  const clearSlot = (no: number) => {
    if (submitted) return;
    setPlacements((prev) => {
      const next = { ...prev };
      delete next[no];
      return next;
    });
  };

  const handleReset = () => {
    setPlacements({});
    setSelectedWord(null);
    setDraggingWord(null);
    setSubmitted(false);
  };

  return (
    <div
      className={`${plusJakartaSans.className} min-h-screen bg-[#fbf7f0] text-[#141414] antialiased`}
    >
      <div className="mx-auto max-w-4xl px-5 pt-10 pb-36 sm:px-8 lg:pt-14 lg:pb-40">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-6">
          <div>
            <Link
              href="/grammar/relative-clauses"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#98302d] hover:underline"
            >
              ← Relative Clauses
            </Link>
            <h1 className={`${lora.className} mt-2 text-3xl sm:text-4xl font-medium`}>
              Relative Pronouns &amp; Adverbs —{" "}
              <span className="italic text-[#98302d]">Drag &amp; Drop</span>
            </h1>
            <p className="mt-1 text-xs font-semibold text-[#525252]">
              Drag a word into each blank (or tap a word, then tap a blank)
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className="rounded-full border border-black/10 bg-white px-3.5 py-1.5">
              {answeredCount}/{QUESTIONS.length} filled
            </span>
            {submitted && (
              <span className="rounded-full bg-[#98302d] px-3.5 py-1.5 text-white">
                Score: {score}/{QUESTIONS.length}
              </span>
            )}
          </div>
        </div>

        {/* Questions 1 - 6 */}
        <div className="mt-6 space-y-4">
          {QUESTIONS.map((q) => {
            const val = placements[q.no] ?? "";
            const ok = submitted && isItemCorrect(q, val);
            const wrong = submitted && !ok;

            const cardClass = !submitted
              ? "border-black/10 bg-white"
              : ok
              ? "border-emerald-300 bg-emerald-50/40"
              : "border-red-300 bg-red-50/40";

            const slotClass = !val
              ? "border-dashed border-black/25 bg-[#fbf7f0] text-[#525252]"
              : !submitted
              ? "border-solid border-[#98302d] bg-[#98302d]/10 text-[#98302d]"
              : ok
              ? "border-solid border-emerald-500 bg-emerald-100 text-emerald-900"
              : "border-solid border-red-500 bg-red-100 text-red-900";

            return (
              <div
                key={q.no}
                className={`rounded-2xl border p-5 space-y-3 transition-colors ${cardClass}`}
              >
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#98302d]">#{q.no}</span>
                    {submitted && ok && (
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-semibold text-emerald-800">
                        Correct
                      </span>
                    )}
                    {submitted && wrong && (
                      <span className="rounded-full bg-red-100 px-2.5 py-0.5 font-semibold text-red-800">
                        Incorrect
                      </span>
                    )}
                  </div>

                  {val && !submitted && (
                    <button
                      type="button"
                      onClick={() => clearSlot(q.no)}
                      className="text-xs font-medium text-[#525252] hover:text-[#98302d]"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-[#141414]">
                  {q.before}{" "}
                  <button
                    type="button"
                    disabled={submitted}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      if (draggingWord) assignToSlot(q.no, draggingWord);
                    }}
                    onClick={() => {
                      if (selectedWord) {
                        assignToSlot(q.no, selectedWord);
                      } else if (val) {
                        clearSlot(q.no);
                      }
                    }}
                    className={`mx-1 inline-flex min-w-[88px] items-center justify-center rounded-lg border-2 px-3 py-0.5 text-sm font-semibold align-baseline transition-colors disabled:cursor-default ${slotClass}`}
                  >
                    {val || "drop here"}
                  </button>{" "}
                  {q.after}
                </p>

                {submitted && (
                  <div className="rounded-xl border border-black/10 bg-white/80 p-3.5 text-xs space-y-1">
                    <p className="font-semibold text-[#141414]">
                      Answer: <span className="text-[#98302d]">{q.answer}</span>
                      {q.accepted && q.accepted.length > 1 && (
                        <span className="font-normal text-[#525252]">
                          {" "}
                          (also accepted:{" "}
                          {q.accepted.filter((a) => a !== q.answer).join(", ")})
                        </span>
                      )}
                    </p>
                    <p className="text-[#525252] leading-relaxed">{q.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap gap-3">
          {!submitted ? (
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className="rounded-full bg-[#98302d] px-7 py-2.5 text-sm font-semibold text-white hover:bg-[#7d2624]"
            >
              Submit ({answeredCount}/{QUESTIONS.length})
            </button>
          ) : (
            <div className="rounded-2xl border border-black/10 bg-white px-5 py-3 text-sm font-semibold">
              Final Score:{" "}
              <span className="text-[#98302d]">
                {score} / {QUESTIONS.length}
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={handleReset}
            className="rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#525252] hover:border-[#98302d]"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Fixed Word Bank */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-black/10 bg-[#fbf7f0]/95 px-4 py-3 backdrop-blur">
        <div className="mx-auto max-w-4xl rounded-2xl border border-black/10 bg-white p-3.5 shadow-sm">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#98302d]">
              Word Bank
            </p>
            {selectedWord && !submitted && (
              <span className="text-xs text-[#525252]">
                Selected: <strong className="text-[#98302d]">{selectedWord}</strong> — tap a blank above
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {WORD_BANK.map((word) => {
              const isSelected = selectedWord === word;
              const isUsed = placedWords.has(word);
              return (
                <button
                  key={word}
                  type="button"
                  disabled={submitted}
                  draggable={!submitted}
                  onDragStart={() => setDraggingWord(word)}
                  onDragEnd={() => setDraggingWord(null)}
                  onClick={() =>
                    setSelectedWord((prev) => (prev === word ? null : word))
                  }
                  className={`cursor-grab active:cursor-grabbing rounded-full px-4 py-1.5 text-sm font-semibold transition-all disabled:cursor-not-allowed ${
                    isSelected
                      ? "bg-[#98302d] text-white ring-2 ring-[#98302d]/30"
                      : isUsed
                      ? "border border-[#98302d]/30 bg-[#fbf7f0] text-[#98302d]"
                      : "border border-black/15 bg-[#fbf7f0] text-[#141414] hover:border-[#98302d]"
                  }`}
                >
                  {word}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}