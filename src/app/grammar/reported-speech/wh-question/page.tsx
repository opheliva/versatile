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
    direct:
      'Mary asked me, “Where do you usually go to study when you have a lot of homework?”',
    hint: "where · S + V order · Present Simple -> Past Simple (both clauses)",
    answer:
      "Mary asked me where I usually went to study when I had a lot of homework.",
  },
  {
    no: 2,
    direct:
      'The teacher asked Tom, “Why are you talking to your classmates while I am explaining the lesson?”',
    hint: "why · Present Continuous -> Past Continuous · he/she was explaining",
    answer:
      "The teacher asked Tom why he was talking to his classmates while he/she was explaining the lesson.",
    acceptedAnswers: [
      "The teacher asked Tom why he was talking to his classmates while he was explaining the lesson.",
      "The teacher asked Tom why he was talking to his classmates while she was explaining the lesson.",
    ],
  },
  {
    no: 3,
    direct: 'Peter asked Sarah, “How long have you been learning Japanese?”',
    hint: "how long · Present Perfect Continuous -> Past Perfect Continuous",
    answer: "Peter asked Sarah how long she had been learning Japanese.",
  },
  {
    no: 4,
    direct:
      'The manager asked the employees, “What have you done to improve the company’s performance over the past six months?”',
    hint: "what · Present Perfect -> Past Perfect · the previous six months",
    answer:
      "The manager asked the employees what they had done to improve the company’s performance over the previous six months.",
    acceptedAnswers: [
      "The manager asked the employees what they had done to improve the company’s performance over the past six months.",
    ],
  },
  {
    no: 5,
    direct:
      'Linda asked her brother, “Why didn’t you tell me that you had lost your wallet yesterday?”',
    hint: "why · Past Simple -> Past Perfect · keep had lost · the day before / the previous day",
    answer:
      "Linda asked her brother why he hadn’t told her that he had lost his wallet the day before.",
    acceptedAnswers: [
      "Linda asked her brother why he had not told her that he had lost his wallet the day before.",
      "Linda asked her brother why he hadn’t told her that he had lost his wallet the previous day.",
      "Linda asked her brother why he had not told her that he had lost his wallet the previous day.",
    ],
  },
  {
    no: 6,
    direct:
      'The police officer asked the driver, “How fast were you driving when the accident occurred?”',
    hint: "how fast · Past Continuous -> Past Perfect Continuous · when-clause",
    answer:
      "The police officer asked the driver how fast he/she had been driving when the accident had occurred.",
    acceptedAnswers: [
      "The police officer asked the driver how fast he had been driving when the accident had occurred.",
      "The police officer asked the driver how fast she had been driving when the accident had occurred.",
      "The police officer asked the driver how fast he had been driving when the accident occurred.",
      "The police officer asked the driver how fast she had been driving when the accident occurred.",
    ],
    note: "The time clause ('when the accident occurred') may stay in Past Simple or backshift to Past Perfect.",
  },
  {
    no: 7,
    direct:
      'My mother asked me, “What had you been doing before I arrived home last night?”',
    hint: "what · Keep Past Perfect Continuous · the night before / the previous night",
    answer:
      "My mother asked me what I had been doing before she arrived home the night before.",
    acceptedAnswers: [
      "My mother asked me what I had been doing before she had arrived home the night before.",
      "My mother asked me what I had been doing before she arrived home the previous night.",
      "My mother asked me what I had been doing before she had arrived home the previous night.",
    ],
    note: "Past Perfect Continuous stays unchanged.",
  },
  {
    no: 8,
    direct:
      'The interviewer asked the candidate, “Why do you think you are suitable for this position?”',
    hint: "why · think -> thought · are -> was · this -> that",
    answer:
      "The interviewer asked the candidate why he/she thought he/she was suitable for that position.",
    acceptedAnswers: [
      "The interviewer asked the candidate why he thought he was suitable for that position.",
      "The interviewer asked the candidate why she thought she was suitable for that position.",
    ],
  },
  {
    no: 9,
    direct:
      'David asked his colleague, “When will the new software be installed on all the computers?”',
    hint: "when · Passive Future: will be installed -> would be installed",
    answer:
      "David asked his colleague when the new software would be installed on all the computers.",
  },
  {
    no: 10,
    direct:
      'The professor asked the students, “How could this experiment have been conducted more accurately?”',
    hint: "how · Keep could have been conducted · this -> that",
    answer:
      "The professor asked the students how that experiment could have been conducted more accurately.",
    note: "Modal perfects ('could have been + V3') do not backshift.",
  },
  {
    no: 11,
    direct:
      'Anna asked her friend, “Who has been using my laptop without my permission?”',
    hint: "who · Subject question · has been using -> had been using · my -> her",
    answer:
      "Anna asked her friend who had been using her laptop without her permission.",
  },
  {
    no: 12,
    direct:
      'The journalist asked the scientist, “What will you have achieved by the time your research project ends next year?”',
    hint: "what · will have achieved -> would have achieved · ends -> ended · the following year / the next year",
    answer:
      "The journalist asked the scientist what he/she would have achieved by the time the research project ended the following year.",
    acceptedAnswers: [
      "The journalist asked the scientist what he would have achieved by the time the research project ended the following year.",
      "The journalist asked the scientist what she would have achieved by the time the research project ended the following year.",
      "The journalist asked the scientist what he would have achieved by the time his research project ended the following year.",
      "The journalist asked the scientist what she would have achieved by the time her research project ended the following year.",
      "The journalist asked the scientist what he would have achieved by the time the research project ended the next year.",
      "The journalist asked the scientist what she would have achieved by the time the research project ended the next year.",
      "The journalist asked the scientist what he would have achieved by the time his research project ended the next year.",
      "The journalist asked the scientist what she would have achieved by the time her research project ended the next year.",
    ],
  },
  {
    no: 13,
    direct:
      'The supervisor asked the intern, “How many reports had you completed before the deadline was extended?”',
    hint: "how many reports · Keep Past Perfect · was extended -> had been extended",
    answer:
      "The supervisor asked the intern how many reports he/she had completed before the deadline had been extended.",
    acceptedAnswers: [
      "The supervisor asked the intern how many reports he had completed before the deadline had been extended.",
      "The supervisor asked the intern how many reports she had completed before the deadline had been extended.",
      "The supervisor asked the intern how many reports he had completed before the deadline was extended.",
      "The supervisor asked the intern how many reports she had completed before the deadline was extended.",
    ],
  },
  {
    no: 14,
    direct:
      'Jack asked his teacher, “What would you do if you were given the opportunity to study abroad?”',
    hint: "what · Type 2 conditional stays unchanged",
    answer:
      "Jack asked his teacher what he/she would do if he/she were given the opportunity to study abroad.",
    acceptedAnswers: [
      "Jack asked his teacher what he would do if he were given the opportunity to study abroad.",
      "Jack asked his teacher what she would do if she were given the opportunity to study abroad.",
      "Jack asked his teacher what he would do if he was given the opportunity to study abroad.",
      "Jack asked his teacher what she would do if she was given the opportunity to study abroad.",
    ],
    note: "Type 2 conditionals stay unchanged in reported speech.",
  },
  {
    no: 15,
    direct:
      'The director asked the research team, “Why has the final report not been submitted yet, even though you were given an extra week?”',
    hint: "why · Passive Present Perfect -> Passive Past Perfect · were given -> had been given",
    answer:
      "The director asked the research team why the final report had not been submitted yet, even though they had been given an extra week.",
    acceptedAnswers: [
      "The director asked the research team why the final report hadn’t been submitted yet, even though they had been given an extra week.",
      "The director asked the research team why the final report had not been submitted yet even though they had been given an extra week.",
      "The director asked the research team why the final report hadn’t been submitted yet even though they had been given an extra week.",
    ],
  },
];

function norm(s: string) {
  return s
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\bhe\/she\b/g, "he")
    .replace(/\bhadn't\b/g, "had not")
    .replace(/\bwasn't\b/g, "was not")
    .replace(/\bdidn't\b/g, "did not")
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

export default function WhQuestionPage() {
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
              href="/grammar/reported-speech#wh-question"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#98302d] hover:underline"
            >
              ← Reported Speech
            </Link>
            <h1 className={`${lora.className} mt-2 text-3xl sm:text-4xl font-medium`}>
              Wh-Questions <span className="italic text-[#98302d]">Practice</span>
            </h1>
            <p className="mt-1 text-xs font-semibold text-[#525252]">
              Formula: S + asked + (O) + wh-word + S + V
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
                  placeholder="Write reported wh-question..."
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