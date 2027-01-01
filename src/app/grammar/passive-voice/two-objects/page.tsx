"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { lora, plusJakartaSans } from "@/lib/fonts";

type Item = {
  id: string;
  no: number;
  active: string;
  hint: string;
  starter1: string;
  starter2: string;
  answer1: string;
  answer2: string;
  accepted1?: string[];
  accepted2?: string[];
};

const ITEMS: Item[] = [
  {
    id: "to-1",
    no: 1,
    active: "The teacher gives the students homework.",
    hint: "Present Simple · give → to",
    starter1: "The students ...",
    starter2: "Homework ...",
    answer1: "The students are given homework by the teacher.",
    answer2: "Homework is given to the students by the teacher.",
  },
  {
    id: "to-2",
    no: 2,
    active: "My mother buys me new clothes.",
    hint: "Present Simple · buy → for (exception)",
    starter1: "I ...",
    starter2: "New clothes ...",
    answer1: "I am bought new clothes by my mother.",
    answer2: "New clothes are bought for me by my mother.",
  },
  {
    id: "to-3",
    no: 3,
    active: "Tom sent Mary an email.",
    hint: "Past Simple · send → to",
    starter1: "Mary ...",
    starter2: "An email ...",
    answer1: "Mary was sent an email by Tom.",
    answer2: "An email was sent to Mary by Tom.",
  },
  {
    id: "to-4",
    no: 4,
    active: "The teacher taught us English.",
    hint: "Past Simple · teach → to",
    starter1: "We ...",
    starter2: "English ...",
    answer1: "We were taught English by the teacher.",
    answer2: "English was taught to us by the teacher.",
  },
  {
    id: "to-5",
    no: 5,
    active: "She is showing me the new house.",
    hint: "Present Continuous · show → to",
    starter1: "I ...",
    starter2: "The new house ...",
    answer1: "I am being shown the new house by her.",
    answer2: "The new house is being shown to me by her.",
  },
  {
    id: "to-6",
    no: 6,
    active: "They are giving the children some food.",
    hint: "Present Continuous · give → to",
    starter1: "The children ...",
    starter2: "Some food ...",
    answer1: "The children are being given some food by them.",
    answer2: "Some food is being given to the children by them.",
    accepted1: ["The children are being given some food."],
    accepted2: ["Some food is being given to the children."],
  },
  {
    id: "to-7",
    no: 7,
    active: "The manager was offering John a new job.",
    hint: "Past Continuous · offer → to",
    starter1: "John ...",
    starter2: "A new job ...",
    answer1: "John was being offered a new job by the manager.",
    answer2: "A new job was being offered to John by the manager.",
  },
  {
    id: "to-8",
    no: 8,
    active: "She was telling the children a story.",
    hint: "Past Continuous · tell → to",
    starter1: "The children ...",
    starter2: "A story ...",
    answer1: "The children were being told a story by her.",
    answer2: "A story was being told to the children by her.",
  },
  {
    id: "to-9",
    no: 9,
    active: "My dad has bought me a new laptop.",
    hint: "Present Perfect · buy → for (exception)",
    starter1: "I ...",
    starter2: "A new laptop ...",
    answer1: "I have been bought a new laptop by my dad.",
    answer2: "A new laptop has been bought for me by my dad.",
  },
  {
    id: "to-10",
    no: 10,
    active: "The company has sent all employees an email.",
    hint: "Present Perfect · send → to",
    starter1: "All employees ...",
    starter2: "An email ...",
    answer1: "All employees have been sent an email by the company.",
    answer2: "An email has been sent to all employees by the company.",
  },
  {
    id: "to-11",
    no: 11,
    active: "The teacher had given the students the test results.",
    hint: "Past Perfect · give → to",
    starter1: "The students ...",
    starter2: "The test results ...",
    answer1: "The students had been given the test results by the teacher.",
    answer2: "The test results had been given to the students by the teacher.",
  },
  {
    id: "to-12",
    no: 12,
    active: "They will send you the documents tomorrow.",
    hint: "Future Simple · send → to · omit 'by them'",
    starter1: "You ...",
    starter2: "The documents ...",
    answer1: "You will be sent the documents tomorrow.",
    answer2: "The documents will be sent to you tomorrow.",
    accepted1: ["You will be sent the documents by them tomorrow."],
    accepted2: ["The documents will be sent to you by them tomorrow."],
  },
  {
    id: "to-13",
    no: 13,
    active: "My parents are going to buy me a new bicycle.",
    hint: "Near Future · buy → for (exception)",
    starter1: "I ...",
    starter2: "A new bicycle ...",
    answer1: "I am going to be bought a new bicycle by my parents.",
    answer2: "A new bicycle is going to be bought for me by my parents.",
  },
  {
    id: "to-14",
    no: 14,
    active: "She can teach us English.",
    hint: "Modal Verb · teach → to",
    starter1: "We ...",
    starter2: "English ...",
    answer1: "We can be taught English by her.",
    answer2: "English can be taught to us by her.",
  },
  {
    id: "to-15",
    no: 15,
    active: "The company should give employees more benefits.",
    hint: "Modal Verb · give → to",
    starter1: "Employees ...",
    starter2: "More benefits ...",
    answer1: "Employees should be given more benefits by the company.",
    answer2: "More benefits should be given to employees by the company.",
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

export default function TwoObjectsPracticePage() {
  const [inputs, setInputs] = useState<Record<string, { v1: string; v2: string }>>({});
  const [hints, setHints] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const totalFields = ITEMS.length * 2;
  const doneFields = useMemo(
    () =>
      ITEMS.reduce((acc, it) => {
        const cur = inputs[it.id];
        return (
          acc +
          (cur?.v1?.trim() ? 1 : 0) +
          (cur?.v2?.trim() ? 1 : 0)
        );
      }, 0),
    [inputs]
  );
  const allDone = doneFields === totalFields;

  const score = useMemo(() => {
    if (!submitted) return 0;
    return ITEMS.reduce((acc, it) => {
      const cur = inputs[it.id];
      const ok1 = check(cur?.v1 ?? "", it.answer1, it.accepted1) ? 1 : 0;
      const ok2 = check(cur?.v2 ?? "", it.answer2, it.accepted2) ? 1 : 0;
      return acc + ok1 + ok2;
    }, 0);
  }, [submitted, inputs]);

  const handleReset = () => {
    setInputs({});
    setHints({});
    setSubmitted(false);
  };

  return (
    <div
      className={`${plusJakartaSans.className} min-h-screen bg-[#fbf7f0] text-[#141414] antialiased`}
    >
      <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 lg:py-14">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-6">
          <div>
            <Link
              href="/grammar/passive-voice#two-objects"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#98302d] hover:underline"
            >
              ← Active &amp; Passive Voice
            </Link>
            <h1 className={`${lora.className} mt-2 text-3xl sm:text-4xl font-medium`}>
              Sentences with Two Objects{" "}
              <span className="italic text-[#98302d]">Practice</span>
            </h1>
            <p className="mt-1 text-xs font-semibold text-[#525252]">
              Most verbs use <strong>to</strong> · Exceptions: <strong>buy → for</strong>,{" "}
              <strong>ask → of</strong>
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className="rounded-full border border-black/10 bg-white px-3.5 py-1.5">
              {doneFields}/{totalFields}
            </span>
            {submitted && (
              <span className="rounded-full bg-[#98302d] px-3.5 py-1.5 text-white">
                Score: {score}/{totalFields}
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
            const cur = inputs[it.id] ?? { v1: "", v2: "" };
            const ok1 = submitted && check(cur.v1, it.answer1, it.accepted1);
            const ok2 = submitted && check(cur.v2, it.answer2, it.accepted2);
            const bothOk = submitted && ok1 && ok2;

            const cardBorder = submitted
              ? bothOk
                ? "border-emerald-300 bg-emerald-50/40"
                : "border-red-300 bg-red-50/40"
              : "border-black/10 bg-white";

            const inputCls = (ok: boolean) =>
              submitted
                ? ok
                  ? "border-emerald-400 bg-white focus:border-emerald-600"
                  : "border-red-400 bg-white focus:border-red-600"
                : "border-black/15 bg-[#fbf7f0] focus:border-[#98302d] focus:bg-white";

            return (
              <div
                key={it.id}
                className={`rounded-2xl border p-5 space-y-3 transition-colors ${cardBorder}`}
              >
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#98302d]">#{it.no}</span>
                    {submitted && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-semibold ${
                          bothOk
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {bothOk ? "Both correct" : "Check answers"}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setHints((p) => ({ ...p, [it.id]: !p[it.id] }))
                    }
                    className="font-semibold text-[#525252] hover:text-[#98302d]"
                  >
                    {hints[it.id] ? "Hide hint" : "Show key"}
                  </button>
                </div>

                <p className="text-sm font-medium">{it.active}</p>

                <div className="space-y-2.5">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#525252]">
                      Passive 1 ({it.starter1})
                    </label>
                    <input
                      type="text"
                      value={cur.v1}
                      onChange={(e) => {
                        setInputs((p) => ({
                          ...p,
                          [it.id]: { ...cur, v1: e.target.value },
                        }));
                        if (submitted) setSubmitted(false);
                      }}
                      placeholder={it.starter1}
                      className={`w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none ${inputCls(
                        ok1
                      )}`}
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#525252]">
                      Passive 2 ({it.starter2})
                    </label>
                    <input
                      type="text"
                      value={cur.v2}
                      onChange={(e) => {
                        setInputs((p) => ({
                          ...p,
                          [it.id]: { ...cur, v2: e.target.value },
                        }));
                        if (submitted) setSubmitted(false);
                      }}
                      placeholder={it.starter2}
                      className={`w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none ${inputCls(
                        ok2
                      )}`}
                    />
                  </div>
                </div>

                {hints[it.id] && (
                  <p className="rounded-xl bg-[#fbf7f0] px-3.5 py-2 text-xs text-[#525252]">
                    <span className="font-semibold text-[#98302d]">Hint:</span>{" "}
                    {it.hint}
                  </p>
                )}

                {submitted && (
                  <div
                    className={`rounded-xl border p-3.5 text-xs space-y-1 ${
                      bothOk
                        ? "border-emerald-200 bg-emerald-50/70"
                        : "border-red-200 bg-red-50/70"
                    }`}
                  >
                    <p className="font-semibold text-[#141414]">
                      1. {it.answer1}
                    </p>
                    <p className="font-semibold text-[#141414]">
                      2. {it.answer2}
                    </p>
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
              Submit ({doneFields}/{totalFields})
            </button>
            <button
              type="button"
              onClick={handleReset}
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