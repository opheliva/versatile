"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { lora, plusJakartaSans } from "@/lib/fonts";

type Item = {
  no: number;
  direct: string;
  hint: string;
  answer: string;
  acceptedAnswers?: string[];
  note?: string;
};

const ITEMS: Item[] = [
  {
    no: 1,
    direct: 'The teacher said, “Open your books.”',
    hint: "Positive command · told + O + to V · your -> our / my",
    answer: "The teacher told us to open our books.",
    acceptedAnswers: [
      "The teacher told me to open my books.",
      "The teacher told us to open their books.",
      "The teacher asked us to open our books.",
      "The teacher asked me to open my books.",
    ],
  },
  {
    no: 2,
    direct: 'My mother said, “Clean your room.”',
    hint: "Positive command · told + O + to V · your -> my",
    answer: "My mother told me to clean my room.",
    acceptedAnswers: [
      "My mother told us to clean our rooms.",
      "My mother asked me to clean my room.",
    ],
  },
  {
    no: 3,
    direct: 'The doctor said, “Take this medicine every day.”',
    hint: "Positive command · to V · this -> that",
    answer: "The doctor told me to take that medicine every day.",
    acceptedAnswers: [
      "The doctor told us to take that medicine every day.",
      "The doctor advised me to take that medicine every day.",
    ],
  },
  {
    no: 4,
    direct: 'The teacher said, “Listen carefully.”',
    hint: "Positive command · told + O + to V",
    answer: "The teacher told us to listen carefully.",
    acceptedAnswers: [
      "The teacher told me to listen carefully.",
      "The teacher asked us to listen carefully.",
    ],
  },
  {
    no: 5,
    direct: 'My father said, “Finish your homework before dinner.”',
    hint: "Positive command · told + O + to V · your -> my",
    answer: "My father told me to finish my homework before dinner.",
    acceptedAnswers: [
      "My father told us to finish our homework before dinner.",
      "My father asked me to finish my homework before dinner.",
    ],
  },
  {
    no: 6,
    direct: 'The police officer said, “Show me your ID.”',
    hint: "Order · ordered + O + to V · me -> him/her · your -> my",
    answer: "The police officer ordered me to show him my ID.",
    acceptedAnswers: [
      "The police officer ordered me to show her my ID.",
      "The police officer told me to show him my ID.",
      "The police officer told me to show her my ID.",
    ],
  },
  {
    no: 7,
    direct: 'The manager said, “Send me the report today.”',
    hint: "Positive command · me -> him/her · today -> that day",
    answer: "The manager told me to send him the report that day.",
    acceptedAnswers: [
      "The manager told me to send her the report that day.",
      "The manager asked me to send him the report that day.",
      "The manager asked me to send her the report that day.",
      "The manager told us to send him the report that day.",
      "The manager told us to send her the report that day.",
    ],
  },
  {
    no: 8,
    direct: 'The teacher said, “Write your name on the paper.”',
    hint: "Positive command · told + O + to V · your -> our / my",
    answer: "The teacher told us to write our names on the paper.",
    acceptedAnswers: [
      "The teacher told me to write my name on the paper.",
      "The teacher told us to write their names on the paper.",
      "The teacher asked us to write our names on the paper.",
    ],
  },
  {
    no: 9,
    direct: 'My mother said, “Don’t stay up late.”',
    hint: "Negative command · told + O + not to V",
    answer: "My mother told me not to stay up late.",
    acceptedAnswers: [
      "My mother told us not to stay up late.",
      "My mother warned me not to stay up late.",
    ],
  },
  {
    no: 10,
    direct: 'The teacher said, “Don’t talk during the test.”',
    hint: "Negative command · told + O + not to V",
    answer: "The teacher told us not to talk during the test.",
    acceptedAnswers: [
      "The teacher told me not to talk during the test.",
      "The teacher forbade us to talk during the test.",
    ],
  },
  {
    no: 11,
    direct: 'My father said, “Don’t use your phone at the table.”',
    hint: "Negative command · not to V · your -> my",
    answer: "My father told me not to use my phone at the table.",
    acceptedAnswers: [
      "My father told us not to use our phones at the table.",
      "My father asked me not to use my phone at the table.",
    ],
  },
  {
    no: 12,
    direct: 'The doctor said, “Don’t eat too much sugar.”',
    hint: "Negative command · not to V",
    answer: "The doctor told me not to eat too much sugar.",
    acceptedAnswers: [
      "The doctor told us not to eat too much sugar.",
      "The doctor advised me not to eat too much sugar.",
    ],
  },
  {
    no: 13,
    direct: 'The librarian said, “Don’t make noise here.”',
    hint: "Negative command · not to V · here -> there",
    answer: "The librarian told us not to make noise there.",
    acceptedAnswers: [
      "The librarian told me not to make noise there.",
      "The librarian asked us not to make noise there.",
    ],
  },
  {
    no: 14,
    direct: 'The police officer said, “Don’t park your car here.”',
    hint: "Negative order · ordered + O + not to V · your -> my · here -> there",
    answer: "The police officer ordered me not to park my car there.",
    acceptedAnswers: [
      "The police officer told me not to park my car there.",
      "The police officer ordered us not to park our cars there.",
    ],
  },
  {
    no: 15,
    direct: 'The teacher said, “Don’t forget to bring your homework tomorrow.”',
    hint: "Negative command · not to V · tomorrow -> the next day / the following day",
    answer:
      "The teacher told us not to forget to bring our homework the next day.",
    acceptedAnswers: [
      "The teacher told us not to forget to bring our homework the following day.",
      "The teacher told me not to forget to bring my homework the next day.",
      "The teacher told me not to forget to bring my homework the following day.",
      "The teacher reminded us to bring our homework the next day.",
    ],
    note: "Negative commands use 'not to + V' (avoid 'to not + V' in formal writing).",
  },
];

function norm(s: string) {
  return s
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\bhe\/she\b/g, "he")
    .replace(/\bhim\/her\b/g, "him")
    .replace(/\bthe following day\b/g, "the next day")
    .replace(/[.,!?"]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function isCorrect(userInput: string, item: Item) {
  const u = norm(userInput);
  if (!u) return false;
  const candidates = [item.answer, ...(item.acceptedAnswers ?? [])];
  return candidates.some((ans) => u === norm(ans));
}

export default function CommandOrderPage() {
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
              href="/grammar/reported-speech#command-order"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#98302d] hover:underline"
            >
              ← Reported Speech
            </Link>
            <h1 className={`${lora.className} mt-2 text-3xl sm:text-4xl font-medium`}>
              Commands &amp; Orders <span className="italic text-[#98302d]">Practice</span>
            </h1>
            <p className="mt-1 text-xs font-semibold text-[#525252]">
              Formula: S + told/ordered/asked + O + (not) to + V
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
                <p className="text-sm font-medium">{it.direct}</p>
                <input
                  type="text"
                  value={inputs[it.no] ?? ""}
                  onChange={(e) => {
                    setInputs((p) => ({ ...p, [it.no]: e.target.value }));
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Write reported command or order..."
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
                    <p className="font-semibold text-[#141414]">
                      Answer: {it.answer}
                    </p>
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