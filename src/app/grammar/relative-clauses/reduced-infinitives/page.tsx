"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { lora, plusJakartaSans } from "@/lib/fonts";

type TabKey = "active" | "passive" | "perfect" | "mixed";

type Item = {
  no: number;
  source: string;
  hint: string;
  answer: string;
  acceptedAnswers: string[];
  note?: string;
};

const TABS: {
  key: TabKey;
  label: string;
  formula: string;
  description: string;
}[] = [
  {
    key: "active",
    label: "Active infinitive",
    formula: "to V-inf",
    description: "After ordinals, the only, superlatives, or modal clauses",
  },
  {
    key: "passive",
    label: "Passive infinitive",
    formula: "to be + V3/ed",
    description: "Reduced passive relative clauses (will be, must be, need to be)",
  },
  {
    key: "perfect",
    label: "Perfect infinitive",
    formula: "to have + V3/ed",
    description: "Earlier completed action before the main clause",
  },
  {
    key: "mixed",
    label: "Mixed review",
    formula: "3 forms",
    description: "Combined review across active, passive, and perfect infinitives",
  },
];

const DATA: Record<TabKey, Item[]> = {
  active: [
    {
      no: 1,
      source: "She was the first student who finished the test.",
      hint: "to finish · drop 'who finished'",
      answer: "She was the first student to finish the test.",
      acceptedAnswers: ["She was the first student to finish the test."],
    },
    {
      no: 2,
      source: "He is the only person who knows the answer.",
      hint: "to know · drop 'who knows'",
      answer: "He is the only person to know the answer.",
      acceptedAnswers: ["He is the only person to know the answer."],
    },
    {
      no: 3,
      source: "Tom was the last person who left the classroom.",
      hint: "to leave · drop 'who left'",
      answer: "Tom was the last person to leave the classroom.",
      acceptedAnswers: ["Tom was the last person to leave the classroom."],
    },
    {
      no: 4,
      source: "She is the youngest athlete who won the gold medal.",
      hint: "to win · drop 'who won'",
      answer: "She is the youngest athlete to win the gold medal.",
      acceptedAnswers: ["She is the youngest athlete to win the gold medal."],
    },
    {
      no: 5,
      source: "He was the first man who reached the top of the mountain.",
      hint: "to reach · drop 'who reached'",
      answer: "He was the first man to reach the top of the mountain.",
      acceptedAnswers: [
        "He was the first man to reach the top of the mountain.",
      ],
    },
    {
      no: 6,
      source: "Mary was the second student who arrived at school.",
      hint: "to arrive · drop 'who arrived'",
      answer: "Mary was the second student to arrive at school.",
      acceptedAnswers: ["Mary was the second student to arrive at school."],
    },
    {
      no: 7,
      source: "This is the best place where we can relax.",
      hint: "to relax · replace 'where we can relax'",
      answer: "This is the best place to relax.",
      acceptedAnswers: ["This is the best place to relax."],
    },
    {
      no: 8,
      source: "He was the only employee who completed the project on time.",
      hint: "to complete · drop 'who completed'",
      answer: "He was the only employee to complete the project on time.",
      acceptedAnswers: [
        "He was the only employee to complete the project on time.",
      ],
    },
    {
      no: 9,
      source: "She was the first woman who flew into space.",
      hint: "to fly · drop 'who flew'",
      answer: "She was the first woman to fly into space.",
      acceptedAnswers: ["She was the first woman to fly into space."],
    },
    {
      no: 10,
      source: "John is the most suitable person who can lead this team.",
      hint: "to lead · replace 'who can lead'",
      answer: "John is the most suitable person to lead this team.",
      acceptedAnswers: ["John is the most suitable person to lead this team."],
    },
    {
      no: 11,
      source: "He was the last guest who arrived at the party.",
      hint: "to arrive · drop 'who arrived'",
      answer: "He was the last guest to arrive at the party.",
      acceptedAnswers: ["He was the last guest to arrive at the party."],
    },
    {
      no: 12,
      source: "She is the only student who passed the examination.",
      hint: "to pass · drop 'who passed'",
      answer: "She is the only student to pass the examination.",
      acceptedAnswers: ["She is the only student to pass the examination."],
    },
    {
      no: 13,
      source: "This is the most interesting book that you can read.",
      hint: "to read · replace 'that you can read'",
      answer: "This is the most interesting book to read.",
      acceptedAnswers: ["This is the most interesting book to read."],
    },
    {
      no: 14,
      source: "He was the first person who discovered the mistake.",
      hint: "to discover · drop 'who discovered'",
      answer: "He was the first person to discover the mistake.",
      acceptedAnswers: ["He was the first person to discover the mistake."],
    },
    {
      no: 15,
      source: "Mary was the youngest player who joined the national team.",
      hint: "to join · drop 'who joined'",
      answer: "Mary was the youngest player to join the national team.",
      acceptedAnswers: [
        "Mary was the youngest player to join the national team.",
      ],
    },
  ],
  passive: [
    {
      no: 1,
      source: "The project which will be completed next month is important.",
      hint: "to be completed · drop 'which will be'",
      answer: "The project to be completed next month is important.",
      acceptedAnswers: [
        "The project to be completed next month is important.",
      ],
    },
    {
      no: 2,
      source: "The documents which need to be signed are on the desk.",
      hint: "to be signed · drop 'which need'",
      answer: "The documents to be signed are on the desk.",
      acceptedAnswers: ["The documents to be signed are on the desk."],
    },
    {
      no: 3,
      source: "The tasks which must be finished today are difficult.",
      hint: "to be finished · drop 'which must be'",
      answer: "The tasks to be finished today are difficult.",
      acceptedAnswers: ["The tasks to be finished today are difficult."],
    },
    {
      no: 4,
      source: "The problem which should be solved immediately is serious.",
      hint: "to be solved · drop 'which should be'",
      answer: "The problem to be solved immediately is serious.",
      acceptedAnswers: [
        "The problem to be solved immediately is serious.",
      ],
    },
    {
      no: 5,
      source: "The books which will be published next year are interesting.",
      hint: "to be published · drop 'which will be'",
      answer: "The books to be published next year are interesting.",
      acceptedAnswers: [
        "The books to be published next year are interesting.",
      ],
    },
    {
      no: 6,
      source: "The food which needs to be prepared is in the kitchen.",
      hint: "to be prepared · drop 'which needs'",
      answer: "The food to be prepared is in the kitchen.",
      acceptedAnswers: ["The food to be prepared is in the kitchen."],
    },
    {
      no: 7,
      source: "The forms which must be submitted today are on the table.",
      hint: "to be submitted · drop 'which must be'",
      answer: "The forms to be submitted today are on the table.",
      acceptedAnswers: ["The forms to be submitted today are on the table."],
    },
    {
      no: 8,
      source: "The meeting which will be held tomorrow is important.",
      hint: "to be held · drop 'which will be'",
      answer: "The meeting to be held tomorrow is important.",
      acceptedAnswers: ["The meeting to be held tomorrow is important."],
    },
    {
      no: 9,
      source: "The equipment which needs to be repaired is very expensive.",
      hint: "to be repaired · drop 'which needs'",
      answer: "The equipment to be repaired is very expensive.",
      acceptedAnswers: [
        "The equipment to be repaired is very expensive.",
      ],
    },
    {
      no: 10,
      source: "The rules which should be followed are clearly explained.",
      hint: "to be followed · drop 'which should be'",
      answer: "The rules to be followed are clearly explained.",
      acceptedAnswers: [
        "The rules to be followed are clearly explained.",
      ],
    },
    {
      no: 11,
      source: "The report which must be completed by Friday is urgent.",
      hint: "to be completed · drop 'which must be'",
      answer: "The report to be completed by Friday is urgent.",
      acceptedAnswers: [
        "The report to be completed by Friday is urgent.",
      ],
    },
    {
      no: 12,
      source: "The questions which need to be answered are difficult.",
      hint: "to be answered · drop 'which need'",
      answer: "The questions to be answered are difficult.",
      acceptedAnswers: ["The questions to be answered are difficult."],
    },
    {
      no: 13,
      source: "The building which will be renovated next year is very old.",
      hint: "to be renovated · drop 'which will be'",
      answer: "The building to be renovated next year is very old.",
      acceptedAnswers: [
        "The building to be renovated next year is very old.",
      ],
    },
    {
      no: 14,
      source: "The decisions which must be made today are important.",
      hint: "to be made · drop 'which must be'",
      answer: "The decisions to be made today are important.",
      acceptedAnswers: [
        "The decisions to be made today are important.",
      ],
    },
    {
      no: 15,
      source: "The letters which are going to be sent tomorrow are ready.",
      hint: "to be sent · drop 'which are going'",
      answer: "The letters to be sent tomorrow are ready.",
      acceptedAnswers: ["The letters to be sent tomorrow are ready."],
    },
  ],
  perfect: [
    {
      no: 1,
      source: "She was the first woman who had climbed Mount Everest.",
      hint: "to have climbed",
      answer: "She was the first woman to have climbed Mount Everest.",
      acceptedAnswers: [
        "She was the first woman to have climbed Mount Everest.",
      ],
    },
    {
      no: 2,
      source:
        "He was the only student who had completed the assignment before the deadline.",
      hint: "to have completed",
      answer:
        "He was the only student to have completed the assignment before the deadline.",
      acceptedAnswers: [
        "He was the only student to have completed the assignment before the deadline.",
      ],
    },
    {
      no: 3,
      source: "She was the youngest athlete who had won three gold medals.",
      hint: "to have won",
      answer: "She was the youngest athlete to have won three gold medals.",
      acceptedAnswers: [
        "She was the youngest athlete to have won three gold medals.",
      ],
    },
    {
      no: 4,
      source: "He was the first person who had discovered the problem.",
      hint: "to have discovered",
      answer: "He was the first person to have discovered the problem.",
      acceptedAnswers: [
        "He was the first person to have discovered the problem.",
      ],
    },
    {
      no: 5,
      source: "Mary was the only employee who had finished the project early.",
      hint: "to have finished",
      answer:
        "Mary was the only employee to have finished the project early.",
      acceptedAnswers: [
        "Mary was the only employee to have finished the project early.",
      ],
    },
    {
      no: 6,
      source: "He was the first scientist who had developed this technology.",
      hint: "to have developed",
      answer:
        "He was the first scientist to have developed this technology.",
      acceptedAnswers: [
        "He was the first scientist to have developed this technology.",
      ],
    },
    {
      no: 7,
      source: "She was the youngest person who had received the award.",
      hint: "to have received",
      answer: "She was the youngest person to have received the award.",
      acceptedAnswers: [
        "She was the youngest person to have received the award.",
      ],
    },
    {
      no: 8,
      source: "Tom was the only player who had scored three goals.",
      hint: "to have scored",
      answer: "Tom was the only player to have scored three goals.",
      acceptedAnswers: [
        "Tom was the only player to have scored three goals.",
      ],
    },
    {
      no: 9,
      source: "She was the first woman who had traveled to the North Pole.",
      hint: "to have traveled",
      answer: "She was the first woman to have traveled to the North Pole.",
      acceptedAnswers: [
        "She was the first woman to have traveled to the North Pole.",
      ],
    },
    {
      no: 10,
      source:
        "He was the most experienced pilot who had flown this aircraft.",
      hint: "to have flown",
      answer:
        "He was the most experienced pilot to have flown this aircraft.",
      acceptedAnswers: [
        "He was the most experienced pilot to have flown this aircraft.",
      ],
    },
    {
      no: 11,
      source:
        "Mary was the first student who had passed all the examinations.",
      hint: "to have passed",
      answer:
        "Mary was the first student to have passed all the examinations.",
      acceptedAnswers: [
        "Mary was the first student to have passed all the examinations.",
      ],
    },
    {
      no: 12,
      source:
        "He was the only person who had visited all seven continents.",
      hint: "to have visited",
      answer:
        "He was the only person to have visited all seven continents.",
      acceptedAnswers: [
        "He was the only person to have visited all seven continents.",
      ],
    },
    {
      no: 13,
      source: "She was the youngest writer who had published a novel.",
      hint: "to have published",
      answer: "She was the youngest writer to have published a novel.",
      acceptedAnswers: [
        "She was the youngest writer to have published a novel.",
      ],
    },
    {
      no: 14,
      source: "He was the first athlete who had broken the national record.",
      hint: "to have broken",
      answer:
        "He was the first athlete to have broken the national record.",
      acceptedAnswers: [
        "He was the first athlete to have broken the national record.",
      ],
    },
    {
      no: 15,
      source:
        "They were the first researchers who had developed this method.",
      hint: "to have developed",
      answer:
        "They were the first researchers to have developed this method.",
      acceptedAnswers: [
        "They were the first researchers to have developed this method.",
      ],
    },
  ],
  mixed: [
    {
      no: 1,
      source: "She was the first student who finished the examination.",
      hint: "Active (to V)",
      answer: "She was the first student to finish the examination.",
      acceptedAnswers: [
        "She was the first student to finish the examination.",
      ],
      note: "Active: to V",
    },
    {
      no: 2,
      source: "The documents which must be signed are on the manager's desk.",
      hint: "Passive (to be + V3)",
      answer: "The documents to be signed are on the manager's desk.",
      acceptedAnswers: [
        "The documents to be signed are on the manager's desk.",
      ],
      note: "Passive: to be + V3",
    },
    {
      no: 3,
      source: "He was the only person who understood the problem.",
      hint: "Active (to V)",
      answer: "He was the only person to understand the problem.",
      acceptedAnswers: [
        "He was the only person to understand the problem.",
      ],
      note: "Active: to V",
    },
    {
      no: 4,
      source:
        "The project which will be completed next month is very important.",
      hint: "Passive (to be + V3)",
      answer: "The project to be completed next month is very important.",
      acceptedAnswers: [
        "The project to be completed next month is very important.",
      ],
      note: "Passive: to be + V3",
    },
    {
      no: 5,
      source: "She was the last person who left the meeting.",
      hint: "Active (to V)",
      answer: "She was the last person to leave the meeting.",
      acceptedAnswers: ["She was the last person to leave the meeting."],
      note: "Active: to V",
    },
    {
      no: 6,
      source: "The book which you should read is on the table.",
      hint: "Active (to V)",
      answer: "The book to read is on the table.",
      acceptedAnswers: ["The book to read is on the table."],
      note: "Active: to V",
    },
    {
      no: 7,
      source:
        "He was the first athlete who won three gold medals in the competition.",
      hint: "Active (to V)",
      answer:
        "He was the first athlete to win three gold medals in the competition.",
      acceptedAnswers: [
        "He was the first athlete to win three gold medals in the competition.",
      ],
      note: "Active: to V",
    },
    {
      no: 8,
      source: "The report which needs to be submitted tomorrow is ready.",
      hint: "Passive (to be + V3)",
      answer: "The report to be submitted tomorrow is ready.",
      acceptedAnswers: ["The report to be submitted tomorrow is ready."],
      note: "Passive: to be + V3",
    },
    {
      no: 9,
      source: "Mary was the only student who passed the difficult examination.",
      hint: "Active (to V)",
      answer: "Mary was the only student to pass the difficult examination.",
      acceptedAnswers: [
        "Mary was the only student to pass the difficult examination.",
      ],
      note: "Active: to V",
    },
    {
      no: 10,
      source: "The next person who will speak is our director.",
      hint: "Active (to V)",
      answer: "The next person to speak is our director.",
      acceptedAnswers: ["The next person to speak is our director."],
      note: "Active: to V",
    },
    {
      no: 11,
      source:
        "The agreement which must be approved by the board is confidential.",
      hint: "Passive (to be + V3)",
      answer: "The agreement to be approved by the board is confidential.",
      acceptedAnswers: [
        "The agreement to be approved by the board is confidential.",
      ],
      note: "Passive: to be + V3",
    },
    {
      no: 12,
      source: "He was the second person who arrived at the airport.",
      hint: "Active (to V)",
      answer: "He was the second person to arrive at the airport.",
      acceptedAnswers: [
        "He was the second person to arrive at the airport.",
      ],
      note: "Active: to V",
    },
    {
      no: 13,
      source:
        "The problem which needs to be solved requires more research.",
      hint: "Passive (to be + V3)",
      answer: "The problem to be solved requires more research.",
      acceptedAnswers: [
        "The problem to be solved requires more research.",
      ],
      note: "Passive: to be + V3",
    },
    {
      no: 14,
      source: "She was the first woman who climbed that mountain.",
      hint: "Active (to V)",
      answer: "She was the first woman to climb that mountain.",
      acceptedAnswers: ["She was the first woman to climb that mountain."],
      note: "Active: to V",
    },
    {
      no: 15,
      source:
        "The equipment which will be installed in the laboratory is very expensive.",
      hint: "Passive (to be + V3)",
      answer:
        "The equipment to be installed in the laboratory is very expensive.",
      acceptedAnswers: [
        "The equipment to be installed in the laboratory is very expensive.",
      ],
      note: "Passive: to be + V3",
    },
    {
      no: 16,
      source:
        "He was the only candidate who answered all the questions correctly.",
      hint: "Perfect (to have + V3)",
      answer:
        "He was the only candidate to have answered all the questions correctly.",
      acceptedAnswers: [
        "He was the only candidate to have answered all the questions correctly.",
        "He was the only candidate to answer all the questions correctly.",
      ],
      note: "Perfect: to have + V3",
    },
    {
      no: 17,
      source: "The next task which must be completed is the final report.",
      hint: "Passive (to be + V3)",
      answer: "The next task to be completed is the final report.",
      acceptedAnswers: [
        "The next task to be completed is the final report.",
      ],
      note: "Passive: to be + V3",
    },
    {
      no: 18,
      source: "She was the last employee who received the award.",
      hint: "Active (to V)",
      answer: "She was the last employee to receive the award.",
      acceptedAnswers: ["She was the last employee to receive the award."],
      note: "Active: to V",
    },
    {
      no: 19,
      source:
        "The results which will be announced tomorrow are highly anticipated.",
      hint: "Passive (to be + V3)",
      answer:
        "The results to be announced tomorrow are highly anticipated.",
      acceptedAnswers: [
        "The results to be announced tomorrow are highly anticipated.",
      ],
      note: "Passive: to be + V3",
    },
    {
      no: 20,
      source: "He was the first scientist who discovered the new compound.",
      hint: "Active (to V)",
      answer: "He was the first scientist to discover the new compound.",
      acceptedAnswers: [
        "He was the first scientist to discover the new compound.",
      ],
      note: "Active: to V",
    },
  ],
};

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

export default function InfinitiveClausesPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("active");
  const [inputs, setInputs] = useState<Record<TabKey, Record<number, string>>>({
    active: {},
    passive: {},
    perfect: {},
    mixed: {},
  });
  const [hints, setHints] = useState<Record<TabKey, Record<number, boolean>>>({
    active: {},
    passive: {},
    perfect: {},
    mixed: {},
  });
  const [submitted, setSubmitted] = useState<Record<TabKey, boolean>>({
    active: false,
    passive: false,
    perfect: false,
    mixed: false,
  });

  const currentMeta = TABS.find((t) => t.key === activeTab)!;
  const items = DATA[activeTab];
  const tabInputs = inputs[activeTab];
  const tabHints = hints[activeTab];
  const tabSubmitted = submitted[activeTab];

  const done = useMemo(
    () => items.filter((it) => (tabInputs[it.no] ?? "").trim().length > 0).length,
    [items, tabInputs]
  );
  const allDone = done === items.length;

  const score = useMemo(() => {
    if (!tabSubmitted) return 0;
    return items.reduce(
      (acc, it) => acc + (isCorrect(tabInputs[it.no] ?? "", it) ? 1 : 0),
      0
    );
  }, [tabSubmitted, items, tabInputs]);

  const handleResetTab = () => {
    setInputs((prev) => ({ ...prev, [activeTab]: {} }));
    setHints((prev) => ({ ...prev, [activeTab]: {} }));
    setSubmitted((prev) => ({ ...prev, [activeTab]: false }));
  };

  return (
    <div
      className={`${plusJakartaSans.className} min-h-screen bg-[#fbf7f0] text-[#141414] antialiased`}
    >
      <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 lg:py-14">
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
              Infinitive Clauses <span className="italic text-[#98302d]">Practice</span>
            </h1>
            <p className="mt-1 text-xs font-semibold text-[#525252]">
              {currentMeta.label} ({currentMeta.formula}) · {currentMeta.description}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className="rounded-full border border-black/10 bg-white px-3.5 py-1.5">
              {done}/{items.length}
            </span>
            {tabSubmitted && (
              <span className="rounded-full bg-[#98302d] px-3.5 py-1.5 text-white">
                Score: {score}/{items.length}
              </span>
            )}
          </div>
        </div>

        {/* 4 Tabs */}
        <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {TABS.map((tab) => {
            const active = tab.key === activeTab;
            const total = DATA[tab.key].length;
            const tabDone = DATA[tab.key].filter(
              (it) => (inputs[tab.key][it.no] ?? "").trim().length > 0
            ).length;
            const isDoneSub = submitted[tab.key];
            const tabScore = isDoneSub
              ? DATA[tab.key].reduce(
                  (acc, it) =>
                    acc + (isCorrect(inputs[tab.key][it.no] ?? "", it) ? 1 : 0),
                  0
                )
              : null;

            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`rounded-2xl border px-3.5 py-3 text-left transition-all ${
                  active
                    ? "border-[#98302d] bg-[#98302d] text-white shadow-sm"
                    : "border-black/10 bg-white text-[#141414] hover:border-[#98302d]/50"
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-xs font-semibold">
                  <span className="truncate">{tab.label}</span>
                  {tabScore !== null ? (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-[#fbf7f0] text-[#98302d]"
                      }`}
                    >
                      {tabScore}/{total}
                    </span>
                  ) : (
                    <span
                      className={`text-[10px] ${
                        active ? "text-white/80" : "text-[#525252]"
                      }`}
                    >
                      {tabDone}/{total}
                    </span>
                  )}
                </div>
                <p
                  className={`mt-1 text-[11px] font-medium ${
                    active ? "text-white/85" : "text-[#525252]"
                  }`}
                >
                  {tab.formula}
                </p>
              </button>
            );
          })}
        </div>

        {/* Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (allDone) {
              setSubmitted((prev) => ({ ...prev, [activeTab]: true }));
            }
          }}
          className="mt-7 space-y-4"
        >
          {items.map((it) => {
            const ok = tabSubmitted && isCorrect(tabInputs[it.no] ?? "", it);
            const cardBorder = tabSubmitted
              ? ok
                ? "border-emerald-300 bg-emerald-50/40"
                : "border-red-300 bg-red-50/40"
              : "border-black/10 bg-white";
            const inputBorder = tabSubmitted
              ? ok
                ? "border-emerald-400 bg-white focus:border-emerald-600"
                : "border-red-400 bg-white focus:border-red-600"
              : "border-black/15 bg-[#fbf7f0] focus:border-[#98302d] focus:bg-white";

            return (
              <div
                key={`${activeTab}-${it.no}`}
                className={`rounded-2xl border p-5 space-y-3 transition-colors ${cardBorder}`}
              >
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#98302d]">#{it.no}</span>
                    {tabSubmitted && (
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
                      setHints((prev) => ({
                        ...prev,
                        [activeTab]: {
                          ...prev[activeTab],
                          [it.no]: !prev[activeTab][it.no],
                        },
                      }))
                    }
                    className="font-semibold text-[#525252] hover:text-[#98302d]"
                  >
                    {tabHints[it.no] ? "Hide hint" : "Show hint"}
                  </button>
                </div>

                <p className="text-sm font-medium">{it.source}</p>

                <input
                  type="text"
                  value={tabInputs[it.no] ?? ""}
                  onChange={(e) => {
                    const value = e.target.value;
                    setInputs((prev) => ({
                      ...prev,
                      [activeTab]: { ...prev[activeTab], [it.no]: value },
                    }));
                    if (submitted[activeTab]) {
                      setSubmitted((prev) => ({ ...prev, [activeTab]: false }));
                    }
                  }}
                  placeholder={`Rewrite using ${currentMeta.formula}...`}
                  className={`w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none ${inputBorder}`}
                />

                {tabHints[it.no] && (
                  <p className="rounded-xl bg-[#fbf7f0] px-3.5 py-2 text-xs text-[#525252]">
                    <span className="font-semibold text-[#98302d]">Hint:</span>{" "}
                    {it.hint}
                  </p>
                )}

                {tabSubmitted && (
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
              Submit ({done}/{items.length})
            </button>
            <button
              type="button"
              onClick={handleResetTab}
              className="rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#525252]"
            >
              Reset tab
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}