"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { lora, plusJakartaSans } from "@/lib/fonts";

type TabKey = "adjective" | "prepositional" | "noun" | "mixed";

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
    key: "adjective",
    label: "Adjective phrase",
    formula: "Adj + prep/comp",
    description: "Drop relative pronoun + be verb before adjective phrases",
  },
  {
    key: "prepositional",
    label: "Prepositional phrase",
    formula: "Prep + NP",
    description: "Drop relative pronoun + be verb before place/accompaniment phrases",
  },
  {
    key: "noun",
    label: "Noun phrase",
    formula: "Appositive NP",
    description: "Drop relative pronoun + be verb in non-defining appositives",
  },
  {
    key: "mixed",
    label: "Mixed review",
    formula: "3 forms",
    description: "Combined review across adjective, prepositional, and noun phrases",
  },
];

const DATA: Record<TabKey, Item[]> = {
  adjective: [
    {
      no: 1,
      source: "The students who are interested in science can join the competition.",
      hint: "interested in science · drop 'who are'",
      answer: "The students interested in science can join the competition.",
      acceptedAnswers: [
        "The students interested in science can join the competition.",
      ],
    },
    {
      no: 2,
      source:
        "The woman who is responsible for this department is very experienced.",
      hint: "responsible for this department · drop 'who is'",
      answer:
        "The woman responsible for this department is very experienced.",
      acceptedAnswers: [
        "The woman responsible for this department is very experienced.",
      ],
    },
    {
      no: 3,
      source: "The books which are available in the library are free.",
      hint: "available in the library · drop 'which are'",
      answer: "The books available in the library are free.",
      acceptedAnswers: ["The books available in the library are free."],
    },
    {
      no: 4,
      source:
        "The people who are afraid of heights should avoid this activity.",
      hint: "afraid of heights · drop 'who are'",
      answer: "The people afraid of heights should avoid this activity.",
      acceptedAnswers: [
        "The people afraid of heights should avoid this activity.",
      ],
    },
    {
      no: 5,
      source:
        "The children who are excited about the trip are waiting outside.",
      hint: "excited about the trip · drop 'who are'",
      answer: "The children excited about the trip are waiting outside.",
      acceptedAnswers: [
        "The children excited about the trip are waiting outside.",
      ],
    },
    {
      no: 6,
      source:
        "The employees who are familiar with this software can help us.",
      hint: "familiar with this software · drop 'who are'",
      answer: "The employees familiar with this software can help us.",
      acceptedAnswers: [
        "The employees familiar with this software can help us.",
      ],
    },
    {
      no: 7,
      source: "The products which are suitable for children are on sale.",
      hint: "suitable for children · drop 'which are'",
      answer: "The products suitable for children are on sale.",
      acceptedAnswers: ["The products suitable for children are on sale."],
    },
    {
      no: 8,
      source: "The man who is proud of his achievements gave a speech.",
      hint: "proud of his achievements · drop 'who is'",
      answer: "The man proud of his achievements gave a speech.",
      acceptedAnswers: ["The man proud of his achievements gave a speech."],
    },
    {
      no: 9,
      source: "The houses which are close to the beach are expensive.",
      hint: "close to the beach · drop 'which are'",
      answer: "The houses close to the beach are expensive.",
      acceptedAnswers: ["The houses close to the beach are expensive."],
    },
    {
      no: 10,
      source: "The students who are absent today must contact their teacher.",
      hint: "absent today · drop 'who are'",
      answer: "The students absent today must contact their teacher.",
      acceptedAnswers: [
        "The students absent today must contact their teacher.",
      ],
    },
    {
      no: 11,
      source:
        "The workers who are capable of handling this machine need training.",
      hint: "capable of handling this machine · drop 'who are'",
      answer:
        "The workers capable of handling this machine need training.",
      acceptedAnswers: [
        "The workers capable of handling this machine need training.",
      ],
    },
    {
      no: 12,
      source:
        "The information which is relevant to the topic should be included.",
      hint: "relevant to the topic · drop 'which is'",
      answer:
        "The information relevant to the topic should be included.",
      acceptedAnswers: [
        "The information relevant to the topic should be included.",
      ],
    },
    {
      no: 13,
      source:
        "The candidates who are eligible for the scholarship can apply.",
      hint: "eligible for the scholarship · drop 'who are'",
      answer:
        "The candidates eligible for the scholarship can apply.",
      acceptedAnswers: [
        "The candidates eligible for the scholarship can apply.",
      ],
    },
    {
      no: 14,
      source: "The people who are responsible for the event are meeting now.",
      hint: "responsible for the event · drop 'who are'",
      answer: "The people responsible for the event are meeting now.",
      acceptedAnswers: [
        "The people responsible for the event are meeting now.",
      ],
    },
    {
      no: 15,
      source: "The food which is rich in protein is good for your health.",
      hint: "rich in protein · drop 'which is'",
      answer: "The food rich in protein is good for your health.",
      acceptedAnswers: [
        "The food rich in protein is good for your health.",
      ],
    },
  ],
  prepositional: [
    {
      no: 1,
      source: "The woman who is in the kitchen is my mother.",
      hint: "in the kitchen · drop 'who is'",
      answer: "The woman in the kitchen is my mother.",
      acceptedAnswers: ["The woman in the kitchen is my mother."],
    },
    {
      no: 2,
      source: "The books which are on the shelf belong to me.",
      hint: "on the shelf · drop 'which are'",
      answer: "The books on the shelf belong to me.",
      acceptedAnswers: ["The books on the shelf belong to me."],
    },
    {
      no: 3,
      source:
        "The man who is in front of the building is our new manager.",
      hint: "in front of the building · drop 'who is'",
      answer: "The man in front of the building is our new manager.",
      acceptedAnswers: [
        "The man in front of the building is our new manager.",
      ],
    },
    {
      no: 4,
      source:
        "The students who are in the classroom are preparing for the exam.",
      hint: "in the classroom · drop 'who are'",
      answer:
        "The students in the classroom are preparing for the exam.",
      acceptedAnswers: [
        "The students in the classroom are preparing for the exam.",
      ],
    },
    {
      no: 5,
      source: "The cat which is under the table belongs to my sister.",
      hint: "under the table · drop 'which is'",
      answer: "The cat under the table belongs to my sister.",
      acceptedAnswers: ["The cat under the table belongs to my sister."],
    },
    {
      no: 6,
      source: "The boy who is with Anna is my cousin.",
      hint: "with Anna · drop 'who is'",
      answer: "The boy with Anna is my cousin.",
      acceptedAnswers: ["The boy with Anna is my cousin."],
    },
    {
      no: 7,
      source:
        "The documents which are in the blue folder are important.",
      hint: "in the blue folder · drop 'which are'",
      answer: "The documents in the blue folder are important.",
      acceptedAnswers: [
        "The documents in the blue folder are important.",
      ],
    },
    {
      no: 8,
      source:
        "The people who are at the bus stop are waiting for the bus.",
      hint: "at the bus stop · drop 'who are'",
      answer: "The people at the bus stop are waiting for the bus.",
      acceptedAnswers: [
        "The people at the bus stop are waiting for the bus.",
      ],
    },
    {
      no: 9,
      source: "The painting which is on the wall is very expensive.",
      hint: "on the wall · drop 'which is'",
      answer: "The painting on the wall is very expensive.",
      acceptedAnswers: ["The painting on the wall is very expensive."],
    },
    {
      no: 10,
      source: "The girl who is next to the window is my best friend.",
      hint: "next to the window · drop 'who is'",
      answer: "The girl next to the window is my best friend.",
      acceptedAnswers: ["The girl next to the window is my best friend."],
    },
    {
      no: 11,
      source: "The shoes which are under the bed are mine.",
      hint: "under the bed · drop 'which are'",
      answer: "The shoes under the bed are mine.",
      acceptedAnswers: ["The shoes under the bed are mine."],
    },
    {
      no: 12,
      source:
        "The restaurant which is near the university is very popular.",
      hint: "near the university · drop 'which is'",
      answer: "The restaurant near the university is very popular.",
      acceptedAnswers: [
        "The restaurant near the university is very popular.",
      ],
    },
    {
      no: 13,
      source: "The man who is behind the counter is the owner.",
      hint: "behind the counter · drop 'who is'",
      answer: "The man behind the counter is the owner.",
      acceptedAnswers: ["The man behind the counter is the owner."],
    },
    {
      no: 14,
      source: "The bags which are in the car belong to my parents.",
      hint: "in the car · drop 'which are'",
      answer: "The bags in the car belong to my parents.",
      acceptedAnswers: ["The bags in the car belong to my parents."],
    },
    {
      no: 15,
      source: "The woman who is at the entrance is the receptionist.",
      hint: "at the entrance · drop 'who is'",
      answer: "The woman at the entrance is the receptionist.",
      acceptedAnswers: [
        "The woman at the entrance is the receptionist.",
      ],
    },
  ],
  noun: [
    {
      no: 1,
      source: "Tom, who is my closest friend, lives in London.",
      hint: "Tom, my closest friend, lives in London.",
      answer: "Tom, my closest friend, lives in London.",
      acceptedAnswers: ["Tom, my closest friend, lives in London."],
    },
    {
      no: 2,
      source: "Mr. Brown, who is our English teacher, is very kind.",
      hint: "Mr. Brown, our English teacher, is very kind.",
      answer: "Mr. Brown, our English teacher, is very kind.",
      acceptedAnswers: ["Mr. Brown, our English teacher, is very kind."],
    },
    {
      no: 3,
      source: "Paris, which is the capital of France, is a beautiful city.",
      hint: "Paris, the capital of France, is a beautiful city.",
      answer: "Paris, the capital of France, is a beautiful city.",
      acceptedAnswers: [
        "Paris, the capital of France, is a beautiful city.",
      ],
    },
    {
      no: 4,
      source: "Anna, who is a talented singer, won the competition.",
      hint: "Anna, a talented singer, won the competition.",
      answer: "Anna, a talented singer, won the competition.",
      acceptedAnswers: ["Anna, a talented singer, won the competition."],
    },
    {
      no: 5,
      source: "My brother, who is a software engineer, works in Japan.",
      hint: "My brother, a software engineer, works in Japan.",
      answer: "My brother, a software engineer, works in Japan.",
      acceptedAnswers: [
        "My brother, a software engineer, works in Japan.",
      ],
    },
    {
      no: 6,
      source: "Shakespeare, who was a famous playwright, wrote many plays.",
      hint: "Shakespeare, a famous playwright, wrote many plays.",
      answer: "Shakespeare, a famous playwright, wrote many plays.",
      acceptedAnswers: [
        "Shakespeare, a famous playwright, wrote many plays.",
      ],
    },
    {
      no: 7,
      source:
        "The Nile, which is the longest river in Africa, flows through several countries.",
      hint: "The Nile, the longest river in Africa, ...",
      answer:
        "The Nile, the longest river in Africa, flows through several countries.",
      acceptedAnswers: [
        "The Nile, the longest river in Africa, flows through several countries.",
      ],
    },
    {
      no: 8,
      source: "Emma, who is the class monitor, is very responsible.",
      hint: "Emma, the class monitor, is very responsible.",
      answer: "Emma, the class monitor, is very responsible.",
      acceptedAnswers: [
        "Emma, the class monitor, is very responsible.",
      ],
    },
    {
      no: 9,
      source: "Dr. Smith, who is a well-known scientist, gave a lecture.",
      hint: "Dr. Smith, a well-known scientist, gave a lecture.",
      answer: "Dr. Smith, a well-known scientist, gave a lecture.",
      acceptedAnswers: [
        "Dr. Smith, a well-known scientist, gave a lecture.",
      ],
    },
    {
      no: 10,
      source: "Tokyo, which is the capital of Japan, is a modern city.",
      hint: "Tokyo, the capital of Japan, is a modern city.",
      answer: "Tokyo, the capital of Japan, is a modern city.",
      acceptedAnswers: [
        "Tokyo, the capital of Japan, is a modern city.",
      ],
    },
    {
      no: 11,
      source: "My father, who is an experienced teacher, enjoys reading.",
      hint: "My father, an experienced teacher, enjoys reading.",
      answer: "My father, an experienced teacher, enjoys reading.",
      acceptedAnswers: [
        "My father, an experienced teacher, enjoys reading.",
      ],
    },
    {
      no: 12,
      source:
        "Leonardo da Vinci, who was a great artist, painted the Mona Lisa.",
      hint: "Leonardo da Vinci, a great artist, painted the Mona Lisa.",
      answer:
        "Leonardo da Vinci, a great artist, painted the Mona Lisa.",
      acceptedAnswers: [
        "Leonardo da Vinci, a great artist, painted the Mona Lisa.",
      ],
    },
    {
      no: 13,
      source:
        "Mount Everest, which is the highest mountain in the world, attracts climbers.",
      hint: "Mount Everest, the highest mountain in the world, ...",
      answer:
        "Mount Everest, the highest mountain in the world, attracts climbers.",
      acceptedAnswers: [
        "Mount Everest, the highest mountain in the world, attracts climbers.",
      ],
    },
    {
      no: 14,
      source: "Lisa, who is my younger sister, loves painting.",
      hint: "Lisa, my younger sister, loves painting.",
      answer: "Lisa, my younger sister, loves painting.",
      acceptedAnswers: ["Lisa, my younger sister, loves painting."],
    },
    {
      no: 15,
      source: "Mr. Wilson, who is the school principal, gave a speech.",
      hint: "Mr. Wilson, the school principal, gave a speech.",
      answer: "Mr. Wilson, the school principal, gave a speech.",
      acceptedAnswers: [
        "Mr. Wilson, the school principal, gave a speech.",
      ],
    },
  ],
  mixed: [
    {
      no: 1,
      source: "The students who are interested in science should join the club.",
      hint: "Adjective phrase · drop 'who are'",
      answer: "The students interested in science should join the club.",
      acceptedAnswers: [
        "The students interested in science should join the club.",
      ],
      note: "Adjective phrase",
    },
    {
      no: 2,
      source: "The woman who is in the blue dress is my English teacher.",
      hint: "Prepositional phrase · drop 'who is'",
      answer: "The woman in the blue dress is my English teacher.",
      acceptedAnswers: [
        "The woman in the blue dress is my English teacher.",
      ],
      note: "Prepositional phrase",
    },
    {
      no: 3,
      source: "Mr. Brown, who is a famous architect, designed this building.",
      hint: "Noun phrase · drop 'who is'",
      answer: "Mr. Brown, a famous architect, designed this building.",
      acceptedAnswers: [
        "Mr. Brown, a famous architect, designed this building.",
      ],
      note: "Noun phrase",
    },
    {
      no: 4,
      source:
        "The documents which are on the manager's desk need to be signed.",
      hint: "Prepositional phrase · drop 'which are'",
      answer:
        "The documents on the manager's desk need to be signed.",
      acceptedAnswers: [
        "The documents on the manager's desk need to be signed.",
      ],
      note: "Prepositional phrase",
    },
    {
      no: 5,
      source:
        "The people who are responsible for this project will attend the meeting.",
      hint: "Adjective phrase · drop 'who are'",
      answer:
        "The people responsible for this project will attend the meeting.",
      acceptedAnswers: [
        "The people responsible for this project will attend the meeting.",
      ],
      note: "Adjective phrase",
    },
    {
      no: 6,
      source:
        "Tokyo, which is the capital of Japan, is a popular tourist destination.",
      hint: "Noun phrase · drop 'which is'",
      answer:
        "Tokyo, the capital of Japan, is a popular tourist destination.",
      acceptedAnswers: [
        "Tokyo, the capital of Japan, is a popular tourist destination.",
      ],
      note: "Noun phrase",
    },
    {
      no: 7,
      source: "The boy who is with my younger brother is my cousin.",
      hint: "Prepositional phrase · drop 'who is'",
      answer: "The boy with my younger brother is my cousin.",
      acceptedAnswers: [
        "The boy with my younger brother is my cousin.",
      ],
      note: "Prepositional phrase",
    },
    {
      no: 8,
      source:
        "The products which are available online are usually cheaper.",
      hint: "Adjective phrase · drop 'which are'",
      answer:
        "The products available online are usually cheaper.",
      acceptedAnswers: [
        "The products available online are usually cheaper.",
      ],
      note: "Adjective phrase",
    },
    {
      no: 9,
      source: "Lisa, who is my best friend, lives in Canada.",
      hint: "Noun phrase · drop 'who is'",
      answer: "Lisa, my best friend, lives in Canada.",
      acceptedAnswers: ["Lisa, my best friend, lives in Canada."],
      note: "Noun phrase",
    },
    {
      no: 10,
      source: "The man who is near the entrance is waiting for someone.",
      hint: "Prepositional phrase · drop 'who is'",
      answer: "The man near the entrance is waiting for someone.",
      acceptedAnswers: [
        "The man near the entrance is waiting for someone.",
      ],
      note: "Prepositional phrase",
    },
    {
      no: 11,
      source:
        "The employees who are familiar with this software can help us.",
      hint: "Adjective phrase · drop 'who are'",
      answer:
        "The employees familiar with this software can help us.",
      acceptedAnswers: [
        "The employees familiar with this software can help us.",
      ],
      note: "Adjective phrase",
    },
    {
      no: 12,
      source:
        "Oxford University, which is one of the oldest universities in the world, attracts many international students.",
      hint: "Noun phrase · drop 'which is'",
      answer:
        "Oxford University, one of the oldest universities in the world, attracts many international students.",
      acceptedAnswers: [
        "Oxford University, one of the oldest universities in the world, attracts many international students.",
      ],
      note: "Noun phrase",
    },
    {
      no: 13,
      source: "The keys which are under the sofa belong to my father.",
      hint: "Prepositional phrase · drop 'which are'",
      answer: "The keys under the sofa belong to my father.",
      acceptedAnswers: [
        "The keys under the sofa belong to my father.",
      ],
      note: "Prepositional phrase",
    },
    {
      no: 14,
      source:
        "The girl who is responsible for organizing the event is very friendly.",
      hint: "Adjective phrase · drop 'who is'",
      answer:
        "The girl responsible for organizing the event is very friendly.",
      acceptedAnswers: [
        "The girl responsible for organizing the event is very friendly.",
      ],
      note: "Adjective phrase",
    },
    {
      no: 15,
      source:
        "My uncle, who is a professional photographer, travels around the world.",
      hint: "Noun phrase · drop 'who is'",
      answer:
        "My uncle, a professional photographer, travels around the world.",
      acceptedAnswers: [
        "My uncle, a professional photographer, travels around the world.",
      ],
      note: "Noun phrase",
    },
    {
      no: 16,
      source: "The houses which are near the beach are very expensive.",
      hint: "Prepositional phrase · drop 'which are'",
      answer: "The houses near the beach are very expensive.",
      acceptedAnswers: [
        "The houses near the beach are very expensive.",
      ],
      note: "Prepositional phrase",
    },
    {
      no: 17,
      source: "The children who are afraid of dogs should stay inside.",
      hint: "Adjective phrase · drop 'who are'",
      answer: "The children afraid of dogs should stay inside.",
      acceptedAnswers: [
        "The children afraid of dogs should stay inside.",
      ],
      note: "Adjective phrase",
    },
    {
      no: 18,
      source:
        "Mount Fuji, which is a famous mountain in Japan, attracts many climbers.",
      hint: "Noun phrase · drop 'which is'",
      answer:
        "Mount Fuji, a famous mountain in Japan, attracts many climbers.",
      acceptedAnswers: [
        "Mount Fuji, a famous mountain in Japan, attracts many climbers.",
      ],
      note: "Noun phrase",
    },
    {
      no: 19,
      source: "The man who is behind the counter will help you.",
      hint: "Prepositional phrase · drop 'who is'",
      answer: "The man behind the counter will help you.",
      acceptedAnswers: [
        "The man behind the counter will help you.",
      ],
      note: "Prepositional phrase",
    },
    {
      no: 20,
      source:
        "The books which are suitable for beginners are on the top shelf.",
      hint: "Adjective phrase · drop 'which are'",
      answer:
        "The books suitable for beginners are on the top shelf.",
      acceptedAnswers: [
        "The books suitable for beginners are on the top shelf.",
      ],
      note: "Adjective phrase",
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

export default function PhraseReductionPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("adjective");
  const [inputs, setInputs] = useState<Record<TabKey, Record<number, string>>>({
    adjective: {},
    prepositional: {},
    noun: {},
    mixed: {},
  });
  const [hints, setHints] = useState<Record<TabKey, Record<number, boolean>>>({
    adjective: {},
    prepositional: {},
    noun: {},
    mixed: {},
  });
  const [submitted, setSubmitted] = useState<Record<TabKey, boolean>>({
    adjective: false,
    prepositional: false,
    noun: false,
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
              Reduced Phrase Clauses <span className="italic text-[#98302d]">Practice</span>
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
                  placeholder={`Rewrite using ${currentMeta.label.toLowerCase()}...`}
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