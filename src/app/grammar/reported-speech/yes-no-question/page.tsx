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
    direct: 'Mary asked me, “Do you usually go to the library after school?”',
    hint: "if / whether · S + V order · Present Simple -> Past Simple",
    answer: "Mary asked me if/whether I usually went to the library after school.",
    acceptedAnswers: [
      "Mary asked me if I usually went to the library after school.",
      "Mary asked me whether I usually went to the library after school.",
    ],
  },
  {
    no: 2,
    direct: 'Tom asked Jane, “Are you preparing for your final examination now?”',
    hint: "if / whether · Present Continuous -> Past Continuous · then",
    answer: "Tom asked Jane if/whether she was preparing for her final examination then.",
    acceptedAnswers: [
      "Tom asked Jane if she was preparing for her final examination then.",
      "Tom asked Jane whether she was preparing for her final examination then.",
    ],
  },
  {
    no: 3,
    direct: 'The teacher asked the students, “Have you completed all the assignments I gave you last week?”',
    hint: "if / whether · Backshift both clauses · the previous week / the week before",
    answer:
      "The teacher asked the students if/whether they had completed all the assignments he/she had given them the previous week.",
    acceptedAnswers: [
      "The teacher asked the students if they had completed all the assignments he had given them the previous week.",
      "The teacher asked the students if they had completed all the assignments she had given them the previous week.",
      "The teacher asked the students whether they had completed all the assignments he had given them the previous week.",
      "The teacher asked the students whether they had completed all the assignments she had given them the previous week.",
      "The teacher asked the students if they had completed all the assignments he had given them the week before.",
      "The teacher asked the students if they had completed all the assignments she had given them the week before.",
      "The teacher asked the students whether they had completed all the assignments he had given them the week before.",
      "The teacher asked the students whether they had completed all the assignments she had given them the week before.",
    ],
  },
  {
    no: 4,
    direct: 'Peter asked me, “Have you been waiting for me for more than an hour?”',
    hint: "if / whether · Present Perfect Continuous -> Past Perfect Continuous",
    answer: "Peter asked me if/whether I had been waiting for him for more than an hour.",
    acceptedAnswers: [
      "Peter asked me if I had been waiting for him for more than an hour.",
      "Peter asked me whether I had been waiting for him for more than an hour.",
    ],
  },
  {
    no: 5,
    direct: 'Linda asked her brother, “Did you remember to lock the front door before you left this morning?”',
    hint: "if / whether · Past Simple -> Past Perfect · that morning",
    answer:
      "Linda asked her brother if/whether he had remembered to lock the front door before he had left that morning.",
    acceptedAnswers: [
      "Linda asked her brother if he had remembered to lock the front door before he had left that morning.",
      "Linda asked her brother whether he had remembered to lock the front door before he had left that morning.",
      "Linda asked her brother if he had remembered to lock the front door before he left that morning.",
      "Linda asked her brother whether he had remembered to lock the front door before he left that morning.",
    ],
  },
  {
    no: 6,
    direct: 'David asked Sarah, “Were you sleeping when I called you last night?”',
    hint: "if / whether · Past Perfect Continuous · the night before / the previous night",
    answer:
      "David asked Sarah if/whether she had been sleeping when he called her the night before.",
    acceptedAnswers: [
      "David asked Sarah if she had been sleeping when he called her the night before.",
      "David asked Sarah whether she had been sleeping when he called her the night before.",
      "David asked Sarah if she had been sleeping when he called her the previous night.",
      "David asked Sarah whether she had been sleeping when he called her the previous night.",
      "David asked Sarah if she had been sleeping when he had called her the night before.",
      "David asked Sarah whether she had been sleeping when he had called her the night before.",
    ],
    note: "The time clause ('when he called her') commonly stays in Past Simple or backshifts to Past Perfect.",
  },
  {
    no: 7,
    direct: 'My mother asked me, “Had you finished your homework before your friends arrived?”',
    hint: "if / whether · Keep Past Perfect · check before-clause",
    answer:
      "My mother asked me if/whether I had finished my homework before my friends had arrived.",
    acceptedAnswers: [
      "My mother asked me if I had finished my homework before my friends had arrived.",
      "My mother asked me whether I had finished my homework before my friends had arrived.",
      "My mother asked me if I had finished my homework before my friends arrived.",
      "My mother asked me whether I had finished my homework before my friends arrived.",
    ],
    note: "Past Perfect in the main clause stays unchanged.",
  },
  {
    no: 8,
    direct: 'The manager asked the employees, “Will you be attending the training session at this time tomorrow?”',
    hint: "if / whether · will -> would · that time the following day / the next day",
    answer:
      "The manager asked the employees if/whether they would be attending the training session at that time the following day.",
    acceptedAnswers: [
      "The manager asked the employees if they would be attending the training session at that time the following day.",
      "The manager asked the employees whether they would be attending the training session at that time the following day.",
      "The manager asked the employees if they would be attending the training session at that time the next day.",
      "The manager asked the employees whether they would be attending the training session at that time the next day.",
    ],
  },
  {
    no: 9,
    direct: 'Jack asked his colleague, “Can you explain why the computer isn’t working properly?”',
    hint: "if / whether · can -> could · isn’t -> wasn’t",
    answer:
      "Jack asked his colleague if/whether he/she could explain why the computer wasn’t working properly.",
    acceptedAnswers: [
      "Jack asked his colleague if he could explain why the computer wasn't working properly.",
      "Jack asked his colleague if she could explain why the computer wasn't working properly.",
      "Jack asked his colleague whether he could explain why the computer wasn't working properly.",
      "Jack asked his colleague whether she could explain why the computer wasn't working properly.",
    ],
  },
  {
    no: 10,
    direct: 'The interviewer asked the candidate, “Have you ever been offered a position at an international company?”',
    hint: "if / whether · Passive Present Perfect -> Passive Past Perfect",
    answer:
      "The interviewer asked the candidate if/whether he/she had ever been offered a position at an international company.",
    acceptedAnswers: [
      "The interviewer asked the candidate if he had ever been offered a position at an international company.",
      "The interviewer asked the candidate if she had ever been offered a position at an international company.",
      "The interviewer asked the candidate whether he had ever been offered a position at an international company.",
      "The interviewer asked the candidate whether she had ever been offered a position at an international company.",
    ],
  },
  {
    no: 11,
    direct: 'The police officer asked the driver, “Were you driving faster than the speed limit when the accident happened?”',
    hint: "if / whether · Past Continuous -> Past Perfect Continuous · subordinate clause",
    answer:
      "The police officer asked the driver if/whether he/she had been driving faster than the speed limit when the accident had happened.",
    acceptedAnswers: [
      "The police officer asked the driver if he had been driving faster than the speed limit when the accident had happened.",
      "The police officer asked the driver if she had been driving faster than the speed limit when the accident had happened.",
      "The police officer asked the driver whether he had been driving faster than the speed limit when the accident had happened.",
      "The police officer asked the driver whether she had been driving faster than the speed limit when the accident had happened.",
      "The police officer asked the driver if he had been driving faster than the speed limit when the accident happened.",
      "The police officer asked the driver if she had been driving faster than the speed limit when the accident happened.",
      "The police officer asked the driver whether he had been driving faster than the speed limit when the accident happened.",
      "The police officer asked the driver whether she had been driving faster than the speed limit when the accident happened.",
    ],
  },
  {
    no: 12,
    direct: 'Anna asked her friend, “Would you have accepted the job offer if the company had provided better working conditions?”',
    hint: "if / whether · Type 3 conditional stays unchanged",
    answer:
      "Anna asked her friend if/whether he/she would have accepted the job offer if the company had provided better working conditions.",
    acceptedAnswers: [
      "Anna asked her friend if he would have accepted the job offer if the company had provided better working conditions.",
      "Anna asked her friend if she would have accepted the job offer if the company had provided better working conditions.",
      "Anna asked her friend whether he would have accepted the job offer if the company had provided better working conditions.",
      "Anna asked her friend whether she would have accepted the job offer if the company had provided better working conditions.",
    ],
    note: "Type 3 conditionals do not backshift in reported speech.",
  },
  {
    no: 13,
    direct: 'The professor asked the students, “Will the research results have been published by the end of this year?”',
    hint: "if / whether · would have been + V3 · that year",
    answer:
      "The professor asked the students if/whether the research results would have been published by the end of that year.",
    acceptedAnswers: [
      "The professor asked the students if the research results would have been published by the end of that year.",
      "The professor asked the students whether the research results would have been published by the end of that year.",
    ],
  },
  {
    no: 14,
    direct: 'My father asked me, “Had you been studying for long before I came home yesterday?”',
    hint: "if / whether · Keep Past Perfect Continuous · the previous day / the day before",
    answer:
      "My father asked me if/whether I had been studying for long before he came home the previous day.",
    acceptedAnswers: [
      "My father asked me if I had been studying for long before he came home the previous day.",
      "My father asked me whether I had been studying for long before he came home the previous day.",
      "My father asked me if I had been studying for long before he came home the day before.",
      "My father asked me whether I had been studying for long before he came home the day before.",
      "My father asked me if I had been studying for long before he had come home the previous day.",
      "My father asked me whether I had been studying for long before he had come home the previous day.",
    ],
  },
  {
    no: 15,
    direct: 'The supervisor asked the intern, “Could the project have been completed on time if the team had received sufficient funding?”',
    hint: "if / whether · Modal perfect in conditional stays unchanged",
    answer:
      "The supervisor asked the intern if/whether the project could have been completed on time if the team had received sufficient funding.",
    acceptedAnswers: [
      "The supervisor asked the intern if the project could have been completed on time if the team had received sufficient funding.",
      "The supervisor asked the intern whether the project could have been completed on time if the team had received sufficient funding.",
    ],
    note: "Modal perfects inside counterfactual conditionals stay unchanged.",
  },
];

function norm(s: string) {
  return s
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\bif\/whether\b/g, "if")
    .replace(/\bwhether\b/g, "if")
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

export default function YesNoQuestionPage() {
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
              href="/grammar/reported-speech#yes-no"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#98302d] hover:underline"
            >
              ← Reported Speech
            </Link>
            <h1 className={`${lora.className} mt-2 text-3xl sm:text-4xl font-medium`}>
              Yes/No Questions <span className="italic text-[#98302d]">Practice</span>
            </h1>
            <p className="mt-1 text-xs font-semibold text-[#525252]">
              Formula: S + asked + (O) + if/whether + S + V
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
                  placeholder="Write reported yes/no question..."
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