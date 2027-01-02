"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { lora, plusJakartaSans } from "@/lib/fonts";

type Item = {
  no: number;
  sentenceA: string;
  sentenceB: string;
  prepPair: string;
  hint: string;
  answer: string;
  acceptedAnswers: string[];
  note?: string;
};

const ITEMS: Item[] = [
  {
    no: 1,
    sentenceA: "The man is my professor.",
    sentenceB: "I spoke to him yesterday.",
    prepPair: "to whom",
    hint: "to whom (person) · drop 'him' · no commas",
    answer: "The man to whom I spoke yesterday is my professor.",
    acceptedAnswers: [
      "The man to whom I spoke yesterday is my professor.",
      "The man whom I spoke to yesterday is my professor.",
      "The man who I spoke to yesterday is my professor.",
      "The man that I spoke to yesterday is my professor.",
      "The man I spoke to yesterday is my professor.",
    ],
    note: "Formal: preposition + whom. Informal: 'to' stays at the end.",
  },
  {
    no: 2,
    sentenceA: "The girl is my best friend.",
    sentenceB: "I went shopping with her.",
    prepPair: "with whom",
    hint: "with whom (person) · drop 'her'",
    answer: "The girl with whom I went shopping is my best friend.",
    acceptedAnswers: [
      "The girl with whom I went shopping is my best friend.",
      "The girl whom I went shopping with is my best friend.",
      "The girl who I went shopping with is my best friend.",
      "The girl that I went shopping with is my best friend.",
      "The girl I went shopping with is my best friend.",
    ],
  },
  {
    no: 3,
    sentenceA: "The company is very famous.",
    sentenceB: "He works for it.",
    prepPair: "for which",
    hint: "for which (thing/organization) · drop 'it'",
    answer: "The company for which he works is very famous.",
    acceptedAnswers: [
      "The company for which he works is very famous.",
      "The company which he works for is very famous.",
      "The company that he works for is very famous.",
      "The company he works for is very famous.",
    ],
  },
  {
    no: 4,
    sentenceA: "The topic was interesting.",
    sentenceB: "We talked about it yesterday.",
    prepPair: "about which",
    hint: "about which (thing) · drop 'it'",
    answer: "The topic about which we talked yesterday was interesting.",
    acceptedAnswers: [
      "The topic about which we talked yesterday was interesting.",
      "The topic which we talked about yesterday was interesting.",
      "The topic that we talked about yesterday was interesting.",
      "The topic we talked about yesterday was interesting.",
    ],
  },
  {
    no: 5,
    sentenceA: "The house is very beautiful.",
    sentenceB: "They live in it.",
    prepPair: "in which",
    hint: "in which (place/thing) · drop 'it'",
    answer: "The house in which they live is very beautiful.",
    acceptedAnswers: [
      "The house in which they live is very beautiful.",
      "The house which they live in is very beautiful.",
      "The house that they live in is very beautiful.",
      "The house they live in is very beautiful.",
      "The house where they live is very beautiful.",
    ],
  },
  {
    no: 6,
    sentenceA: "The chair is broken.",
    sentenceB: "I was sitting on it.",
    prepPair: "on which",
    hint: "on which (thing) · drop 'it'",
    answer: "The chair on which I was sitting is broken.",
    acceptedAnswers: [
      "The chair on which I was sitting is broken.",
      "The chair which I was sitting on is broken.",
      "The chair that I was sitting on is broken.",
      "The chair I was sitting on is broken.",
    ],
  },
  {
    no: 7,
    sentenceA: "The person is my manager.",
    sentenceB: "You sent the email to him.",
    prepPair: "to whom",
    hint: "to whom (person) · drop 'him'",
    answer: "The person to whom you sent the email is my manager.",
    acceptedAnswers: [
      "The person to whom you sent the email is my manager.",
      "The person whom you sent the email to is my manager.",
      "The person who you sent the email to is my manager.",
      "The person that you sent the email to is my manager.",
      "The person you sent the email to is my manager.",
    ],
  },
  {
    no: 8,
    sentenceA: "The country is very beautiful.",
    sentenceB: "She comes from it.",
    prepPair: "from which",
    hint: "from which (country/thing) · drop 'it'",
    answer: "The country from which she comes is very beautiful.",
    acceptedAnswers: [
      "The country from which she comes is very beautiful.",
      "The country which she comes from is very beautiful.",
      "The country that she comes from is very beautiful.",
      "The country she comes from is very beautiful.",
    ],
  },
  {
    no: 9,
    sentenceA: "The colleague is very helpful.",
    sentenceB: "I worked with her.",
    prepPair: "with whom",
    hint: "with whom (person) · drop 'her'",
    answer: "The colleague with whom I worked is very helpful.",
    acceptedAnswers: [
      "The colleague with whom I worked is very helpful.",
      "The colleague whom I worked with is very helpful.",
      "The colleague who I worked with is very helpful.",
      "The colleague that I worked with is very helpful.",
      "The colleague I worked with is very helpful.",
    ],
  },
  {
    no: 10,
    sentenceA: "The book is very interesting.",
    sentenceB: "I told you about it.",
    prepPair: "about which",
    hint: "about which (thing) · drop 'it'",
    answer: "The book about which I told you is very interesting.",
    acceptedAnswers: [
      "The book about which I told you is very interesting.",
      "The book which I told you about is very interesting.",
      "The book that I told you about is very interesting.",
      "The book I told you about is very interesting.",
    ],
  },
  {
    no: 11,
    sentenceA: "The woman is a famous writer.",
    sentenceB: "I received a letter from her.",
    prepPair: "from whom",
    hint: "from whom (person) · drop 'her'",
    answer: "The woman from whom I received a letter is a famous writer.",
    acceptedAnswers: [
      "The woman from whom I received a letter is a famous writer.",
      "The woman whom I received a letter from is a famous writer.",
      "The woman who I received a letter from is a famous writer.",
      "The woman that I received a letter from is a famous writer.",
      "The woman I received a letter from is a famous writer.",
    ],
  },
  {
    no: 12,
    sentenceA: "The organization supports poor children.",
    sentenceB: "She volunteers for it.",
    prepPair: "for which",
    hint: "for which (organization/thing) · drop 'it'",
    answer: "The organization for which she volunteers supports poor children.",
    acceptedAnswers: [
      "The organization for which she volunteers supports poor children.",
      "The organization which she volunteers for supports poor children.",
      "The organization that she volunteers for supports poor children.",
      "The organization she volunteers for supports poor children.",
    ],
  },
  {
    no: 13,
    sentenceA: "The room is very small.",
    sentenceB: "We held the meeting in it.",
    prepPair: "in which",
    hint: "in which (room/thing) · drop 'it'",
    answer: "The room in which we held the meeting is very small.",
    acceptedAnswers: [
      "The room in which we held the meeting is very small.",
      "The room which we held the meeting in is very small.",
      "The room that we held the meeting in is very small.",
      "The room we held the meeting in is very small.",
      "The room where we held the meeting is very small.",
    ],
  },
  {
    no: 14,
    sentenceA: "The friend is a doctor.",
    sentenceB: "I borrowed some money from him.",
    prepPair: "from whom",
    hint: "from whom (person) · drop 'him'",
    answer: "The friend from whom I borrowed some money is a doctor.",
    acceptedAnswers: [
      "The friend from whom I borrowed some money is a doctor.",
      "The friend whom I borrowed some money from is a doctor.",
      "The friend who I borrowed some money from is a doctor.",
      "The friend that I borrowed some money from is a doctor.",
      "The friend I borrowed some money from is a doctor.",
    ],
  },
  {
    no: 15,
    sentenceA: "The subject is difficult.",
    sentenceB: "The students are interested in it.",
    prepPair: "in which",
    hint: "in which (subject/thing) · drop 'it'",
    answer: "The subject in which the students are interested is difficult.",
    acceptedAnswers: [
      "The subject in which the students are interested is difficult.",
      "The subject which the students are interested in is difficult.",
      "The subject that the students are interested in is difficult.",
      "The subject the students are interested in is difficult.",
    ],
  },
];

function norm(s: string) {
  return s
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[.,!?"]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function isCorrect(userInput: string, item: Item) {
  const u = norm(userInput);
  if (!u) return false;
  return [item.answer, ...item.acceptedAnswers].some((ans) => u === norm(ans));
}

export default function PrepositionsRelativeClausesPage() {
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
              Prepositions + <span className="italic text-[#98302d]">whom / which</span>
            </h1>
            <p className="mt-1 text-xs font-semibold text-[#525252]">
              Formula: preposition + whom (people) / which (things) — never use &ldquo;who&rdquo; or &ldquo;that&rdquo; after a preposition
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
                    {hints[it.no] ? "Hide hint" : "Show hint"}
                  </button>
                </div>

                <div className="space-y-0.5 text-sm font-medium">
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
                  placeholder={`Combine using "${it.prepPair}"...`}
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