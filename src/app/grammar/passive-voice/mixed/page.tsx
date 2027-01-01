"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { lora, plusJakartaSans } from "@/lib/fonts";

type Item = {
  no: number;
  active: string;
  answer: string;
  acceptedAnswers?: string[];
  /** Present when the question requires two separate answers */
  label1?: string;
  label2?: string;
  answer2?: string;
  acceptedAnswers2?: string[];
};

const ITEMS: Item[] = [
  {
    no: 1,
    active: "People have spoken English in this country for many years.",
    answer: "English has been spoken in this country for many years.",
  },
  {
    no: 2,
    active: "Did the police arrest the suspect yesterday?",
    answer: "Was the suspect arrested by the police yesterday?",
  },
  {
    no: 3,
    active: "The teacher will have finished the exams by Friday.",
    answer: "The exams will have been finished by the teacher by Friday.",
  },
  {
    no: 4,
    active: "People say that he is the best doctor in the city.",
    label1: "Type 1 (It is said that...)",
    label2: "Type 2 (He is said to...)",
    answer: "It is said that he is the best doctor in the city.",
    answer2: "He is said to be the best doctor in the city.",
  },
  {
    no: 5,
    active: "My mother buys me new clothes every year.",
    label1: "Passive 1 (I ...)",
    label2: "Passive 2 (New clothes ...)",
    answer: "I am bought new clothes by my mother every year.",
    answer2: "New clothes are bought for me by my mother every year.",
  },
  {
    no: 6,
    active: "They are building a new shopping center downtown.",
    answer: "A new shopping center is being built downtown.",
    acceptedAnswers: ["A new shopping center is being built by them downtown."],
  },
  {
    no: 7,
    active: "Who broke the classroom window?",
    label1: "Informal (Who ... by?)",
    label2: "Formal (By whom ...?)",
    answer: "Who was the classroom window broken by?",
    answer2: "By whom was the classroom window broken?",
  },
  {
    no: 8,
    active: "The company had sent the documents before the meeting started.",
    answer: "The documents had been sent before the meeting started.",
    acceptedAnswers: [
      "The documents had been sent by the company before the meeting started.",
    ],
  },
  {
    no: 9,
    active: "People will believe that the scientist has discovered a new treatment.",
    label1: "Type 1 (It will be believed that...)",
    label2: "Type 2 (The scientist will be believed to...)",
    answer: "It will be believed that the scientist has discovered a new treatment.",
    answer2: "The scientist will be believed to have discovered a new treatment.",
  },
  {
    no: 10,
    active: "You must wear a seat belt in this car.",
    answer: "A seat belt must be worn in this car.",
    acceptedAnswers: ["A seat belt must be worn by you in this car."],
  },
  {
    no: 11,
    active: "They painted the house last summer.",
    answer: "The house was painted last summer.",
    acceptedAnswers: ["The house was painted by them last summer."],
  },
  {
    no: 12,
    active: "Is the chef preparing your meal now?",
    answer: "Is your meal being prepared by the chef now?",
  },
  {
    no: 13,
    active: "People have reported that several passengers were injured in the accident.",
    label1: "Type 1 (It has been reported that...)",
    label2: "Type 2 (Several passengers have been reported to...)",
    answer: "It has been reported that several passengers were injured in the accident.",
    answer2: "Several passengers have been reported to have been injured in the accident.",
  },
  {
    no: 14,
    active: "The manager was giving John a new assignment.",
    label1: "Passive 1 (John ...)",
    label2: "Passive 2 (A new assignment ...)",
    answer: "John was being given a new assignment by the manager.",
    answer2: "A new assignment was being given to John by the manager.",
  },
  {
    no: 15,
    active: "Are they going to build a new bridge here?",
    answer: "Is a new bridge going to be built here?",
  },
  {
    no: 16,
    active: "Who did Sarah invite to the party?",
    answer: "Who was invited to the party by Sarah?",
    acceptedAnswers: ["Who was invited by Sarah to the party?"],
  },
  {
    no: 17,
    active: "The students have completed the project.",
    answer: "The project has been completed by the students.",
  },
  {
    no: 18,
    active: "They will announce the results tomorrow.",
    answer: "The results will be announced tomorrow.",
    acceptedAnswers: ["The results will be announced by them tomorrow."],
  },
  {
    no: 19,
    active: "People thought that the building was unsafe.",
    label1: "Type 1 (It was thought that...)",
    label2: "Type 2 (The building was thought to...)",
    answer: "It was thought that the building was unsafe.",
    answer2: "The building was thought to be unsafe.",
  },
  {
    no: 20,
    active: "The teacher teaches us English twice a week.",
    label1: "Passive 1 (We ...)",
    label2: "Passive 2 (English ...)",
    answer: "We are taught English by the teacher twice a week.",
    answer2: "English is taught to us by the teacher twice a week.",
  },
  {
    no: 21,
    active: "Had they cleaned the room before the guests arrived?",
    answer: "Had the room been cleaned before the guests arrived?",
  },
  {
    no: 22,
    active: "Someone is using my computer right now.",
    answer: "My computer is being used right now.",
  },
  {
    no: 23,
    active: "The company will have completed the project by December.",
    answer: "The project will have been completed by the company by December.",
    acceptedAnswers: ["The project will have been completed by December."],
  },
  {
    no: 24,
    active: "Can you solve this problem?",
    answer: "Can this problem be solved?",
    acceptedAnswers: ["Can this problem be solved by you?"],
  },
  {
    no: 25,
    active: "People had believed that the painting was extremely valuable.",
    label1: "Type 1 (It had been believed that...)",
    label2: "Type 2 (The painting had been believed to...)",
    answer: "It had been believed that the painting was extremely valuable.",
    answer2: "The painting had been believed to be extremely valuable.",
  },
  {
    no: 26,
    active: "Who sent you this email?",
    label1: "Informal (Who ... by?)",
    label2: "Formal (By whom ...?)",
    answer: "Who were you sent this email by?",
    acceptedAnswers: ["Who was this email sent to you by?"],
    answer2: "By whom were you sent this email?",
    acceptedAnswers2: ["By whom was this email sent to you?"],
  },
  {
    no: 27,
    active: "They were repairing the road when the accident happened.",
    answer: "The road was being repaired when the accident happened.",
  },
  {
    no: 28,
    active: "My father gave me a new bicycle for my birthday.",
    label1: "Passive 1 (I ...)",
    label2: "Passive 2 (A new bicycle ...)",
    answer: "I was given a new bicycle by my father for my birthday.",
    acceptedAnswers: ["I was given a new bicycle for my birthday by my father."],
    answer2: "A new bicycle was given to me by my father for my birthday.",
    acceptedAnswers2: ["A new bicycle was given to me for my birthday by my father."],
  },
  {
    no: 29,
    active: "People have said that she is a very talented musician.",
    label1: "Type 1 (It has been said that...)",
    label2: "Type 2 (She has been said to...)",
    answer: "It has been said that she is a very talented musician.",
    answer2: "She has been said to be a very talented musician.",
  },
  {
    no: 30,
    active: "Where do they manufacture these cars?",
    answer: "Where are these cars manufactured?",
  },
  {
    no: 31,
    active: "They are going to open the new restaurant next month.",
    answer: "The new restaurant is going to be opened next month.",
    acceptedAnswers: [
      "The new restaurant is going to be opened by them next month.",
    ],
  },
  {
    no: 32,
    active: "The police caught the thief last night.",
    answer: "The thief was caught by the police last night.",
  },
  {
    no: 33,
    active: "People will say that the company is losing money.",
    label1: "Type 1 (It will be said that...)",
    label2: "Type 2 (The company will be said to...)",
    answer: "It will be said that the company is losing money.",
    answer2: "The company will be said to be losing money.",
  },
  {
    no: 34,
    active: "Has the company sent the emails?",
    answer: "Have the emails been sent by the company?",
  },
  {
    no: 35,
    active: "The teacher had given the students their test results.",
    label1: "Passive 1 (The students ...)",
    label2: "Passive 2 (The test results ...)",
    answer: "The students had been given their test results by the teacher.",
    answer2: "Their test results had been given to the students by the teacher.",
    acceptedAnswers2: [
      "The test results had been given to the students by the teacher.",
    ],
  },
  {
    no: 36,
    active: "They will have built the new stadium by next year.",
    answer: "The new stadium will have been built by next year.",
    acceptedAnswers: [
      "The new stadium will have been built by them by next year.",
    ],
  },
  {
    no: 37,
    active: "Who did the doctor examine this morning?",
    answer: "Who was examined by the doctor this morning?",
  },
  {
    no: 38,
    active: "People believed that the missing man was still alive.",
    label1: "Type 1 (It was believed that...)",
    label2: "Type 2 (The missing man was believed to...)",
    answer: "It was believed that the missing man was still alive.",
    answer2: "The missing man was believed to be still alive.",
    acceptedAnswers2: ["The missing man was believed to still be alive."],
  },
  {
    no: 39,
    active: "The manager has offered Mary a new position.",
    label1: "Passive 1 (Mary ...)",
    label2: "Passive 2 (A new position ...)",
    answer: "Mary has been offered a new position by the manager.",
    answer2: "A new position has been offered to Mary by the manager.",
  },
  {
    no: 40,
    active: "Will they finish the work before Monday?",
    answer: "Will the work be finished before Monday?",
    acceptedAnswers: ["Will the work be finished by them before Monday?"],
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

function check(val: string, answer: string, accepted?: string[]) {
  const u = norm(val);
  if (!u) return false;
  return [answer, ...(accepted ?? [])].some((cand) => u === norm(cand));
}

function formatTime(totalSeconds: number) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export default function MixedActivePassivePage() {
  const [questionCount, setQuestionCount] = useState(15);
  const [phase, setPhase] = useState<"setup" | "running" | "finished">("setup");
  const [timeLeft, setTimeLeft] = useState(15 * 120);
  const [timedOut, setTimedOut] = useState(false);
  const [inputs, setInputs] = useState<Record<number, { v1: string; v2: string }>>({});

  const activeItems = useMemo(
    () => ITEMS.slice(0, questionCount),
    [questionCount]
  );

  useEffect(() => {
    if (phase !== "running") return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setTimedOut(true);
          setPhase("finished");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [phase]);

  const doneCount = useMemo(
    () =>
      activeItems.filter((it) => {
        const cur = inputs[it.no];
        if (it.answer2) {
          return Boolean(cur?.v1?.trim() && cur?.v2?.trim());
        }
        return Boolean(cur?.v1?.trim());
      }).length,
    [activeItems, inputs]
  );

  const score = useMemo(() => {
    if (phase !== "finished") return 0;
    return activeItems.reduce((acc, it) => {
      const cur = inputs[it.no] ?? { v1: "", v2: "" };
      const ok1 = check(cur.v1, it.answer, it.acceptedAnswers);
      const ok2 = it.answer2
        ? check(cur.v2, it.answer2, it.acceptedAnswers2)
        : true;
      return acc + (ok1 && ok2 ? 1 : 0);
    }, 0);
  }, [phase, activeItems, inputs]);

  const startTest = () => {
    setInputs({});
    setTimedOut(false);
    setTimeLeft(questionCount * 120);
    setPhase("running");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPhase("finished");
  };

  const handleResetToSetup = () => {
    setPhase("setup");
    setTimedOut(false);
    setInputs({});
    setTimeLeft(questionCount * 120);
  };

  return (
    <div
      className={`${plusJakartaSans.className} min-h-screen bg-[#fbf7f0] text-[#141414] antialiased`}
    >
      <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 lg:py-14">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-6">
          <div>
            <Link
              href="/grammar/passive-voice"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#98302d] hover:underline"
            >
              ← Active &amp; Passive Voice
            </Link>
            <h1
              className={`${lora.className} mt-2 text-3xl sm:text-4xl font-medium`}
            >
              Mixed <span className="italic text-[#98302d]">Timed Test</span>
            </h1>
            <p className="mt-1 text-xs font-semibold text-[#525252]">
              2 minutes per question · Minimum 15 questions · Some items require 2 answers
            </p>
          </div>

          {phase !== "setup" && (
            <div className="flex items-center gap-2 text-xs font-semibold">
              <span
                className={`rounded-full px-3.5 py-1.5 font-mono ${
                  phase === "running" && timeLeft <= 60
                    ? "bg-red-600 text-white"
                    : "border border-black/10 bg-white text-[#141414]"
                }`}
              >
                {formatTime(timeLeft)}
              </span>
              <span className="rounded-full border border-black/10 bg-white px-3.5 py-1.5">
                {doneCount}/{activeItems.length}
              </span>
              {phase === "finished" && (
                <span className="rounded-full bg-[#98302d] px-3.5 py-1.5 text-white">
                  Score: {score}/{activeItems.length}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Setup Phase */}
        {phase === "setup" && (
          <div className="mt-8 rounded-2xl border border-black/10 bg-white p-6 sm:p-8 space-y-6">
            <div>
              <h2 className={`${lora.className} text-2xl font-medium`}>
                Ready to start?
              </h2>
              <p className="mt-2 text-sm text-[#525252]">
                Choose how many questions you want to take (from 15 to 40 in
                order). You have <strong>2 minutes per question</strong>. When
                time runs out, unanswered questions are marked wrong without
                revealing the answer key. Only attempted wrong answers show the
                correct answer.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm font-semibold">
                <label htmlFor="question-count">Number of questions</label>
                <span className="text-[#98302d]">
                  {questionCount} questions ({questionCount * 2} minutes)
                </span>
              </div>
              <input
                id="question-count"
                type="range"
                min={15}
                max={40}
                step={1}
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full accent-[#98302d]"
              />
              <div className="flex flex-wrap gap-2 pt-1">
                {[15, 20, 30, 40].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setQuestionCount(preset)}
                    className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                      questionCount === preset
                        ? "bg-[#98302d] text-white"
                        : "border border-black/10 bg-[#fbf7f0] text-[#525252] hover:border-[#98302d]/40"
                    }`}
                  >
                    {preset} ({preset * 2}m)
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={startTest}
              className="rounded-full bg-[#98302d] px-7 py-3 text-sm font-semibold text-white hover:bg-[#7d2624]"
            >
              Start Test ({questionCount} questions · {questionCount * 2}:00)
            </button>
          </div>
        )}

        {/* Running / Finished Phase */}
        {phase !== "setup" && (
          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            {phase === "finished" && timedOut && (
              <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
                <strong>Time&apos;s up!</strong> Your test was submitted
                automatically. Unanswered questions count as incorrect and do
                not show the answer key.
              </div>
            )}

            {activeItems.map((it) => {
              const cur = inputs[it.no] ?? { v1: "", v2: "" };
              const hasTwo = Boolean(it.answer2);
              const attempted = hasTwo
                ? cur.v1.trim().length > 0 || cur.v2.trim().length > 0
                : cur.v1.trim().length > 0;

              const ok1 = phase === "finished" && check(cur.v1, it.answer, it.acceptedAnswers);
              const ok2 = hasTwo
                ? phase === "finished" && check(cur.v2, it.answer2!, it.acceptedAnswers2)
                : true;
              const ok = phase === "finished" && ok1 && ok2;
              const wrongAttempt = phase === "finished" && attempted && !ok;
              const unanswered = phase === "finished" && !attempted;

              const cardBorder =
                phase !== "finished"
                  ? "border-black/10 bg-white"
                  : ok
                  ? "border-emerald-300 bg-emerald-50/40"
                  : wrongAttempt
                  ? "border-red-300 bg-red-50/40"
                  : "border-black/15 bg-black/[0.03]";

              const inputCls = (fieldOk: boolean) =>
                phase !== "finished"
                  ? "border-black/15 bg-[#fbf7f0] focus:border-[#98302d] focus:bg-white"
                  : fieldOk
                  ? "border-emerald-400 bg-white"
                  : wrongAttempt
                  ? "border-red-400 bg-white"
                  : "border-black/15 bg-black/[0.02]";

              return (
                <div
                  key={it.no}
                  className={`rounded-2xl border p-5 space-y-3 transition-colors ${cardBorder}`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#98302d]">#{it.no}</span>
                      {hasTwo && (
                        <span className="rounded-full bg-[#98302d]/10 px-2.5 py-0.5 font-semibold text-[#98302d]">
                          2 answers required
                        </span>
                      )}
                      {phase === "finished" && ok && (
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-semibold text-emerald-800">
                          Correct
                        </span>
                      )}
                      {wrongAttempt && (
                        <span className="rounded-full bg-red-100 px-2.5 py-0.5 font-semibold text-red-800">
                          Incorrect
                        </span>
                      )}
                      {unanswered && (
                        <span className="rounded-full bg-black/10 px-2.5 py-0.5 font-semibold text-[#525252]">
                          Not answered (0 pt)
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-sm font-medium">{it.active}</p>

                  {hasTwo ? (
                    <div className="space-y-2.5">
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-[#525252]">
                          {it.label1 ?? "Answer 1"}
                        </label>
                        <input
                          type="text"
                          disabled={phase === "finished"}
                          value={cur.v1}
                          onChange={(e) =>
                            setInputs((p) => ({
                              ...p,
                              [it.no]: { ...cur, v1: e.target.value },
                            }))
                          }
                          placeholder="Write first passive sentence..."
                          className={`w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none disabled:cursor-not-allowed ${inputCls(
                            ok1
                          )}`}
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-[#525252]">
                          {it.label2 ?? "Answer 2"}
                        </label>
                        <input
                          type="text"
                          disabled={phase === "finished"}
                          value={cur.v2}
                          onChange={(e) =>
                            setInputs((p) => ({
                              ...p,
                              [it.no]: { ...cur, v2: e.target.value },
                            }))
                          }
                          placeholder="Write second passive sentence..."
                          className={`w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none disabled:cursor-not-allowed ${inputCls(
                            ok2
                          )}`}
                        />
                      </div>
                    </div>
                  ) : (
                    <input
                      type="text"
                      disabled={phase === "finished"}
                      value={cur.v1}
                      onChange={(e) =>
                        setInputs((p) => ({
                          ...p,
                          [it.no]: { ...cur, v1: e.target.value },
                        }))
                      }
                      placeholder="Write passive sentence..."
                      className={`w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none disabled:cursor-not-allowed ${inputCls(
                        ok1
                      )}`}
                    />
                  )}

                  {wrongAttempt && (
                    <div className="rounded-xl border border-red-200 bg-red-50/70 p-3.5 text-xs space-y-1">
                      <p className="font-semibold text-[#141414]">
                        {hasTwo ? "1. " : "Answer: "}
                        {it.answer}
                      </p>
                      {hasTwo && (
                        <p className="font-semibold text-[#141414]">
                          2. {it.answer2}
                        </p>
                      )}
                    </div>
                  )}

                  {unanswered && (
                    <p className="text-xs italic text-[#525252]">
                      Marked incorrect (no answer submitted before finishing).
                    </p>
                  )}
                </div>
              );
            })}

            <div className="flex flex-wrap gap-3 pt-2">
              {phase === "running" && (
                <button
                  type="submit"
                  className="rounded-full bg-[#98302d] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#7d2624]"
                >
                  Submit Test ({doneCount}/{activeItems.length})
                </button>
              )}
              <button
                type="button"
                onClick={handleResetToSetup}
                className="rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#525252]"
              >
                {phase === "finished" ? "Configure New Test" : "Cancel & Reset"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}