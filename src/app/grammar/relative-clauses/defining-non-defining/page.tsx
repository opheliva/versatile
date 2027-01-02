"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { lora, plusJakartaSans } from "@/lib/fonts";

type ClauseType = "defining" | "non-defining";

type Question = {
  no: number;
  before: string;
  after: string;
  answer: string;
  accepted: string[];
  clauseType: ClauseType;
  explanation: string;
};

const QUESTIONS: Question[] = [
  {
    no: 1,
    before: "Paris,",
    after: "is the capital of France, attracts millions of tourists.",
    answer: "which",
    accepted: ["which"],
    clauseType: "non-defining",
    explanation:
      'Non-defining (extra info about a unique city, set off by commas). Use "which" for things/places as the subject; "that" cannot be used after a comma.',
  },
  {
    no: 2,
    before: "The man",
    after: "you met at the party is my uncle.",
    answer: "whom",
    accepted: ["whom", "who", "that"],
    clauseType: "defining",
    explanation:
      'Defining (essential info telling us which man, no commas). "whom" is formal for a person as object; "who" and "that" are also accepted here.',
  },
  {
    no: 3,
    before: "My grandmother,",
    after: "is over 80 years old, still works in her garden.",
    answer: "who",
    accepted: ["who"],
    clauseType: "non-defining",
    explanation:
      'Non-defining (extra info, commas). Use "who" for a person as the subject; "that" is not allowed in non-defining clauses.',
  },
  {
    no: 4,
    before: "This is the restaurant",
    after: "we had dinner last night.",
    answer: "where",
    accepted: ["where"],
    clauseType: "defining",
    explanation:
      'Defining (identifies which restaurant, no commas). Use the relative adverb "where" to refer to a place (= at/in which).',
  },
  {
    no: 5,
    before: "The boy",
    after: "father is a famous singer is my classmate.",
    answer: "whose",
    accepted: ["whose"],
    clauseType: "defining",
    explanation:
      'Defining (identifies which boy, no commas). Use "whose" to show possession (his father).',
  },
  {
    no: 6,
    before: "July,",
    after: "many people go on holiday, is usually very hot.",
    answer: "when",
    accepted: ["when"],
    clauseType: "non-defining",
    explanation:
      'Non-defining (extra info about July, commas). Use the relative adverb "when" to refer to a time (= in which).',
  },
  {
    no: 7,
    before: "The book",
    after: "I bought yesterday is very interesting.",
    answer: "which",
    accepted: ["which", "that"],
    clauseType: "defining",
    explanation:
      'Defining (specifies which book, no commas). Both "which" and "that" can refer to a thing as the object.',
  },
  {
    no: 8,
    before: "Mr. Brown,",
    after: "daughter studies with me, is a famous writer.",
    answer: "whose",
    accepted: ["whose"],
    clauseType: "non-defining",
    explanation:
      'Non-defining (extra info about a named person, commas). Use "whose" to indicate possession (his daughter).',
  },
  {
    no: 9,
    before: "The reason",
    after: "she left early was unclear.",
    answer: "why",
    accepted: ["why"],
    clauseType: "defining",
    explanation:
      'Defining (identifies the reason, no commas). Use the relative adverb "why" after "the reason".',
  },
  {
    no: 10,
    before: "My hometown,",
    after: "I was born and raised, has changed a lot.",
    answer: "where",
    accepted: ["where"],
    clauseType: "non-defining",
    explanation:
      'Non-defining (extra info about "my hometown", commas). Use "where" for a place.',
  },
  {
    no: 11,
    before: "The woman",
    after: "lives next door is a doctor.",
    answer: "who",
    accepted: ["who", "that"],
    clauseType: "defining",
    explanation:
      'Defining (tells us which woman, no commas). Use "who" or "that" for a person as the subject.',
  },
  {
    no: 12,
    before: "The Eiffel Tower,",
    after: "was built in 1889, is a famous landmark.",
    answer: "which",
    accepted: ["which"],
    clauseType: "non-defining",
    explanation:
      'Non-defining (extra info about a unique landmark, commas). Use "which" for things; "that" cannot be used.',
  },
  {
    no: 13,
    before: "The girl to",
    after: "I spoke was very friendly.",
    answer: "whom",
    accepted: ["whom"],
    clauseType: "defining",
    explanation:
      'Defining (identifies which girl, no commas). After a preposition ("to"), use "whom" for a person (never "who" or "that").',
  },
  {
    no: 14,
    before: "I remember the day",
    after: "we first met.",
    answer: "when",
    accepted: ["when"],
    clauseType: "defining",
    explanation:
      'Defining (specifies which day, no commas). Use the relative adverb "when" to refer to time.',
  },
  {
    no: 15,
    before: "My brother,",
    after: "lives in Japan, is coming home next week.",
    answer: "who",
    accepted: ["who"],
    clauseType: "non-defining",
    explanation:
      'Non-defining (implies the speaker has one brother, commas). Use "who" for a person; "that" is not allowed.',
  },
  {
    no: 16,
    before: "The woman",
    after: "works at the hospital is my aunt.",
    answer: "who",
    accepted: ["who", "that"],
    clauseType: "defining",
    explanation:
      'Defining (identifies which woman, no commas). Use "who" or "that" for a person as the subject.',
  },
  {
    no: 17,
    before: "The computer",
    after: "I use every day is quite old.",
    answer: "which",
    accepted: ["which", "that"],
    clauseType: "defining",
    explanation:
      'Defining (identifies which computer, no commas). Use "which" or "that" for a thing.',
  },
  {
    no: 18,
    before: "The boy",
    after: "won the competition is my neighbor.",
    answer: "who",
    accepted: ["who", "that"],
    clauseType: "defining",
    explanation:
      'Defining (identifies which boy, no commas). Use "who" or "that" for a person as the subject.',
  },
  {
    no: 19,
    before: "The cake",
    after: "my mother made was delicious.",
    answer: "which",
    accepted: ["which", "that"],
    clauseType: "defining",
    explanation:
      'Defining (identifies which cake, no commas). Use "which" or "that" for a thing as the object.',
  },
  {
    no: 20,
    before: "The girl",
    after: "brother is a professional footballer is in my class.",
    answer: "whose",
    accepted: ["whose"],
    clauseType: "defining",
    explanation:
      'Defining (identifies which girl, no commas). Use "whose" to show possession (her brother).',
  },
  {
    no: 21,
    before: "This is the park",
    after: "we usually go jogging.",
    answer: "where",
    accepted: ["where"],
    clauseType: "defining",
    explanation:
      'Defining (identifies which park, no commas). Use "where" for a place (= in which).',
  },
  {
    no: 22,
    before: "The car",
    after: "is parked outside belongs to my father.",
    answer: "which",
    accepted: ["which", "that"],
    clauseType: "defining",
    explanation:
      'Defining (identifies which car, no commas). Use "which" or "that" for a thing as the subject.',
  },
  {
    no: 23,
    before: "The song",
    after: "she sang at the concert was beautiful.",
    answer: "which",
    accepted: ["which", "that"],
    clauseType: "defining",
    explanation:
      'Defining (identifies which song, no commas). Use "which" or "that" for a thing as the object.',
  },
  {
    no: 24,
    before: "The doctor",
    after: "treated my grandfather was very kind.",
    answer: "who",
    accepted: ["who", "that"],
    clauseType: "defining",
    explanation:
      'Defining (identifies which doctor, no commas). Use "who" or "that" for a person as the subject.',
  },
  {
    no: 25,
    before: "The bag",
    after: "I left on the bus has my wallet in it.",
    answer: "which",
    accepted: ["which", "that"],
    clauseType: "defining",
    explanation:
      'Defining (identifies which bag, no commas). Use "which" or "that" for a thing as the object.',
  },
  {
    no: 26,
    before: "London,",
    after: "is one of the most famous cities in the world, attracts many tourists.",
    answer: "which",
    accepted: ["which"],
    clauseType: "non-defining",
    explanation:
      'Non-defining (extra info about London, commas). Use "which" for things/places; "that" cannot be used.',
  },
  {
    no: 27,
    before: "My best friend,",
    after: "lives in Da Nang, is coming to visit me.",
    answer: "who",
    accepted: ["who"],
    clauseType: "non-defining",
    explanation:
      'Non-defining (extra info about "my best friend", commas). Use "who" for a person; "that" is not allowed.',
  },
  {
    no: 28,
    before: "The Great Wall of China,",
    after: "attracts millions of visitors every year, is a famous landmark.",
    answer: "which",
    accepted: ["which"],
    clauseType: "non-defining",
    explanation:
      'Non-defining (extra info about a unique landmark, commas). Use "which" for things; "that" cannot be used.',
  },
  {
    no: 29,
    before: "My smartphone,",
    after: "I bought two years ago, still works well.",
    answer: "which",
    accepted: ["which"],
    clauseType: "non-defining",
    explanation:
      'Non-defining (extra info about "my smartphone", commas). Use "which" for a thing; "that" is not allowed.',
  },
  {
    no: 30,
    before: "Mr. Brown,",
    after: "teaches us mathematics, is very patient.",
    answer: "who",
    accepted: ["who"],
    clauseType: "non-defining",
    explanation:
      'Non-defining (extra info about Mr. Brown, commas). Use "who" for a person; "that" is not allowed.',
  },
];

const WORD_BANK = ["who", "whom", "which", "that", "whose", "where", "when", "why"];

export default function DefiningNonDefiningDragPage() {
  const [words, setWords] = useState<Record<number, string>>({});
  const [types, setTypes] = useState<Record<number, ClauseType>>({});
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [draggingWord, setDraggingWord] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [filterWrong, setFilterWrong] = useState(false);

  const wordFilledCount = useMemo(
    () => QUESTIONS.filter((q) => Boolean(words[q.no])).length,
    [words]
  );

  const typeFilledCount = useMemo(
    () => QUESTIONS.filter((q) => Boolean(types[q.no])).length,
    [types]
  );

  const isWordCorrect = (q: Question, val: string) =>
    Boolean(val) && q.accepted.includes(val.trim().toLowerCase());

  const isTypeCorrect = (q: Question, val?: ClauseType) => val === q.clauseType;

  const { wordScore, typeScore } = useMemo(() => {
    if (!submitted) return { wordScore: 0, typeScore: 0 };
    return QUESTIONS.reduce(
      (acc, q) => ({
        wordScore: acc.wordScore + (isWordCorrect(q, words[q.no] ?? "") ? 1 : 0),
        typeScore: acc.typeScore + (isTypeCorrect(q, types[q.no]) ? 1 : 0),
      }),
      { wordScore: 0, typeScore: 0 }
    );
  }, [submitted, words, types]);

  const totalScore = wordScore + typeScore;
  const maxScore = QUESTIONS.length * 2;

  const assignWord = (no: number, word: string) => {
    if (submitted) return;
    setWords((prev) => ({ ...prev, [no]: word }));
    setSelectedWord(null);
    setDraggingWord(null);
  };

  const clearWord = (no: number) => {
    if (submitted) return;
    setWords((prev) => {
      const next = { ...prev };
      delete next[no];
      return next;
    });
  };

  const assignType = (no: number, value: ClauseType) => {
    if (submitted) return;
    setTypes((prev) => ({ ...prev, [no]: value }));
  };

  const handleReset = () => {
    setWords({});
    setTypes({});
    setSelectedWord(null);
    setDraggingWord(null);
    setSubmitted(false);
    setFilterWrong(false);
  };

  const visibleQuestions = useMemo(() => {
    if (!submitted || !filterWrong) return QUESTIONS;
    return QUESTIONS.filter(
      (q) => !isWordCorrect(q, words[q.no] ?? "") || !isTypeCorrect(q, types[q.no])
    );
  }, [submitted, filterWrong, words, types]);

  return (
    <div
      className={`${plusJakartaSans.className} min-h-screen bg-[#fbf7f0] text-[#141414] antialiased`}
    >
      <div className="mx-auto max-w-4xl px-5 pt-10 pb-40 sm:px-8 lg:pt-14 lg:pb-44">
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
              Defining vs. Non-defining —{" "}
              <span className="italic text-[#98302d]">Drag &amp; Classify</span>
            </h1>
            <p className="mt-1 text-xs font-semibold text-[#525252]">
              1) Drag/tap a relative word into each blank · 2) Choose Defining or Non-defining
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full border border-black/10 bg-white px-3 py-1.5">
              Words: {wordFilledCount}/{QUESTIONS.length}
            </span>
            <span className="rounded-full border border-black/10 bg-white px-3 py-1.5">
              Type: {typeFilledCount}/{QUESTIONS.length}
            </span>
            {submitted && (
              <span className="rounded-full bg-[#98302d] px-3.5 py-1.5 text-white">
                Score: {totalScore}/{maxScore}
              </span>
            )}
          </div>
        </div>

        {/* Summary Banner after Submit */}
        {submitted && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-black/10 bg-white p-4">
            <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
              <span>
                Total: <strong className="text-[#98302d]">{totalScore}/{maxScore}</strong>
              </span>
              <span className="text-xs text-[#525252]">
                Words: {wordScore}/{QUESTIONS.length} · Clause Type: {typeScore}/
                {QUESTIONS.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFilterWrong(false)}
                className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                  !filterWrong
                    ? "bg-[#141414] text-white"
                    : "border border-black/15 bg-[#fbf7f0] text-[#525252]"
                }`}
              >
                All ({QUESTIONS.length})
              </button>
              <button
                type="button"
                onClick={() => setFilterWrong(true)}
                className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                  filterWrong
                    ? "bg-[#98302d] text-white"
                    : "border border-black/15 bg-[#fbf7f0] text-[#525252]"
                }`}
              >
                Wrong only
              </button>
            </div>
          </div>
        )}

        {/* Questions 1 - 30 */}
        <div className="mt-6 space-y-4">
          {visibleQuestions.map((q) => {
            const wordVal = words[q.no] ?? "";
            const typeVal = types[q.no];

            const wordOk = submitted && isWordCorrect(q, wordVal);
            const typeOk = submitted && isTypeCorrect(q, typeVal);
            const bothOk = submitted && wordOk && typeOk;

            const cardClass = !submitted
              ? "border-black/10 bg-white"
              : bothOk
              ? "border-emerald-300 bg-emerald-50/40"
              : "border-red-300 bg-red-50/40";

            const slotClass = !wordVal
              ? "border-dashed border-black/25 bg-[#fbf7f0] text-[#525252]"
              : !submitted
              ? "border-solid border-[#98302d] bg-[#98302d]/10 text-[#98302d]"
              : wordOk
              ? "border-solid border-emerald-500 bg-emerald-100 text-emerald-900"
              : "border-solid border-red-500 bg-red-100 text-red-900";

            return (
              <div
                key={q.no}
                className={`rounded-2xl border p-5 space-y-3 transition-colors ${cardClass}`}
              >
                {/* Top row: number + clause type toggle */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-bold text-[#98302d]">#{q.no}</span>
                    {submitted && (
                      <>
                        <span
                          className={`rounded-full px-2 py-0.5 font-semibold ${
                            wordOk
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          Word {wordOk ? "✓" : "✗"}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 font-semibold ${
                            typeOk
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          Type {typeOk ? "✓" : "✗"}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Step 2: Defining vs Non-defining toggle */}
                  <div className="flex items-center gap-1 rounded-full border border-black/10 bg-[#fbf7f0] p-1">
                    {(["defining", "non-defining"] as const).map((opt) => {
                      const active = typeVal === opt;
                      let btnStyle = active
                        ? "bg-[#98302d] text-white"
                        : "text-[#525252] hover:text-[#141414]";

                      if (submitted && active) {
                        btnStyle = typeOk
                          ? "bg-emerald-600 text-white"
                          : "bg-red-600 text-white";
                      } else if (submitted && opt === q.clauseType) {
                        btnStyle = "bg-emerald-100 text-emerald-900 font-semibold";
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={submitted}
                          onClick={() => assignType(q.no, opt)}
                          className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors disabled:cursor-default ${btnStyle}`}
                        >
                          {opt === "defining" ? "Defining" : "Non-defining"}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 1: Sentence with drop zone */}
                <p className="text-sm sm:text-base leading-relaxed text-[#141414]">
                  {q.before}{" "}
                  <button
                    type="button"
                    disabled={submitted}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      if (draggingWord) assignWord(q.no, draggingWord);
                    }}
                    onClick={() => {
                      if (selectedWord) {
                        assignWord(q.no, selectedWord);
                      } else if (wordVal) {
                        clearWord(q.no);
                      }
                    }}
                    className={`mx-1 inline-flex min-w-[84px] items-center justify-center rounded-lg border-2 px-3 py-0.5 text-sm font-semibold align-baseline transition-colors disabled:cursor-default ${slotClass}`}
                  >
                    {wordVal || "drop here"}
                  </button>{" "}
                  {q.after}
                </p>

                {/* Explanation */}
                {submitted && (
                  <div className="rounded-xl border border-black/10 bg-white/85 p-3.5 text-xs space-y-1">
                    <p className="font-semibold text-[#141414]">
                      Answer:{" "}
                      <span className="text-[#98302d]">{q.accepted.join(" / ")}</span>
                      <span className="mx-2 text-black/20">|</span>
                      Clause:{" "}
                      <span className="text-[#1f6f54]">
                        {q.clauseType === "defining" ? "Defining" : "Non-defining"}
                      </span>
                    </p>
                    <p className="text-[#525252] leading-relaxed">{q.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-wrap gap-3">
          {!submitted ? (
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className="rounded-full bg-[#98302d] px-7 py-2.5 text-sm font-semibold text-white hover:bg-[#7d2624]"
            >
              Submit ({wordFilledCount}/{QUESTIONS.length} words · {typeFilledCount}/
              {QUESTIONS.length} types)
            </button>
          ) : (
            <div className="rounded-2xl border border-black/10 bg-white px-5 py-3 text-sm font-semibold">
              Final Score:{" "}
              <span className="text-[#98302d]">
                {totalScore} / {maxScore}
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
            {selectedWord && !submitted ? (
              <span className="text-xs text-[#525252]">
                Selected: <strong className="text-[#98302d]">{selectedWord}</strong> — tap a blank above
              </span>
            ) : (
              <span className="text-[11px] text-[#525252]">
                Reusable chips · &ldquo;that&rdquo; is allowed in Defining clauses only
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {WORD_BANK.map((word) => {
              const isSelected = selectedWord === word;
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