"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Lora, Plus_Jakarta_Sans } from "next/font/google";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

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
    direct: 'Nam said to me, “I will help you with your project tomorrow.”',
    hint: "told me (that) · will -> would · he, me, my, the next day / the following day",
    answer: "Nam told me (that) he would help me with my project the next day.",
    acceptedAnswers: [
      "Nam told me that he would help me with my project the next day.",
      "Nam told me he would help me with my project the next day.",
      "Nam told me that he would help me with my project the following day.",
      "Nam told me he would help me with my project the following day.",
      "Nam said to me that he would help me with my project the next day.",
      "Nam said to me that he would help me with my project the following day.",
    ],
  },
  {
    no: 2,
    direct: 'Peter said to Mary, “I saw you at the library yesterday.”',
    hint: "told Mary (that) · Past Simple -> Past Perfect · the day before / the previous day",
    answer: "Peter told Mary (that) he had seen her at the library the day before.",
    acceptedAnswers: [
      "Peter told Mary that he had seen her at the library the day before.",
      "Peter told Mary he had seen her at the library the day before.",
      "Peter told Mary that he had seen her at the library the previous day.",
      "Peter told Mary he had seen her at the library the previous day.",
      "Peter said to Mary that he had seen her at the library the day before.",
      "Peter said to Mary that he had seen her at the library the previous day.",
    ],
  },
  {
    no: 3,
    direct: 'They said, “We have lived in this city for five years.”',
    hint: "said (that) · Present Perfect -> Past Perfect · this -> that",
    answer: "They said (that) they had lived in that city for five years.",
    acceptedAnswers: [
      "They said that they had lived in that city for five years.",
      "They said they had lived in that city for five years.",
    ],
  },
  {
    no: 4,
    direct: 'My mother said to me, “You must finish your homework today.”',
    hint: "told me (that) · must -> had to · I, my, that day",
    answer: "My mother told me (that) I had to finish my homework that day.",
    acceptedAnswers: [
      "My mother told me that I had to finish my homework that day.",
      "My mother told me I had to finish my homework that day.",
      "My mother told me that I must finish my homework that day.",
      "My mother told me I must finish my homework that day.",
    ],
  },
  {
    no: 5,
    direct: 'David said, “These flowers are beautiful.”',
    hint: "said (that) · are -> were · these -> those",
    answer: "David said (that) those flowers were beautiful.",
    acceptedAnswers: [
      "David said that those flowers were beautiful.",
      "David said those flowers were beautiful.",
    ],
  },
  {
    no: 6,
    direct: 'Jane said to Tom, “I sent you an email two days ago.”',
    hint: "told Tom (that) · Past Simple -> Past Perfect · two days before / earlier",
    answer: "Jane told Tom (that) she had sent him an email two days before.",
    acceptedAnswers: [
      "Jane told Tom that she had sent him an email two days before.",
      "Jane told Tom she had sent him an email two days before.",
      "Jane told Tom that she had sent him an email two days earlier.",
      "Jane told Tom she had sent him an email two days earlier.",
    ],
  },
  {
    no: 7,
    direct: 'The students said, “We will have an exam next Monday.”',
    hint: "said (that) · will -> would · the following Monday / the next Monday",
    answer: "The students said (that) they would have an exam the following Monday.",
    acceptedAnswers: [
      "The students said that they would have an exam the following Monday.",
      "The students said they would have an exam the following Monday.",
      "The students said that they would have an exam the next Monday.",
      "The students said they would have an exam the next Monday.",
    ],
  },
  {
    no: 8,
    direct: '“I have been learning Japanese for three years,” Sarah said.',
    hint: "Sarah said (that) · Present Perfect Continuous -> Past Perfect Continuous",
    answer: "Sarah said (that) she had been learning Japanese for three years.",
    acceptedAnswers: [
      "Sarah said that she had been learning Japanese for three years.",
      "Sarah said she had been learning Japanese for three years.",
    ],
  },
  {
    no: 9,
    direct: '“We were watching a movie at 8 p.m. yesterday,” they said.',
    hint: "They said (that) · Past Continuous -> Past Perfect Continuous · the day before / the previous day",
    answer: "They said (that) they had been watching a movie at 8 p.m. the day before.",
    acceptedAnswers: [
      "They said that they had been watching a movie at 8 p.m. the day before.",
      "They said they had been watching a movie at 8 p.m. the day before.",
      "They said that they had been watching a movie at 8 p.m. the previous day.",
      "They said they had been watching a movie at 8 p.m. the previous day.",
      "They said that they had been watching a movie at 8 pm the day before.",
      "They said that they had been watching a movie at 8 pm the previous day.",
    ],
  },
  {
    no: 10,
    direct: '“I had never eaten sushi before,” he said.',
    hint: "He said (that) · Check Past Perfect backshift rule",
    answer: "He said (that) he had never eaten sushi before.",
    acceptedAnswers: [
      "He said that he had never eaten sushi before.",
      "He said he had never eaten sushi before.",
    ],
    note: "The Past Perfect tense stays unchanged in reported speech.",
  },
  {
    no: 11,
    direct: '“I would travel around the world if I had enough money,” she said.',
    hint: "She said (that) · Type 2 conditional backshift rule",
    answer: "She said (that) she would travel around the world if she had enough money.",
    acceptedAnswers: [
      "She said that she would travel around the world if she had enough money.",
      "She said she would travel around the world if she had enough money.",
    ],
    note: "Type 2 conditionals usually remain unchanged.",
  },
  {
    no: 12,
    direct: '“The Earth revolves around the Sun,” the teacher said.',
    hint: "The teacher said (that) · Universal truth rule",
    answer: "The teacher said (that) the Earth revolves around the Sun.",
    acceptedAnswers: [
      "The teacher said that the Earth revolves around the Sun.",
      "The teacher said the Earth revolves around the Sun.",
      "The teacher said that the Earth revolved around the Sun.",
    ],
    note: "Universal truths can keep the present simple tense.",
  },
  {
    no: 13,
    direct: '“I must finish this report by Friday,” John said.',
    hint: "John said (that) · had to / must · this -> that",
    answer: "John said (that) he had to finish that report by Friday.",
    acceptedAnswers: [
      "John said that he had to finish that report by Friday.",
      "John said he had to finish that report by Friday.",
      "John said that he must finish that report by Friday.",
      "John said he must finish that report by Friday.",
    ],
    note: "Depending on the context, 'must' can also remain unchanged.",
  },
  {
    no: 14,
    direct: '“I am going to buy a new laptop next month,” Peter said.',
    hint: "Peter said (that) · am going to -> was going to · the following month / the next month",
    answer: "Peter said (that) he was going to buy a new laptop the following month.",
    acceptedAnswers: [
      "Peter said that he was going to buy a new laptop the following month.",
      "Peter said he was going to buy a new laptop the following month.",
      "Peter said that he was going to buy a new laptop the next month.",
      "Peter said he was going to buy a new laptop the next month.",
    ],
  },
  {
    no: 15,
    direct: '“I didn’t understand the lesson,” the student said.',
    hint: "The student said (that) · Past Simple -> Past Perfect · he/she",
    answer: "The student said (that) he/she hadn’t understood the lesson.",
    acceptedAnswers: [
      "The student said that he hadn't understood the lesson.",
      "The student said that she hadn't understood the lesson.",
      "The student said that he had not understood the lesson.",
      "The student said that she had not understood the lesson.",
      "The student said he hadn't understood the lesson.",
      "The student said she hadn't understood the lesson.",
      "The student said he had not understood the lesson.",
      "The student said she had not understood the lesson.",
    ],
  },
];

function norm(s: string) {
  return s
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\(that\)/g, "")
    .replace(/\bthat\b/g, "")
    .replace(/\bhadn't\b/g, "had not")
    .replace(/\bdidn't\b/g, "did not")
    .replace(/\bwasn't\b/g, "was not")
    .replace(/\bweren't\b/g, "were not")
    .replace(/\b8 p\.m\.\b/g, "8 pm")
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

export default function StatementPage() {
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
              href="/grammar/reported-speech#statements"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#98302d] hover:underline"
            >
              ← Reported Speech
            </Link>
            <h1 className={`${lora.className} mt-2 text-3xl sm:text-4xl font-medium`}>
              Statements <span className="italic text-[#98302d]">Practice</span>
            </h1>
            <p className="mt-1 text-xs font-semibold text-[#525252]">
              Formula: S + said (that) + S + V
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
                  placeholder="Write reported speech..."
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