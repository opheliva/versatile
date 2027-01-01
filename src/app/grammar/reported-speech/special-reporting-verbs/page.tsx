"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { lora, plusJakartaSans } from "@/lib/fonts";

type TabKey = "all" | "to-v" | "o-to-v" | "v-ing" | "prep-v-ing";

type Item = {
  id: string;
  subType: Exclude<TabKey, "all">;
  no: number;
  direct: string;
  hint: string;
  answer: string;
  acceptedAnswers?: string[];
  note?: string;
};

const TABS: { key: TabKey; label: string; formula: string }[] = [
  {
    key: "all",
    label: "All",
    formula: "S + V + to V / O + to V / V-ing / Prep + V-ing",
  },
  {
    key: "to-v",
    label: "+ to V-inf",
    formula: "S + offered/promised/refused/agreed/volunteered + to + V",
  },
  {
    key: "o-to-v",
    label: "+ O + to V-inf",
    formula: "S + advised/reminded/encouraged/warned/invited + O + to + V",
  },
  {
    key: "v-ing",
    label: "+ V-ing",
    formula: "S + admitted/denied/suggested/recommended + V-ing",
  },
  {
    key: "prep-v-ing",
    label: "+ Prep + V-ing",
    formula: "S + thanked/congratulated O + prep + V-ing · apologized for + V-ing",
  },
];

const ITEMS: Item[] = [
  // 1. S + V + to V-inf
  {
    id: "to-v-1",
    subType: "to-v",
    no: 1,
    direct: 'Tom said, “I will help you with your homework.” (offer)',
    hint: "offer + to V · your -> my",
    answer: "Tom offered to help me with my homework.",
  },
  {
    id: "to-v-2",
    subType: "to-v",
    no: 2,
    direct: 'Mary said, “I will call you tomorrow.” (promise)',
    hint: "promise + to V · tomorrow -> the next day / the following day",
    answer: "Mary promised to call me the next day.",
    acceptedAnswers: ["Mary promised to call me the following day."],
  },
  {
    id: "to-v-3",
    subType: "to-v",
    no: 3,
    direct: 'John said, “I won\'t do the work.” (refuse)',
    hint: "refuse + to V",
    answer: "John refused to do the work.",
  },
  {
    id: "to-v-4",
    subType: "to-v",
    no: 4,
    direct: 'Anna said, “Yes, I will join you.” (agree)',
    hint: "agree + to V · you -> me",
    answer: "Anna agreed to join me.",
    acceptedAnswers: ["Anna agreed to join us."],
  },
  {
    id: "to-v-5",
    subType: "to-v",
    no: 5,
    direct: 'Peter said, “I will carry your bag.” (offer)',
    hint: "offer + to V · your -> my",
    answer: "Peter offered to carry my bag.",
  },
  {
    id: "to-v-6",
    subType: "to-v",
    no: 6,
    direct: 'Lisa said, “I will never tell anyone your secret.” (promise)',
    hint: "promise + never to V · your -> my",
    answer: "Lisa promised never to tell anyone my secret.",
    acceptedAnswers: ["Lisa promised not to tell anyone my secret."],
  },
  {
    id: "to-v-7",
    subType: "to-v",
    no: 7,
    direct: 'David said, “No, I won\'t go to the party.” (refuse)',
    hint: "refuse + to V",
    answer: "David refused to go to the party.",
  },
  {
    id: "to-v-8",
    subType: "to-v",
    no: 8,
    direct: 'Jane said, “Yes, I will help you clean the room.” (agree)',
    hint: "agree + to V · you -> me",
    answer: "Jane agreed to help me clean the room.",
  },
  {
    id: "to-v-9",
    subType: "to-v",
    no: 9,
    direct: 'He said, “I will open the door for you.” (offer)',
    hint: "offer + to V · you -> me",
    answer: "He offered to open the door for me.",
  },
  {
    id: "to-v-10",
    subType: "to-v",
    no: 10,
    direct: 'My friend said, “I will finish the project by Friday.” (promise)',
    hint: "promise + to V",
    answer: "My friend promised to finish the project by Friday.",
  },
  {
    id: "to-v-11",
    subType: "to-v",
    no: 11,
    direct: 'Tom said, “No, I won\'t answer the question.” (refuse)',
    hint: "refuse + to V",
    answer: "Tom refused to answer the question.",
  },
  {
    id: "to-v-12",
    subType: "to-v",
    no: 12,
    direct: 'Mary said, “Yes, I will come with you.” (agree)',
    hint: "agree + to V · you -> me",
    answer: "Mary agreed to come with me.",
  },
  {
    id: "to-v-13",
    subType: "to-v",
    no: 13,
    direct: 'John said, “I will drive you home.” (offer)',
    hint: "offer + to V · you -> me",
    answer: "John offered to drive me home.",
  },
  {
    id: "to-v-14",
    subType: "to-v",
    no: 14,
    direct: 'Anna said, “I will study harder next semester.” (promise)',
    hint: "promise + to V · next semester -> the following semester",
    answer: "Anna promised to study harder the following semester.",
    acceptedAnswers: ["Anna promised to study harder the next semester."],
  },
  {
    id: "to-v-15",
    subType: "to-v",
    no: 15,
    direct: 'Peter said, “I will help organize the event.” (volunteer)',
    hint: "volunteer + to V",
    answer: "Peter volunteered to help organize the event.",
  },

  // 2. S + V + O + to V-inf
  {
    id: "o-to-v-1",
    subType: "o-to-v",
    no: 1,
    direct: 'The doctor said, “You should drink more water.” (advise)',
    hint: "advise + O + to V",
    answer: "The doctor advised me to drink more water.",
  },
  {
    id: "o-to-v-2",
    subType: "o-to-v",
    no: 2,
    direct: 'My mother said, “Don\'t forget to lock the door.” (remind)',
    hint: "remind + O + to V",
    answer: "My mother reminded me to lock the door.",
  },
  {
    id: "o-to-v-3",
    subType: "o-to-v",
    no: 3,
    direct: 'The teacher said, “You should study harder.” (encourage)',
    hint: "encourage + O + to V",
    answer: "The teacher encouraged me to study harder.",
    acceptedAnswers: ["The teacher encouraged us to study harder."],
  },
  {
    id: "o-to-v-4",
    subType: "o-to-v",
    no: 4,
    direct: 'My father said, “Be careful when crossing the street.” (warn)',
    hint: "warn + O + to V",
    answer: "My father warned me to be careful when crossing the street.",
  },
  {
    id: "o-to-v-5",
    subType: "o-to-v",
    no: 5,
    direct: 'Mary said, “Come to my birthday party.” (invite)',
    hint: "invite + O + to V · my -> her",
    answer: "Mary invited me to come to her birthday party.",
    acceptedAnswers: ["Mary invited us to come to her birthday party."],
  },
  {
    id: "o-to-v-6",
    subType: "o-to-v",
    no: 6,
    direct: 'The doctor said, “You should exercise every day.” (advise)',
    hint: "advise + O + to V",
    answer: "The doctor advised me to exercise every day.",
  },
  {
    id: "o-to-v-7",
    subType: "o-to-v",
    no: 7,
    direct: 'My friend said, “Remember to bring your book tomorrow.” (remind)',
    hint: "remind + O + to V · tomorrow -> the next day / the following day",
    answer: "My friend reminded me to bring my book the next day.",
    acceptedAnswers: [
      "My friend reminded me to bring my book the following day.",
    ],
  },
  {
    id: "o-to-v-8",
    subType: "o-to-v",
    no: 8,
    direct: 'The teacher said, “Try to speak English more often.” (encourage)',
    hint: "encourage + O + to V",
    answer: "The teacher encouraged me to speak English more often.",
    acceptedAnswers: ["The teacher encouraged us to speak English more often."],
  },
  {
    id: "o-to-v-9",
    subType: "o-to-v",
    no: 9,
    direct: 'The police officer said, “Be careful with this road.” (warn)',
    hint: "warn + O + to V · this -> that",
    answer: "The police officer warned me to be careful on that road.",
    acceptedAnswers: [
      "The police officer warned me to be careful with that road.",
    ],
  },
  {
    id: "o-to-v-10",
    subType: "o-to-v",
    no: 10,
    direct: 'John said, “Come to dinner with us tonight.” (invite)',
    hint: "invite + O + to V · us -> them · tonight -> that night",
    answer: "John invited me to come to dinner with them that night.",
    acceptedAnswers: ["John invited us to come to dinner with them that night."],
  },
  {
    id: "o-to-v-11",
    subType: "o-to-v",
    no: 11,
    direct: 'My teacher said, “You should read more books.” (advise)',
    hint: "advise + O + to V",
    answer: "My teacher advised me to read more books.",
    acceptedAnswers: ["My teacher advised us to read more books."],
  },
  {
    id: "o-to-v-12",
    subType: "o-to-v",
    no: 12,
    direct: 'My mother said, “Remember to take your medicine.” (remind)',
    hint: "remind + O + to V · your -> my",
    answer: "My mother reminded me to take my medicine.",
  },
  {
    id: "o-to-v-13",
    subType: "o-to-v",
    no: 13,
    direct: 'The coach said, “Try your best.” (encourage)',
    hint: "encourage + O + to V · your -> my / our",
    answer: "The coach encouraged me to try my best.",
    acceptedAnswers: ["The coach encouraged us to try our best."],
  },
  {
    id: "o-to-v-14",
    subType: "o-to-v",
    no: 14,
    direct: 'The guide said, “Be careful near the river.” (warn)',
    hint: "warn + O + to V",
    answer: "The guide warned me to be careful near the river.",
    acceptedAnswers: ["The guide warned us to be careful near the river."],
  },
  {
    id: "o-to-v-15",
    subType: "o-to-v",
    no: 15,
    direct: 'Anna said, “Come to my house tomorrow.” (invite)',
    hint: "invite + O + to V · my -> her · tomorrow -> the next day",
    answer: "Anna invited me to come to her house the next day.",
    acceptedAnswers: [
      "Anna invited me to come to her house the following day.",
    ],
  },

  // 3. S + V + V-ing
  {
    id: "v-ing-1",
    subType: "v-ing",
    no: 1,
    direct: 'Tom said, “Yes, I broke the window.” (admit)',
    hint: "admit + V-ing",
    answer: "Tom admitted breaking the window.",
  },
  {
    id: "v-ing-2",
    subType: "v-ing",
    no: 2,
    direct: 'Mary said, “I didn\'t steal the money.” (deny)',
    hint: "deny + V-ing",
    answer: "Mary denied stealing the money.",
  },
  {
    id: "v-ing-3",
    subType: "v-ing",
    no: 3,
    direct: 'John said, “Let\'s go to the cinema.” (suggest)',
    hint: "suggest + V-ing",
    answer: "John suggested going to the cinema.",
  },
  {
    id: "v-ing-4",
    subType: "v-ing",
    no: 4,
    direct: 'The doctor said, “You should exercise regularly.” (recommend)',
    hint: "recommend + V-ing",
    answer: "The doctor recommended exercising regularly.",
  },
  {
    id: "v-ing-5",
    subType: "v-ing",
    no: 5,
    direct: 'Anna said, “Yes, I forgot to call you.” (admit)',
    hint: "admit + V-ing · you -> me",
    answer: "Anna admitted forgetting to call me.",
  },
  {
    id: "v-ing-6",
    subType: "v-ing",
    no: 6,
    direct: 'Peter said, “I didn\'t tell anyone.” (deny)',
    hint: "deny + V-ing",
    answer: "Peter denied telling anyone.",
  },
  {
    id: "v-ing-7",
    subType: "v-ing",
    no: 7,
    direct: 'Lisa said, “Let\'s have dinner together.” (suggest)',
    hint: "suggest + V-ing",
    answer: "Lisa suggested having dinner together.",
  },
  {
    id: "v-ing-8",
    subType: "v-ing",
    no: 8,
    direct:
      'The teacher said, “You should practice English every day.” (recommend)',
    hint: "recommend + V-ing",
    answer: "The teacher recommended practicing English every day.",
    acceptedAnswers: ["The teacher recommended practising English every day."],
  },
  {
    id: "v-ing-9",
    subType: "v-ing",
    no: 9,
    direct: 'David said, “Yes, I made a mistake.” (admit)',
    hint: "admit + V-ing",
    answer: "David admitted making a mistake.",
  },
  {
    id: "v-ing-10",
    subType: "v-ing",
    no: 10,
    direct: 'Jane said, “I didn\'t damage the car.” (deny)',
    hint: "deny + V-ing",
    answer: "Jane denied damaging the car.",
  },
  {
    id: "v-ing-11",
    subType: "v-ing",
    no: 11,
    direct: 'Tom said, “Let\'s study together.” (suggest)',
    hint: "suggest + V-ing",
    answer: "Tom suggested studying together.",
  },
  {
    id: "v-ing-12",
    subType: "v-ing",
    no: 12,
    direct: 'The guide said, “You should visit this museum.” (recommend)',
    hint: "recommend + V-ing · this -> that",
    answer: "The guide recommended visiting that museum.",
  },
  {
    id: "v-ing-13",
    subType: "v-ing",
    no: 13,
    direct: 'He said, “Yes, I lied to her.” (admit)',
    hint: "admit + V-ing",
    answer: "He admitted lying to her.",
  },
  {
    id: "v-ing-14",
    subType: "v-ing",
    no: 14,
    direct: 'She said, “I didn\'t break the vase.” (deny)',
    hint: "deny + V-ing",
    answer: "She denied breaking the vase.",
  },
  {
    id: "v-ing-15",
    subType: "v-ing",
    no: 15,
    direct: 'Mary said, “Let\'s order some pizza.” (suggest)',
    hint: "suggest + V-ing",
    answer: "Mary suggested ordering some pizza.",
  },

  // 4. S + V + preposition + V-ing
  {
    id: "prep-1",
    subType: "prep-v-ing",
    no: 1,
    direct: 'Mary said, “Thank you for helping me.” (thank)',
    hint: "thank + O + for + V-ing",
    answer: "Mary thanked me for helping her.",
  },
  {
    id: "prep-2",
    subType: "prep-v-ing",
    no: 2,
    direct: 'Tom said, “I\'m sorry I broke your vase.” (apologize)',
    hint: "apologize + for + V-ing",
    answer: "Tom apologized for breaking my vase.",
    acceptedAnswers: ["Tom apologised for breaking my vase."],
  },
  {
    id: "prep-3",
    subType: "prep-v-ing",
    no: 3,
    direct: 'Anna said, “Congratulations on passing your exam!” (congratulate)',
    hint: "congratulate + O + on + V-ing",
    answer: "Anna congratulated me on passing my exam.",
  },
  {
    id: "prep-4",
    subType: "prep-v-ing",
    no: 4,
    direct: 'The teacher said, “Thank you for completing the project.” (thank)',
    hint: "thank + O + for + V-ing",
    answer: "The teacher thanked us for completing the project.",
    acceptedAnswers: ["The teacher thanked me for completing the project."],
  },
  {
    id: "prep-5",
    subType: "prep-v-ing",
    no: 5,
    direct: 'John said, “I\'m sorry I forgot your birthday.” (apologize)',
    hint: "apologize + for + V-ing",
    answer: "John apologized for forgetting my birthday.",
    acceptedAnswers: ["John apologised for forgetting my birthday."],
  },
  {
    id: "prep-6",
    subType: "prep-v-ing",
    no: 6,
    direct:
      'My friend said, “Congratulations on winning the competition!” (congratulate)',
    hint: "congratulate + O + on + V-ing",
    answer: "My friend congratulated me on winning the competition.",
  },
  {
    id: "prep-7",
    subType: "prep-v-ing",
    no: 7,
    direct: 'She said, “Thank you for calling me.” (thank)',
    hint: "thank + O + for + V-ing",
    answer: "She thanked me for calling her.",
  },
  {
    id: "prep-8",
    subType: "prep-v-ing",
    no: 8,
    direct: 'Peter said, “I\'m sorry I damaged your car.” (apologize)',
    hint: "apologize + for + V-ing",
    answer: "Peter apologized for damaging my car.",
    acceptedAnswers: ["Peter apologised for damaging my car."],
  },
  {
    id: "prep-9",
    subType: "prep-v-ing",
    no: 9,
    direct:
      'The manager said, “Congratulations on finishing the project!” (congratulate)',
    hint: "congratulate + O + on + V-ing",
    answer: "The manager congratulated us on finishing the project.",
    acceptedAnswers: [
      "The manager congratulated me on finishing the project.",
    ],
  },
  {
    id: "prep-10",
    subType: "prep-v-ing",
    no: 10,
    direct: 'Mary said, “Thank you for inviting me.” (thank)',
    hint: "thank + O + for + V-ing",
    answer: "Mary thanked me for inviting her.",
  },
  {
    id: "prep-11",
    subType: "prep-v-ing",
    no: 11,
    direct: 'David said, “I\'m sorry I was rude to you.” (apologize)',
    hint: "apologize + for + being + adj",
    answer: "David apologized for being rude to me.",
    acceptedAnswers: ["David apologised for being rude to me."],
  },
  {
    id: "prep-12",
    subType: "prep-v-ing",
    no: 12,
    direct:
      'My teacher said, “Congratulations on getting a high score!” (congratulate)',
    hint: "congratulate + O + on + V-ing",
    answer: "My teacher congratulated me on getting a high score.",
  },
  {
    id: "prep-13",
    subType: "prep-v-ing",
    no: 13,
    direct: 'Lisa said, “Thank you for waiting for me.” (thank)',
    hint: "thank + O + for + V-ing",
    answer: "Lisa thanked me for waiting for her.",
  },
  {
    id: "prep-14",
    subType: "prep-v-ing",
    no: 14,
    direct: 'He said, “I\'m sorry I made a mistake.” (apologize)',
    hint: "apologize + for + V-ing",
    answer: "He apologized for making a mistake.",
    acceptedAnswers: ["He apologised for making a mistake."],
  },
  {
    id: "prep-15",
    subType: "prep-v-ing",
    no: 15,
    direct: 'My friend said, “Congratulations on graduating!” (congratulate)',
    hint: "congratulate + O + on + V-ing",
    answer: "My friend congratulated me on graduating.",
  },
];

function norm(s: string) {
  return s
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\bapologised\b/g, "apologized")
    .replace(/\bpractising\b/g, "practicing")
    .replace(/\bthe following day\b/g, "the next day")
    .replace(/\bthe next semester\b/g, "the following semester")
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

export default function SpecialReportingVerbsPage() {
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
              href="/grammar/reported-speech#special-verbs"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#98302d] hover:underline"
            >
              ← Reported Speech
            </Link>
            <h1 className={`${lora.className} mt-2 text-3xl sm:text-4xl font-medium`}>
              Special Reporting Verbs <span className="italic text-[#98302d]">Practice</span>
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
                <p className="text-sm font-medium">{it.direct}</p>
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
                  placeholder="Write reported sentence with special verb..."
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