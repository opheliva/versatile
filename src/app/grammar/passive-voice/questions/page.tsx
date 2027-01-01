"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { lora, plusJakartaSans } from "@/lib/fonts";

type TabKey = "all" | "yes-no" | "wh" | "who-subject" | "who-object";

type Item = {
  id: string;
  subType: Exclude<TabKey, "all">;
  no: number;
  active: string;
  hint: string;
  answer: string;
  acceptedAnswers?: string[];
  note?: string;
};

const TABS: { key: TabKey; label: string; formula: string }[] = [
  {
    key: "all",
    label: "All",
    formula: "Auxiliary / To be / WH-word + S + (be/been/being) + V3/ed (+ by O)?",
  },
  {
    key: "yes-no",
    label: "Yes/No Question",
    formula: "To be / Aux + S + (be/been/being) + V3/ed (+ by O)?",
  },
  {
    key: "wh",
    label: "WH-Question",
    formula: "WH-word + to be / aux + S + (be/been/being) + V3/ed (+ by O)?",
  },
  {
    key: "who-subject",
    label: "Who = Subject",
    formula: "Who + to be + S + V3/ed + by?  ·  By whom + to be + S + V3/ed?",
  },
  {
    key: "who-object",
    label: "Who = Object",
    formula: "Who + to be / aux + (be/been/being) + V3/ed (+ by O)?",
  },
];

const ITEMS: Item[] = [
  // 1. Yes/No Question (15)
  {
    id: "yn-1",
    subType: "yes-no",
    no: 1,
    active: "Do people speak English in this country?",
    hint: "Present Simple: Is/Are + S + V3/ed? · omit 'by people'",
    answer: "Is English spoken in this country?",
  },
  {
    id: "yn-2",
    subType: "yes-no",
    no: 2,
    active: "Does the company produce these cars in Japan?",
    hint: "Present Simple · plural subject (these cars) -> Are",
    answer: "Are these cars produced in Japan?",
    acceptedAnswers: ["Are these cars produced by the company in Japan?"],
  },
  {
    id: "yn-3",
    subType: "yes-no",
    no: 3,
    active: "Did Tom break the window?",
    hint: "Past Simple: Was/Were + S + V3/ed?",
    answer: "Was the window broken by Tom?",
  },
  {
    id: "yn-4",
    subType: "yes-no",
    no: 4,
    active: "Did the police catch the thief?",
    hint: "Past Simple · catch -> caught",
    answer: "Was the thief caught by the police?",
  },
  {
    id: "yn-5",
    subType: "yes-no",
    no: 5,
    active: "Are they building a new hospital here?",
    hint: "Present Continuous: Is/Are + S + being + V3/ed?",
    answer: "Is a new hospital being built here?",
  },
  {
    id: "yn-6",
    subType: "yes-no",
    no: 6,
    active: "Is the chef preparing your meal now?",
    hint: "Present Continuous: Is + S + being + prepared?",
    answer: "Is your meal being prepared by the chef now?",
  },
  {
    id: "yn-7",
    subType: "yes-no",
    no: 7,
    active: "Were they repairing the road at 8 p.m.?",
    hint: "Past Continuous: Was/Were + S + being + V3/ed?",
    answer: "Was the road being repaired at 8 p.m.?",
  },
  {
    id: "yn-8",
    subType: "yes-no",
    no: 8,
    active: "Was the teacher explaining the lesson when you arrived?",
    hint: "Past Continuous: Was + S + being + explained?",
    answer: "Was the lesson being explained by the teacher when you arrived?",
  },
  {
    id: "yn-9",
    subType: "yes-no",
    no: 9,
    active: "Have they finished the project?",
    hint: "Present Perfect: Has/Have + S + been + V3/ed?",
    answer: "Has the project been finished?",
    acceptedAnswers: ["Has the project been finished by them?"],
  },
  {
    id: "yn-10",
    subType: "yes-no",
    no: 10,
    active: "Has the company sent the emails?",
    hint: "Present Perfect · plural subject (the emails) -> Have",
    answer: "Have the emails been sent by the company?",
  },
  {
    id: "yn-11",
    subType: "yes-no",
    no: 11,
    active: "Had they cleaned the room before the guests arrived?",
    hint: "Past Perfect: Had + S + been + V3/ed?",
    answer: "Had the room been cleaned before the guests arrived?",
  },
  {
    id: "yn-12",
    subType: "yes-no",
    no: 12,
    active: "Will they announce the results tomorrow?",
    hint: "Future Simple: Will + S + be + V3/ed?",
    answer: "Will the results be announced tomorrow?",
  },
  {
    id: "yn-13",
    subType: "yes-no",
    no: 13,
    active: "Are they going to build a new school here?",
    hint: "Near Future: Is/Are + S + going to be + V3/ed?",
    answer: "Is a new school going to be built here?",
  },
  {
    id: "yn-14",
    subType: "yes-no",
    no: 14,
    active: "Can you solve this problem?",
    hint: "Modal Verb: Can + S + be + V3/ed?",
    answer: "Can this problem be solved?",
    acceptedAnswers: ["Can this problem be solved by you?"],
  },
  {
    id: "yn-15",
    subType: "yes-no",
    no: 15,
    active: "Must students wear uniforms at this school?",
    hint: "Modal Verb: Must + S + be + V3/ed?",
    answer: "Must uniforms be worn by students at this school?",
  },

  // 2. WH-Question (15)
  {
    id: "wh-1",
    subType: "wh",
    no: 1,
    active: "Where do people grow coffee?",
    hint: "Present Simple: Where + is/are + S + V3/ed?",
    answer: "Where is coffee grown?",
  },
  {
    id: "wh-2",
    subType: "wh",
    no: 2,
    active: "What does the company produce?",
    hint: "Present Simple: What + is + V3/ed + by O?",
    answer: "What is produced by the company?",
  },
  {
    id: "wh-3",
    subType: "wh",
    no: 3,
    active: "When did they build this bridge?",
    hint: "Past Simple: When + was/were + S + V3/ed?",
    answer: "When was this bridge built?",
  },
  {
    id: "wh-4",
    subType: "wh",
    no: 4,
    active: "How did the police find the missing child?",
    hint: "Past Simple · find -> found",
    answer: "How was the missing child found by the police?",
  },
  {
    id: "wh-5",
    subType: "wh",
    no: 5,
    active: "Where do they make these shoes?",
    hint: "Present Simple · plural subject (these shoes) -> are",
    answer: "Where are these shoes made?",
  },
  {
    id: "wh-6",
    subType: "wh",
    no: 6,
    active: "What did the students write?",
    hint: "Past Simple · write -> written",
    answer: "What was written by the students?",
  },
  {
    id: "wh-7",
    subType: "wh",
    no: 7,
    active: "When will they announce the results?",
    hint: "Future Simple: When + will + S + be + V3/ed?",
    answer: "When will the results be announced?",
  },
  {
    id: "wh-8",
    subType: "wh",
    no: 8,
    active: "How can we solve this problem?",
    hint: "Modal Verb: How + can + S + be + V3/ed?",
    answer: "How can this problem be solved?",
  },
  {
    id: "wh-9",
    subType: "wh",
    no: 9,
    active: "Why did they cancel the meeting?",
    hint: "Past Simple: Why + was + S + V3/ed?",
    answer: "Why was the meeting canceled?",
    acceptedAnswers: ["Why was the meeting cancelled?"],
  },
  {
    id: "wh-10",
    subType: "wh",
    no: 10,
    active: "Where are they building the new hospital?",
    hint: "Present Continuous: Where + is + S + being + V3/ed?",
    answer: "Where is the new hospital being built?",
  },
  {
    id: "wh-11",
    subType: "wh",
    no: 11,
    active: "What are they discussing at the meeting?",
    hint: "Present Continuous: What + is + being + V3/ed?",
    answer: "What is being discussed at the meeting?",
  },
  {
    id: "wh-12",
    subType: "wh",
    no: 12,
    active: "When have they finished the project?",
    hint: "Present Perfect: When + has + S + been + V3/ed?",
    answer: "When has the project been finished?",
  },
  {
    id: "wh-13",
    subType: "wh",
    no: 13,
    active: "How had they prepared the room before the guests arrived?",
    hint: "Past Perfect: How + had + S + been + V3/ed?",
    answer: "How had the room been prepared before the guests arrived?",
  },
  {
    id: "wh-14",
    subType: "wh",
    no: 14,
    active: "Where will they hold the competition?",
    hint: "Future Simple · hold -> held",
    answer: "Where will the competition be held?",
  },
  {
    id: "wh-15",
    subType: "wh",
    no: 15,
    active: "What are they going to build in this area?",
    hint: "Near Future: What + is + going to be + V3/ed?",
    answer: "What is going to be built in this area?",
  },

  // 3. Who = Subject (15)
  {
    id: "ws-1",
    subType: "who-subject",
    no: 1,
    active: "Who wrote this book?",
    hint: "Who was ... by? / By whom was ...?",
    answer: "Who was this book written by?",
    acceptedAnswers: ["By whom was this book written?"],
    note: "Formal: By whom was this book written?",
  },
  {
    id: "ws-2",
    subType: "who-subject",
    no: 2,
    active: "Who broke the window?",
    hint: "Who was ... by? / By whom was ...?",
    answer: "Who was the window broken by?",
    acceptedAnswers: ["By whom was the window broken?"],
    note: "Formal: By whom was the window broken?",
  },
  {
    id: "ws-3",
    subType: "who-subject",
    no: 3,
    active: "Who built this house?",
    hint: "Who was ... by? / By whom was ...?",
    answer: "Who was this house built by?",
    acceptedAnswers: ["By whom was this house built?"],
    note: "Formal: By whom was this house built?",
  },
  {
    id: "ws-4",
    subType: "who-subject",
    no: 4,
    active: "Who painted this picture?",
    hint: "Who was ... by? / By whom was ...?",
    answer: "Who was this picture painted by?",
    acceptedAnswers: ["By whom was this picture painted?"],
    note: "Formal: By whom was this picture painted?",
  },
  {
    id: "ws-5",
    subType: "who-subject",
    no: 5,
    active: "Who invented the telephone?",
    hint: "Who was ... by? / By whom was ...?",
    answer: "Who was the telephone invented by?",
    acceptedAnswers: ["By whom was the telephone invented?"],
    note: "Formal: By whom was the telephone invented?",
  },
  {
    id: "ws-6",
    subType: "who-subject",
    no: 6,
    active: "Who sent this email?",
    hint: "Who was ... by? / By whom was ...?",
    answer: "Who was this email sent by?",
    acceptedAnswers: ["By whom was this email sent?"],
    note: "Formal: By whom was this email sent?",
  },
  {
    id: "ws-7",
    subType: "who-subject",
    no: 7,
    active: "Who cleaned the classroom?",
    hint: "Who was ... by? / By whom was ...?",
    answer: "Who was the classroom cleaned by?",
    acceptedAnswers: ["By whom was the classroom cleaned?"],
    note: "Formal: By whom was the classroom cleaned?",
  },
  {
    id: "ws-8",
    subType: "who-subject",
    no: 8,
    active: "Who opened the door?",
    hint: "Who was ... by? / By whom was ...?",
    answer: "Who was the door opened by?",
    acceptedAnswers: ["By whom was the door opened?"],
    note: "Formal: By whom was the door opened?",
  },
  {
    id: "ws-9",
    subType: "who-subject",
    no: 9,
    active: "Who stole the money?",
    hint: "Who was ... by? / By whom was ...?",
    answer: "Who was the money stolen by?",
    acceptedAnswers: ["By whom was the money stolen?"],
    note: "Formal: By whom was the money stolen?",
  },
  {
    id: "ws-10",
    subType: "who-subject",
    no: 10,
    active: "Who prepared this meal?",
    hint: "Who was ... by? / By whom was ...?",
    answer: "Who was this meal prepared by?",
    acceptedAnswers: ["By whom was this meal prepared?"],
    note: "Formal: By whom was this meal prepared?",
  },
  {
    id: "ws-11",
    subType: "who-subject",
    no: 11,
    active: "Who is organizing the party?",
    hint: "Present Continuous: Who is ... being ... by?",
    answer: "Who is the party being organized by?",
    acceptedAnswers: [
      "By whom is the party being organized?",
      "Who is the party being organised by?",
      "By whom is the party being organised?",
    ],
    note: "Formal: By whom is the party being organized?",
  },
  {
    id: "ws-12",
    subType: "who-subject",
    no: 12,
    active: "Who is repairing the computer?",
    hint: "Present Continuous: Who is ... being ... by?",
    answer: "Who is the computer being repaired by?",
    acceptedAnswers: ["By whom is the computer being repaired?"],
    note: "Formal: By whom is the computer being repaired?",
  },
  {
    id: "ws-13",
    subType: "who-subject",
    no: 13,
    active: "Who has written this report?",
    hint: "Present Perfect: Who has ... been ... by?",
    answer: "Who has this report been written by?",
    acceptedAnswers: ["By whom has this report been written?"],
    note: "Formal: By whom has this report been written?",
  },
  {
    id: "ws-14",
    subType: "who-subject",
    no: 14,
    active: "Who will announce the results?",
    hint: "Future Simple: Who will ... be ... by?",
    answer: "Who will the results be announced by?",
    acceptedAnswers: ["By whom will the results be announced?"],
    note: "Formal: By whom will the results be announced?",
  },
  {
    id: "ws-15",
    subType: "who-subject",
    no: 15,
    active: "Who can solve this problem?",
    hint: "Modal Verb: Who can ... be ... by?",
    answer: "Who can this problem be solved by?",
    acceptedAnswers: ["By whom can this problem be solved?"],
    note: "Formal: By whom can this problem be solved?",
  },

  // 4. Who = Object (15)
  {
    id: "wo-1",
    subType: "who-object",
    no: 1,
    active: "Who did Tom invite?",
    hint: "Who + was + V3/ed + by Tom?",
    answer: "Who was invited by Tom?",
  },
  {
    id: "wo-2",
    subType: "who-object",
    no: 2,
    active: "Who did Mary call?",
    hint: "Who + was + V3/ed + by Mary?",
    answer: "Who was called by Mary?",
  },
  {
    id: "wo-3",
    subType: "who-object",
    no: 3,
    active: "Who did the teacher punish?",
    hint: "Who + was + V3/ed + by the teacher?",
    answer: "Who was punished by the teacher?",
  },
  {
    id: "wo-4",
    subType: "who-object",
    no: 4,
    active: "Who did John help?",
    hint: "Who + was + V3/ed + by John?",
    answer: "Who was helped by John?",
  },
  {
    id: "wo-5",
    subType: "who-object",
    no: 5,
    active: "Who did Sarah meet yesterday?",
    hint: "Past Simple · meet -> met",
    answer: "Who was met by Sarah yesterday?",
  },
  {
    id: "wo-6",
    subType: "who-object",
    no: 6,
    active: "Who did they choose for the job?",
    hint: "Past Simple · choose -> chosen · omit 'by them'",
    answer: "Who was chosen for the job?",
    acceptedAnswers: ["Who was chosen for the job by them?"],
  },
  {
    id: "wo-7",
    subType: "who-object",
    no: 7,
    active: "Who did the police arrest?",
    hint: "Who + was + V3/ed + by the police?",
    answer: "Who was arrested by the police?",
  },
  {
    id: "wo-8",
    subType: "who-object",
    no: 8,
    active: "Who did you see at the party?",
    hint: "Past Simple · see -> seen",
    answer: "Who was seen by you at the party?",
  },
  {
    id: "wo-9",
    subType: "who-object",
    no: 9,
    active: "Who did the company hire?",
    hint: "Who + was + V3/ed + by the company?",
    answer: "Who was hired by the company?",
  },
  {
    id: "wo-10",
    subType: "who-object",
    no: 10,
    active: "Who did the doctor examine?",
    hint: "Who + was + V3/ed + by the doctor?",
    answer: "Who was examined by the doctor?",
  },
  {
    id: "wo-11",
    subType: "who-object",
    no: 11,
    active: "Who is the teacher questioning?",
    hint: "Present Continuous: Who is being + V3/ed?",
    answer: "Who is being questioned by the teacher?",
  },
  {
    id: "wo-12",
    subType: "who-object",
    no: 12,
    active: "Who are they interviewing?",
    hint: "Present Continuous: Who is being + V3/ed?",
    answer: "Who is being interviewed by them?",
    acceptedAnswers: ["Who is being interviewed?"],
  },
  {
    id: "wo-13",
    subType: "who-object",
    no: 13,
    active: "Who has the manager promoted?",
    hint: "Present Perfect: Who has been + V3/ed?",
    answer: "Who has been promoted by the manager?",
  },
  {
    id: "wo-14",
    subType: "who-object",
    no: 14,
    active: "Who will the company invite to the meeting?",
    hint: "Future Simple: Who will be + V3/ed?",
    answer: "Who will be invited to the meeting by the company?",
  },
  {
    id: "wo-15",
    subType: "who-object",
    no: 15,
    active: "Who can we ask for help?",
    hint: "Modal Verb: Who can be + V3/ed?",
    answer: "Who can be asked for help?",
    acceptedAnswers: ["Who can be asked for help by us?"],
  },
];

function norm(s: string) {
  return s
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\bcancelled\b/g, "canceled")
    .replace(/\borganised\b/g, "organized")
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

export default function ActivePassiveQuestionsPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("all");
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [hints, setHints] = useState<Record<string, boolean>>({});
  const [submittedByTab, setSubmittedByTab] = useState<Record<string, boolean>>({});

  const visibleItems = useMemo(
    () =>
      activeTab === "all"
        ? ITEMS
        : ITEMS.filter((it) => it.subType === activeTab),
    [activeTab]
  );

  const currentTab = TABS.find((t) => t.key === activeTab) ?? TABS[0];
  const submitted = Boolean(submittedByTab[activeTab]);

  const done = useMemo(
    () =>
      visibleItems.filter((it) => (inputs[it.id] ?? "").trim().length > 0)
        .length,
    [visibleItems, inputs]
  );
  const allDone = done === visibleItems.length && visibleItems.length > 0;

  const score = useMemo(() => {
    if (!submitted) return 0;
    return visibleItems.reduce(
      (acc, it) => acc + (isCorrect(inputs[it.id] ?? "", it) ? 1 : 0),
      0
    );
  }, [submitted, visibleItems, inputs]);

  const handleReset = () => {
    setInputs((prev) => {
      const next = { ...prev };
      for (const it of visibleItems) delete next[it.id];
      return next;
    });
    setHints((prev) => {
      const next = { ...prev };
      for (const it of visibleItems) delete next[it.id];
      return next;
    });
    setSubmittedByTab((prev) => ({ ...prev, [activeTab]: false }));
  };

  return (
    <div
      className={`${plusJakartaSans.className} min-h-screen bg-[#fbf7f0] text-[#141414] antialiased`}
    >
      <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 lg:py-14">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-6">
          <div>
            <Link
              href="/grammar/passive-voice#questions"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#98302d] hover:underline"
            >
              ← Active &amp; Passive Voice
            </Link>
            <h1 className={`${lora.className} mt-2 text-3xl sm:text-4xl font-medium`}>
              Questions in Passive <span className="italic text-[#98302d]">Practice</span>
            </h1>
            <p className="mt-1 text-xs font-semibold text-[#525252]">
              Formula: {currentTab.formula}
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className="rounded-full border border-black/10 bg-white px-3.5 py-1.5">
              {done}/{visibleItems.length}
            </span>
            {submitted && (
              <span className="rounded-full bg-[#98302d] px-3.5 py-1.5 text-white">
                Score: {score}/{visibleItems.length}
              </span>
            )}
          </div>
        </div>

        {/* Sub-type Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const count =
              tab.key === "all"
                ? ITEMS.length
                : ITEMS.filter((it) => it.subType === tab.key).length;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-[#98302d] text-white"
                    : "border border-black/10 bg-white text-[#525252] hover:border-[#98302d]/40 hover:text-[#98302d]"
                }`}
              >
                {tab.label} ({count})
              </button>
            );
          })}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (allDone) {
              setSubmittedByTab((prev) => ({ ...prev, [activeTab]: true }));
            }
          }}
          className="mt-7 space-y-4"
        >
          {visibleItems.map((it, idx) => {
            const ok = submitted && isCorrect(inputs[it.id] ?? "", it);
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
                key={it.id}
                className={`rounded-2xl border p-5 space-y-3 transition-colors ${cardBorder}`}
              >
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#98302d]">
                      #{activeTab === "all" ? idx + 1 : it.no}
                    </span>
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
                    onClick={() =>
                      setHints((p) => ({ ...p, [it.id]: !p[it.id] }))
                    }
                    className="font-semibold text-[#525252] hover:text-[#98302d]"
                  >
                    {hints[it.id] ? "Hide hint" : "Show key"}
                  </button>
                </div>
                <p className="text-sm font-medium">{it.active}</p>
                <input
                  type="text"
                  value={inputs[it.id] ?? ""}
                  onChange={(e) => {
                    setInputs((p) => ({ ...p, [it.id]: e.target.value }));
                    if (submitted) {
                      setSubmittedByTab((prev) => ({
                        ...prev,
                        [activeTab]: false,
                      }));
                    }
                  }}
                  placeholder="Write passive question..."
                  className={`w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none ${inputBorder}`}
                />
                {hints[it.id] && (
                  <p className="rounded-xl bg-[#fbf7f0] px-3.5 py-2 text-xs text-[#525252]">
                    <span className="font-semibold text-[#98302d]">Hint:</span>{" "}
                    {it.hint}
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
              Submit ({done}/{visibleItems.length})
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