"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { lora, plusJakartaSans } from "@/lib/fonts";

type Item = {
  no: number;
  sentenceA: string;
  sentenceB: string;
  hint: string;
  answer: string;
  acceptedAnswers: string[];
  note?: string;
};

const ITEMS: Item[] = [
  {
    no: 1,
    sentenceA: "I know a girl.",
    sentenceB: "She speaks three languages.",
    hint: "who (person, subject) · defining clause, no commas",
    answer: "I know a girl who speaks three languages.",
    acceptedAnswers: [
      "I know a girl who speaks three languages.",
      "I know a girl that speaks three languages.",
    ],
  },
  {
    no: 2,
    sentenceA: "The man is my teacher.",
    sentenceB: "He is standing near the door.",
    hint: "who / that (person, subject) · insert right after 'The man'",
    answer: "The man who is standing near the door is my teacher.",
    acceptedAnswers: [
      "The man who is standing near the door is my teacher.",
      "The man that is standing near the door is my teacher.",
    ],
  },
  {
    no: 3,
    sentenceA: "I bought a book.",
    sentenceB: "It explains English grammar.",
    hint: "which / that (thing, subject)",
    answer: "I bought a book which/that explains English grammar.",
    acceptedAnswers: [
      "I bought a book which explains English grammar.",
      "I bought a book that explains English grammar.",
    ],
  },
  {
    no: 4,
    sentenceA: "The woman is a doctor.",
    sentenceB: "You met her yesterday.",
    hint: "whom / who / that (person, object) · drop 'her'",
    answer: "The woman whom/who/that you met yesterday is a doctor.",
    acceptedAnswers: [
      "The woman whom you met yesterday is a doctor.",
      "The woman who you met yesterday is a doctor.",
      "The woman that you met yesterday is a doctor.",
      "The woman you met yesterday is a doctor.",
    ],
    note: "Because 'whom/who/that' is the object here, you can also omit it in defining clauses.",
  },
  {
    no: 5,
    sentenceA: "I have a friend.",
    sentenceB: "His father is a famous singer.",
    hint: "whose (possession) · replaces 'His'",
    answer: "I have a friend whose father is a famous singer.",
    acceptedAnswers: ["I have a friend whose father is a famous singer."],
  },
  {
    no: 6,
    sentenceA: "The dog is very friendly.",
    sentenceB: "It lives next door.",
    hint: "which / that (animal, subject)",
    answer: "The dog which/that lives next door is very friendly.",
    acceptedAnswers: [
      "The dog which lives next door is very friendly.",
      "The dog that lives next door is very friendly.",
    ],
  },
  {
    no: 7,
    sentenceA: "This is the restaurant.",
    sentenceB: "We had dinner there last night.",
    hint: "where (place) · replaces 'there'",
    answer: "This is the restaurant where we had dinner last night.",
    acceptedAnswers: [
      "This is the restaurant where we had dinner last night.",
      "This is the restaurant in which we had dinner last night.",
      "This is the restaurant at which we had dinner last night.",
    ],
  },
  {
    no: 8,
    sentenceA: "The boy is my younger brother.",
    sentenceB: "You are talking to him.",
    hint: "whom / who / that (person, object of preposition) · drop 'him'",
    answer: "The boy whom/who/that you are talking to is my younger brother.",
    acceptedAnswers: [
      "The boy whom you are talking to is my younger brother.",
      "The boy who you are talking to is my younger brother.",
      "The boy that you are talking to is my younger brother.",
      "The boy you are talking to is my younger brother.",
      "The boy to whom you are talking is my younger brother.",
    ],
  },
  {
    no: 9,
    sentenceA: "She likes the dress.",
    sentenceB: "I bought it for her birthday.",
    hint: "which / that (thing, object) · drop 'it'",
    answer: "She likes the dress which/that I bought for her birthday.",
    acceptedAnswers: [
      "She likes the dress which I bought for her birthday.",
      "She likes the dress that I bought for her birthday.",
      "She likes the dress I bought for her birthday.",
    ],
  },
  {
    no: 10,
    sentenceA: "The students are very hardworking.",
    sentenceB: "They study in this classroom.",
    hint: "who / that (people, subject)",
    answer: "The students who/that study in this classroom are very hardworking.",
    acceptedAnswers: [
      "The students who study in this classroom are very hardworking.",
      "The students that study in this classroom are very hardworking.",
    ],
  },
  {
    no: 11,
    sentenceA: "I met a woman.",
    sentenceB: "Her son studies at Harvard University.",
    hint: "whose (possession) · replaces 'Her'",
    answer: "I met a woman whose son studies at Harvard University.",
    acceptedAnswers: ["I met a woman whose son studies at Harvard University."],
  },
  {
    no: 12,
    sentenceA: "The movie was very interesting.",
    sentenceB: "We watched it last weekend.",
    hint: "which / that (thing, object) · drop 'it'",
    answer: "The movie which/that we watched last weekend was very interesting.",
    acceptedAnswers: [
      "The movie which we watched last weekend was very interesting.",
      "The movie that we watched last weekend was very interesting.",
      "The movie we watched last weekend was very interesting.",
    ],
  },
  {
    no: 13,
    sentenceA: "The house belongs to my uncle.",
    sentenceB: "It has a beautiful garden.",
    hint: "which / that (thing, subject)",
    answer: "The house which/that belongs to my uncle has a beautiful garden.",
    acceptedAnswers: [
      "The house which belongs to my uncle has a beautiful garden.",
      "The house that belongs to my uncle has a beautiful garden.",
    ],
  },
  {
    no: 14,
    sentenceA: "The teacher is very kind.",
    sentenceB: "She teaches us English.",
    hint: "who / that (person, subject)",
    answer: "The teacher who teaches us English is very kind.",
    acceptedAnswers: [
      "The teacher who teaches us English is very kind.",
      "The teacher that teaches us English is very kind.",
    ],
  },
  {
    no: 15,
    sentenceA: "The phone is very expensive.",
    sentenceB: "My brother bought it yesterday.",
    hint: "which / that (thing, object) · drop 'it'",
    answer: "The phone which/that my brother bought yesterday is very expensive.",
    acceptedAnswers: [
      "The phone which my brother bought yesterday is very expensive.",
      "The phone that my brother bought yesterday is very expensive.",
      "The phone my brother bought yesterday is very expensive.",
    ],
  },
];

function norm(s: string) {
  return s
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\s*\/\s*/g, "/")
    .replace(/[.,!?"]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function expandSlashVariants(candidate: string): string[] {
  const tokens = candidate.split(" ");
  let variants = [""];

  for (const token of tokens) {
    if (token.includes("/")) {
      const parts = token.split("/");
      variants = variants.flatMap((prefix) =>
        parts.map((part) => (prefix ? `${prefix} ${part}` : part))
      );
    } else {
      variants = variants.map((prefix) => (prefix ? `${prefix} ${token}` : token));
    }
  }

  return variants;
}

function isCorrect(userInput: string, item: Item) {
  const u = norm(userInput);
  if (!u) return false;
  const candidates = [item.answer, ...(item.acceptedAnswers ?? [])].flatMap(
    expandSlashVariants
  );
  return candidates.some((ans) => u === norm(ans));
}

export default function CombineRelativeClausesPage() {
  const [inputs, setInputs] = useState<Record<number, string>>({});
  const [hints, setHints] = useState<Record<number, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const done = useMemo(
    () => ITEMS.filter((it) => (inputs[it.no] ?? "").trim().length > 0).length,
    [inputs]
  );
  const allDone = done === ITEMS.length;

  const score = useMemo(() => {
    if (!submitted) return 0;
    return ITEMS.reduce(
      (acc, it) => acc + (isCorrect(inputs[it.no] ?? "", it) ? 1 : 0),
      0
    );
  }, [submitted, inputs]);

  return (
    <div
      className={`${plusJakartaSans.className} min-h-screen bg-[#fbf7f0] text-[#141414] antialiased`}
    >
      <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 lg:py-14">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-6">
          <div>
            <Link
              href="/grammar/relative-clauses"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#98302d] hover:underline"
            >
              ← Relative Clauses
            </Link>
            <h1 className={`${lora.className} mt-2 text-3xl sm:text-4xl font-medium`}>
              Sentence Combination <span className="italic text-[#98302d]">Practice</span>
            </h1>
            <p className="mt-1 text-xs font-semibold text-[#525252]">
              Combine each pair into one sentence using a relative pronoun or adverb
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className="rounded-full border border-black/10 bg-white px-3.5 py-1.5">
              {done}/{ITEMS.length}
            </span>
            {submitted && (
              <span className="rounded-full bg-[#98302d] px-3.5 py-1.5 text-white">
                Score: {score}/{ITEMS.length}
              </span>
            )}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (allDone) setSubmitted(true);
          }}
          className="mt-7 space-y-4"
        >
          {ITEMS.map((it) => {
            const ok = submitted && isCorrect(inputs[it.no] ?? "", it);
            const cardBorder = submitted
              ? ok
                ? "border-emerald-300 bg-emerald-50/40"
                : "border-red-300 bg-red-50/40"
              : "border-black/10 bg-white";
            const inputBorder = submitted
              ? ok
                ? "border-emerald-400 bg-white focus:border-emerald-600"
                : "border-red-400 bg-white focus:border-red-600"
              : "border-black/15 bg-[#fbf7f0] focus:border-[#98302d] focus:bg-white";

            return (
              <div
                key={it.no}
                className={`rounded-2xl border p-5 space-y-3 transition-colors ${cardBorder}`}
              >
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#98302d]">#{it.no}</span>
                    {submitted && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-semibold ${
                          ok
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {ok ? "Correct" : "Incorrect"}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setHints((p) => ({ ...p, [it.no]: !p[it.no] }))}
                    className="font-semibold text-[#525252] hover:text-[#98302d]"
                  >
                    {hints[it.no] ? "Hide hint" : "Show key"}
                  </button>
                </div>

                <div className="space-y-1 text-sm font-medium">
                  <p>{it.sentenceA}</p>
                  <p className="text-[#525252]">{it.sentenceB}</p>
                </div>

                <input
                  type="text"
                  value={inputs[it.no] ?? ""}
                  onChange={(e) => {
                    setInputs((p) => ({ ...p, [it.no]: e.target.value }));
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Combine into one relative clause sentence..."
                  className={`w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none ${inputBorder}`}
                />

                {hints[it.no] && (
                  <p className="rounded-xl bg-[#fbf7f0] px-3.5 py-2 text-xs text-[#525252]">
                    <span className="font-semibold text-[#98302d]">Hint:</span> {it.hint}
                  </p>
                )}

                {submitted && (
                  <div
                    className={`rounded-xl border p-3.5 text-xs space-y-1 ${
                      ok
                        ? "border-emerald-200 bg-emerald-50/70"
                        : "border-red-200 bg-red-50/70"
                    }`}
                  >
                    <p className="font-semibold text-[#141414]">Answer: {it.answer}</p>
                    {it.note && (
                      <p className="text-[#525252]">
                        <span className="font-semibold">Note:</span> {it.note}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={!allDone}
              className={`rounded-full px-6 py-2.5 text-sm font-semibold ${
                allDone
                  ? "bg-[#98302d] text-white hover:bg-[#7d2624]"
                  : "cursor-not-allowed bg-black/15 text-black/45"
              }`}
            >
              Submit ({done}/{ITEMS.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setInputs({});
                setHints({});
                setSubmitted(false);
              }}
              className="rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#525252]"
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}