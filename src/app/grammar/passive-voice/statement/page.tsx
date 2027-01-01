"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { lora, plusJakartaSans } from "@/lib/fonts";

type TabKey =
  | "all"
  | "present-past-simple"
  | "continuous"
  | "perfect"
  | "future-modal";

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
    formula: "S + to be (+ being / been) + V3/ed (+ by O)",
  },
  {
    key: "present-past-simple",
    label: "Present Simple + Past Simple",
    formula: "S + am/is/are + V3/ed  ·  S + was/were + V3/ed",
  },
  {
    key: "continuous",
    label: "Present Cont. + Past Cont.",
    formula: "S + am/is/are + being + V3/ed  ·  S + was/were + being + V3/ed",
  },
  {
    key: "perfect",
    label: "Present / Past / Future Perfect",
    formula: "S + have/has/had/will have + been + V3/ed",
  },
  {
    key: "future-modal",
    label: "Future Simple + Near Future + Modals",
    formula: "S + will / am-is-are going to / modal + be + V3/ed",
  },
];

const ITEMS: Item[] = [
  // 1. Present Simple + Past Simple (20)
  {
    id: "pps-1",
    subType: "present-past-simple",
    no: 1,
    active: "Tom cleans the classroom every day.",
    hint: "Present Simple: am/is/are + V3/ed",
    answer: "The classroom is cleaned by Tom every day.",
  },
  {
    id: "pps-2",
    subType: "present-past-simple",
    no: 2,
    active: "They grow rice in this region.",
    hint: "Present Simple · uncountable noun (rice) -> is · omit 'by them'",
    answer: "Rice is grown in this region.",
    acceptedAnswers: ["Rice is grown in this region by them."],
  },
  {
    id: "pps-3",
    subType: "present-past-simple",
    no: 3,
    active: "My mother cooks dinner every evening.",
    hint: "Present Simple: is + cooked",
    answer: "Dinner is cooked by my mother every evening.",
  },
  {
    id: "pps-4",
    subType: "present-past-simple",
    no: 4,
    active: "The teacher checks the homework.",
    hint: "Present Simple: is + checked",
    answer: "The homework is checked by the teacher.",
  },
  {
    id: "pps-5",
    subType: "present-past-simple",
    no: 5,
    active: "People speak English in many countries.",
    hint: "Present Simple · omit 'by people'",
    answer: "English is spoken in many countries.",
    acceptedAnswers: ["English is spoken in many countries by people."],
  },
  {
    id: "pps-6",
    subType: "present-past-simple",
    no: 6,
    active: "My father washes the car every Sunday.",
    hint: "Present Simple: is + washed",
    answer: "The car is washed by my father every Sunday.",
  },
  {
    id: "pps-7",
    subType: "present-past-simple",
    no: 7,
    active: "The company produces electric cars.",
    hint: "Present Simple · plural subject (electric cars) -> are",
    answer: "Electric cars are produced by the company.",
  },
  {
    id: "pps-8",
    subType: "present-past-simple",
    no: 8,
    active: "They sell fresh vegetables at the market.",
    hint: "Present Simple · plural subject -> are · omit 'by them'",
    answer: "Fresh vegetables are sold at the market.",
    acceptedAnswers: ["Fresh vegetables are sold at the market by them."],
  },
  {
    id: "pps-9",
    subType: "present-past-simple",
    no: 9,
    active: "Students wear uniforms at this school.",
    hint: "Present Simple · plural subject -> are",
    answer: "Uniforms are worn by students at this school.",
  },
  {
    id: "pps-10",
    subType: "present-past-simple",
    no: 10,
    active: "The police catch many thieves every year.",
    hint: "Present Simple · catch -> caught",
    answer: "Many thieves are caught by the police every year.",
  },
  {
    id: "pps-11",
    subType: "present-past-simple",
    no: 11,
    active: "Tom cleaned the classroom yesterday.",
    hint: "Past Simple: was/were + V3/ed",
    answer: "The classroom was cleaned by Tom yesterday.",
  },
  {
    id: "pps-12",
    subType: "present-past-simple",
    no: 12,
    active: "They built this bridge in 2018.",
    hint: "Past Simple · build -> built · omit 'by them'",
    answer: "This bridge was built in 2018.",
    acceptedAnswers: ["This bridge was built by them in 2018."],
  },
  {
    id: "pps-13",
    subType: "present-past-simple",
    no: 13,
    active: "My mother cooked dinner last night.",
    hint: "Past Simple: was + cooked",
    answer: "Dinner was cooked by my mother last night.",
  },
  {
    id: "pps-14",
    subType: "present-past-simple",
    no: 14,
    active: "The teacher checked the homework yesterday.",
    hint: "Past Simple: was + checked",
    answer: "The homework was checked by the teacher yesterday.",
  },
  {
    id: "pps-15",
    subType: "present-past-simple",
    no: 15,
    active: "Someone stole my bicycle last week.",
    hint: "Past Simple · steal -> stolen · omit 'by someone'",
    answer: "My bicycle was stolen last week.",
  },
  {
    id: "pps-16",
    subType: "present-past-simple",
    no: 16,
    active: "They planted many trees last year.",
    hint: "Past Simple · plural subject -> were · omit 'by them'",
    answer: "Many trees were planted last year.",
    acceptedAnswers: ["Many trees were planted by them last year."],
  },
  {
    id: "pps-17",
    subType: "present-past-simple",
    no: 17,
    active: "Shakespeare wrote Romeo and Juliet.",
    hint: "Past Simple · write -> written",
    answer: "Romeo and Juliet was written by Shakespeare.",
  },
  {
    id: "pps-18",
    subType: "present-past-simple",
    no: 18,
    active: "The workers repaired the road yesterday.",
    hint: "Past Simple: was + repaired",
    answer: "The road was repaired by the workers yesterday.",
  },
  {
    id: "pps-19",
    subType: "present-past-simple",
    no: 19,
    active: "They opened the new library in 2020.",
    hint: "Past Simple · omit 'by them'",
    answer: "The new library was opened in 2020.",
    acceptedAnswers: ["The new library was opened by them in 2020."],
  },
  {
    id: "pps-20",
    subType: "present-past-simple",
    no: 20,
    active: "My sister bought this laptop last month.",
    hint: "Past Simple · buy -> bought",
    answer: "This laptop was bought by my sister last month.",
  },

  // 2. Present Continuous + Past Continuous (10)
  {
    id: "cont-1",
    subType: "continuous",
    no: 1,
    active: "The teacher is explaining the lesson.",
    hint: "Present Continuous: is being + V3/ed",
    answer: "The lesson is being explained by the teacher.",
  },
  {
    id: "cont-2",
    subType: "continuous",
    no: 2,
    active: "They are building a new hospital near my house.",
    hint: "Present Continuous · omit 'by them'",
    answer: "A new hospital is being built near my house.",
    acceptedAnswers: ["A new hospital is being built by them near my house."],
  },
  {
    id: "cont-3",
    subType: "continuous",
    no: 3,
    active: "My mother is preparing dinner now.",
    hint: "Present Continuous: is being + prepared",
    answer: "Dinner is being prepared by my mother now.",
  },
  {
    id: "cont-4",
    subType: "continuous",
    no: 4,
    active: "The police are questioning the suspect.",
    hint: "Present Continuous: is being + questioned",
    answer: "The suspect is being questioned by the police.",
  },
  {
    id: "cont-5",
    subType: "continuous",
    no: 5,
    active: "Someone is repairing my laptop at the moment.",
    hint: "Present Continuous · omit 'by someone'",
    answer: "My laptop is being repaired at the moment.",
  },
  {
    id: "cont-6",
    subType: "continuous",
    no: 6,
    active: "The workers were painting the school gate yesterday afternoon.",
    hint: "Past Continuous: was being + V3/ed",
    answer: "The school gate was being painted by the workers yesterday afternoon.",
  },
  {
    id: "cont-7",
    subType: "continuous",
    no: 7,
    active: "My father was washing the car when I arrived.",
    hint: "Past Continuous: was being + washed",
    answer: "The car was being washed by my father when I arrived.",
  },
  {
    id: "cont-8",
    subType: "continuous",
    no: 8,
    active: "They were discussing the problem during the meeting.",
    hint: "Past Continuous · omit 'by them'",
    answer: "The problem was being discussed during the meeting.",
    acceptedAnswers: ["The problem was being discussed by them during the meeting."],
  },
  {
    id: "cont-9",
    subType: "continuous",
    no: 9,
    active: "The chef was cooking a delicious meal at 7 p.m.",
    hint: "Past Continuous: was being + cooked",
    answer: "A delicious meal was being cooked by the chef at 7 p.m.",
  },
  {
    id: "cont-10",
    subType: "continuous",
    no: 10,
    active: "Someone was cleaning the classroom when the principal came.",
    hint: "Past Continuous · omit 'by someone'",
    answer: "The classroom was being cleaned when the principal came.",
  },

  // 3. Present Perfect + Past Perfect + Future Perfect (15)
  {
    id: "perf-1",
    subType: "perfect",
    no: 1,
    active: "The teacher has explained the lesson.",
    hint: "Present Perfect: has been + V3/ed",
    answer: "The lesson has been explained by the teacher.",
  },
  {
    id: "perf-2",
    subType: "perfect",
    no: 2,
    active: "They have built a new bridge.",
    hint: "Present Perfect: has been + built",
    answer: "A new bridge has been built by them.",
    acceptedAnswers: ["A new bridge has been built."],
  },
  {
    id: "perf-3",
    subType: "perfect",
    no: 3,
    active: "My mother has prepared dinner.",
    hint: "Present Perfect: has been + prepared",
    answer: "Dinner has been prepared by my mother.",
  },
  {
    id: "perf-4",
    subType: "perfect",
    no: 4,
    active: "Someone has stolen my wallet.",
    hint: "Present Perfect · steal -> stolen · omit 'by someone'",
    answer: "My wallet has been stolen.",
  },
  {
    id: "perf-5",
    subType: "perfect",
    no: 5,
    active: "The company has produced a new smartphone.",
    hint: "Present Perfect: has been + produced",
    answer: "A new smartphone has been produced by the company.",
  },
  {
    id: "perf-6",
    subType: "perfect",
    no: 6,
    active: "The police had arrested the thief before midnight.",
    hint: "Past Perfect: had been + V3/ed",
    answer: "The thief had been arrested by the police before midnight.",
  },
  {
    id: "perf-7",
    subType: "perfect",
    no: 7,
    active: "They had completed the project before the deadline.",
    hint: "Past Perfect: had been + completed",
    answer: "The project had been completed by them before the deadline.",
    acceptedAnswers: ["The project had been completed before the deadline."],
  },
  {
    id: "perf-8",
    subType: "perfect",
    no: 8,
    active: "My father had repaired the car before I came home.",
    hint: "Past Perfect: had been + repaired",
    answer: "The car had been repaired by my father before I came home.",
  },
  {
    id: "perf-9",
    subType: "perfect",
    no: 9,
    active: "Someone had broken the window before the storm started.",
    hint: "Past Perfect · break -> broken · omit 'by someone'",
    answer: "The window had been broken before the storm started.",
  },
  {
    id: "perf-10",
    subType: "perfect",
    no: 10,
    active: "The chef had cooked the meal before the guests arrived.",
    hint: "Past Perfect: had been + cooked",
    answer: "The meal had been cooked by the chef before the guests arrived.",
  },
  {
    id: "perf-11",
    subType: "perfect",
    no: 11,
    active: "They will have finished the report by tomorrow.",
    hint: "Future Perfect: will have been + V3/ed",
    answer: "The report will have been finished by tomorrow.",
    acceptedAnswers: ["The report will have been finished by them by tomorrow."],
  },
  {
    id: "perf-12",
    subType: "perfect",
    no: 12,
    active: "My sister will have completed the assignment by Friday.",
    hint: "Future Perfect: will have been + completed",
    answer: "The assignment will have been completed by my sister by Friday.",
  },
  {
    id: "perf-13",
    subType: "perfect",
    no: 13,
    active: "The workers will have built the bridge by next year.",
    hint: "Future Perfect: will have been + built",
    answer: "The bridge will have been built by the workers by next year.",
  },
  {
    id: "perf-14",
    subType: "perfect",
    no: 14,
    active: "Someone will have delivered the package by noon.",
    hint: "Future Perfect · omit 'by someone'",
    answer: "The package will have been delivered by noon.",
  },
  {
    id: "perf-15",
    subType: "perfect",
    no: 15,
    active: "Scientists will have discovered a new treatment by 2035.",
    hint: "Future Perfect: will have been + discovered",
    answer: "A new treatment will have been discovered by scientists by 2035.",
  },

  // 4. Future Simple + Near Future + Modal Verbs (15)
  {
    id: "fm-1",
    subType: "future-modal",
    no: 1,
    active: "They will finish the project next week.",
    hint: "Future Simple: will be + V3/ed",
    answer: "The project will be finished by them next week.",
    acceptedAnswers: ["The project will be finished next week."],
  },
  {
    id: "fm-2",
    subType: "future-modal",
    no: 2,
    active: "My father will buy a new car next month.",
    hint: "Future Simple · buy -> bought",
    answer: "A new car will be bought by my father next month.",
  },
  {
    id: "fm-3",
    subType: "future-modal",
    no: 3,
    active: "The company will launch a new product soon.",
    hint: "Future Simple: will be + launched",
    answer: "A new product will be launched by the company soon.",
  },
  {
    id: "fm-4",
    subType: "future-modal",
    no: 4,
    active: "Someone will clean the office tomorrow.",
    hint: "Future Simple · omit 'by someone'",
    answer: "The office will be cleaned tomorrow.",
  },
  {
    id: "fm-5",
    subType: "future-modal",
    no: 5,
    active: "The government will build a new airport.",
    hint: "Future Simple · build -> built",
    answer: "A new airport will be built by the government.",
  },
  {
    id: "fm-6",
    subType: "future-modal",
    no: 6,
    active: "They are going to paint the house next weekend.",
    hint: "Near Future: am/is/are going to be + V3/ed",
    answer: "The house is going to be painted by them next weekend.",
    acceptedAnswers: ["The house is going to be painted next weekend."],
  },
  {
    id: "fm-7",
    subType: "future-modal",
    no: 7,
    active: "My mother is going to cook dinner tonight.",
    hint: "Near Future: is going to be + cooked",
    answer: "Dinner is going to be cooked by my mother tonight.",
  },
  {
    id: "fm-8",
    subType: "future-modal",
    no: 8,
    active: "The workers are going to repair the road.",
    hint: "Near Future: is going to be + repaired",
    answer: "The road is going to be repaired by the workers.",
  },
  {
    id: "fm-9",
    subType: "future-modal",
    no: 9,
    active: "Someone is going to send the email this afternoon.",
    hint: "Near Future · omit 'by someone'",
    answer: "The email is going to be sent this afternoon.",
  },
  {
    id: "fm-10",
    subType: "future-modal",
    no: 10,
    active: "We are going to organize a charity event.",
    hint: "Near Future: is going to be + organized",
    answer: "A charity event is going to be organized by us.",
    acceptedAnswers: ["A charity event is going to be organized."],
  },
  {
    id: "fm-11",
    subType: "future-modal",
    no: 11,
    active: "You must finish the report today.",
    hint: "Modal Verb: must be + V3/ed · omit 'by you'",
    answer: "The report must be finished today.",
    acceptedAnswers: ["The report must be finished by you today."],
  },
  {
    id: "fm-12",
    subType: "future-modal",
    no: 12,
    active: "We should protect the environment.",
    hint: "Modal Verb: should be + V3/ed · omit 'by us'",
    answer: "The environment should be protected.",
    acceptedAnswers: ["The environment should be protected by us."],
  },
  {
    id: "fm-13",
    subType: "future-modal",
    no: 13,
    active: "They can solve the problem.",
    hint: "Modal Verb: can be + V3/ed",
    answer: "The problem can be solved by them.",
    acceptedAnswers: ["The problem can be solved."],
  },
  {
    id: "fm-14",
    subType: "future-modal",
    no: 14,
    active: "Students must wear school uniforms.",
    hint: "Modal Verb: must be + worn",
    answer: "School uniforms must be worn by students.",
  },
  {
    id: "fm-15",
    subType: "future-modal",
    no: 15,
    active: "People should obey the traffic rules.",
    hint: "Modal Verb: should be + obeyed · omit 'by people'",
    answer: "The traffic rules should be obeyed.",
    acceptedAnswers: ["The traffic rules should be obeyed by people."],
  },
];

function norm(s: string) {
  return s
    .toLowerCase()
    .replace(/[’‘]/g, "'")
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

export default function ActivePassiveStatementPage() {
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
              href="/grammar/passive-voice#tense-structures"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#98302d] hover:underline"
            >
              ← Active &amp; Passive Voice
            </Link>
            <h1 className={`${lora.className} mt-2 text-3xl sm:text-4xl font-medium`}>
              Statements <span className="italic text-[#98302d]">Practice</span>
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
                  placeholder="Write passive sentence..."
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