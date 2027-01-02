"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { lora, plusJakartaSans } from "@/lib/fonts";

type TabKey = "present" | "past" | "perfect" | "passive" | "mixed";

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
    key: "present",
    label: "Present participle",
    formula: "V-ing",
    description: "Active, ongoing or habitual relative clauses",
  },
  {
    key: "past",
    label: "Past participle",
    formula: "V3/ed",
    description: "Passive relative clauses (completed / general states)",
  },
  {
    key: "perfect",
    label: "Perfect participle",
    formula: "Having + V3",
    description: "Completed action prior to the main clause",
  },
  {
    key: "passive",
    label: "Passive participle",
    formula: "Being + V3",
    description: "Ongoing passive action in progress",
  },
  {
    key: "mixed",
    label: "Mixed review",
    formula: "4 forms",
    description: "Combined review across all 4 participle types",
  },
];

const DATA: Record<TabKey, Item[]> = {
  present: [
    {
      no: 1,
      source: "The boy who is playing football is my brother.",
      hint: "playing football · drop 'who is'",
      answer: "The boy playing football is my brother.",
      acceptedAnswers: ["The boy playing football is my brother."],
    },
    {
      no: 2,
      source: "The woman who works in the bank is my aunt.",
      hint: "working in the bank · works -> working",
      answer: "The woman working in the bank is my aunt.",
      acceptedAnswers: ["The woman working in the bank is my aunt."],
    },
    {
      no: 3,
      source: "The students who are studying in the classroom are very quiet.",
      hint: "studying in the classroom · drop 'who are'",
      answer: "The students studying in the classroom are very quiet.",
      acceptedAnswers: ["The students studying in the classroom are very quiet."],
    },
    {
      no: 4,
      source: "The man who drives that red car is my neighbor.",
      hint: "driving that red car · drives -> driving",
      answer: "The man driving that red car is my neighbor.",
      acceptedAnswers: ["The man driving that red car is my neighbor."],
    },
    {
      no: 5,
      source: "The girl who is talking to the teacher is my classmate.",
      hint: "talking to the teacher · drop 'who is'",
      answer: "The girl talking to the teacher is my classmate.",
      acceptedAnswers: ["The girl talking to the teacher is my classmate."],
    },
    {
      no: 6,
      source: "The people who live next door are very friendly.",
      hint: "living next door · live -> living",
      answer: "The people living next door are very friendly.",
      acceptedAnswers: ["The people living next door are very friendly."],
    },
    {
      no: 7,
      source: "The dog that is running in the garden belongs to my uncle.",
      hint: "running in the garden · drop 'that is'",
      answer: "The dog running in the garden belongs to my uncle.",
      acceptedAnswers: ["The dog running in the garden belongs to my uncle."],
    },
    {
      no: 8,
      source: "The woman who teaches us English is very kind.",
      hint: "teaching us English · teaches -> teaching",
      answer: "The woman teaching us English is very kind.",
      acceptedAnswers: ["The woman teaching us English is very kind."],
    },
    {
      no: 9,
      source: "The children who are playing in the park look happy.",
      hint: "playing in the park · drop 'who are'",
      answer: "The children playing in the park look happy.",
      acceptedAnswers: ["The children playing in the park look happy."],
    },
    {
      no: 10,
      source: "The man who is waiting for the bus is my father.",
      hint: "waiting for the bus · drop 'who is'",
      answer: "The man waiting for the bus is my father.",
      acceptedAnswers: ["The man waiting for the bus is my father."],
    },
    {
      no: 11,
      source: "The students who want to join the English club must register today.",
      hint: "wanting to join the English club · want -> wanting",
      answer: "The students wanting to join the English club must register today.",
      acceptedAnswers: [
        "The students wanting to join the English club must register today.",
      ],
    },
    {
      no: 12,
      source: "The woman who wears glasses is our new principal.",
      hint: "wearing glasses · wears -> wearing",
      answer: "The woman wearing glasses is our new principal.",
      acceptedAnswers: ["The woman wearing glasses is our new principal."],
    },
    {
      no: 13,
      source: "The people who work for this company are highly skilled.",
      hint: "working for this company · work -> working",
      answer: "The people working for this company are highly skilled.",
      acceptedAnswers: ["The people working for this company are highly skilled."],
    },
    {
      no: 14,
      source: "The boy who sits next to me is very intelligent.",
      hint: "sitting next to me · sits -> sitting",
      answer: "The boy sitting next to me is very intelligent.",
      acceptedAnswers: ["The boy sitting next to me is very intelligent."],
    },
    {
      no: 15,
      source: "The bird that sings every morning wakes me up.",
      hint: "singing every morning · sings -> singing",
      answer: "The bird singing every morning wakes me up.",
      acceptedAnswers: ["The bird singing every morning wakes me up."],
    },
  ],
  past: [
    {
      no: 1,
      source: "The book which was written by my teacher is interesting.",
      hint: "written by my teacher · drop 'which was'",
      answer: "The book written by my teacher is interesting.",
      acceptedAnswers: ["The book written by my teacher is interesting."],
    },
    {
      no: 2,
      source: "The house which was built in 2020 is very beautiful.",
      hint: "built in 2020 · drop 'which was'",
      answer: "The house built in 2020 is very beautiful.",
      acceptedAnswers: ["The house built in 2020 is very beautiful."],
    },
    {
      no: 3,
      source: "The pictures which were taken by my brother are amazing.",
      hint: "taken by my brother · drop 'which were'",
      answer: "The pictures taken by my brother are amazing.",
      acceptedAnswers: ["The pictures taken by my brother are amazing."],
    },
    {
      no: 4,
      source: "The car which was made in Japan belongs to my father.",
      hint: "made in Japan · drop 'which was'",
      answer: "The car made in Japan belongs to my father.",
      acceptedAnswers: ["The car made in Japan belongs to my father."],
    },
    {
      no: 5,
      source: "The products which are sold in this store are expensive.",
      hint: "sold in this store · drop 'which are'",
      answer: "The products sold in this store are expensive.",
      acceptedAnswers: ["The products sold in this store are expensive."],
    },
    {
      no: 6,
      source: "The letter which was sent yesterday has arrived.",
      hint: "sent yesterday · drop 'which was'",
      answer: "The letter sent yesterday has arrived.",
      acceptedAnswers: ["The letter sent yesterday has arrived."],
    },
    {
      no: 7,
      source: "The food which is prepared by the chef smells delicious.",
      hint: "prepared by the chef · drop 'which is'",
      answer: "The food prepared by the chef smells delicious.",
      acceptedAnswers: ["The food prepared by the chef smells delicious."],
    },
    {
      no: 8,
      source: "The students who were invited to the party are my classmates.",
      hint: "invited to the party · drop 'who were'",
      answer: "The students invited to the party are my classmates.",
      acceptedAnswers: ["The students invited to the party are my classmates."],
    },
    {
      no: 9,
      source: "The bridge which was designed by a famous architect is impressive.",
      hint: "designed by a famous architect · drop 'which was'",
      answer: "The bridge designed by a famous architect is impressive.",
      acceptedAnswers: [
        "The bridge designed by a famous architect is impressive.",
      ],
    },
    {
      no: 10,
      source: "The documents which were signed by the manager are important.",
      hint: "signed by the manager · drop 'which were'",
      answer: "The documents signed by the manager are important.",
      acceptedAnswers: [
        "The documents signed by the manager are important.",
      ],
    },
    {
      no: 11,
      source: "The song which was performed by the singer became popular.",
      hint: "performed by the singer · drop 'which was'",
      answer: "The song performed by the singer became popular.",
      acceptedAnswers: ["The song performed by the singer became popular."],
    },
    {
      no: 12,
      source: "The trees which were planted last year are growing well.",
      hint: "planted last year · drop 'which were'",
      answer: "The trees planted last year are growing well.",
      acceptedAnswers: ["The trees planted last year are growing well."],
    },
    {
      no: 13,
      source: "The language which is spoken in Brazil is Portuguese.",
      hint: "spoken in Brazil · drop 'which is'",
      answer: "The language spoken in Brazil is Portuguese.",
      acceptedAnswers: ["The language spoken in Brazil is Portuguese."],
    },
    {
      no: 14,
      source: "The cake which was made by my mother tastes delicious.",
      hint: "made by my mother · drop 'which was'",
      answer: "The cake made by my mother tastes delicious.",
      acceptedAnswers: ["The cake made by my mother tastes delicious."],
    },
    {
      no: 15,
      source: "The museum which was opened last month attracts many visitors.",
      hint: "opened last month · drop 'which was'",
      answer: "The museum opened last month attracts many visitors.",
      acceptedAnswers: [
        "The museum opened last month attracts many visitors.",
      ],
    },
  ],
  perfect: [
    {
      no: 1,
      source: "The man who had finished his work went home.",
      hint: "having finished his work",
      answer: "The man having finished his work went home.",
      acceptedAnswers: ["The man having finished his work went home."],
    },
    {
      no: 2,
      source: "The students who had completed the assignment left the classroom.",
      hint: "having completed the assignment",
      answer: "The students having completed the assignment left the classroom.",
      acceptedAnswers: [
        "The students having completed the assignment left the classroom.",
      ],
    },
    {
      no: 3,
      source: "The woman who had prepared dinner sat down to rest.",
      hint: "having prepared dinner",
      answer: "The woman having prepared dinner sat down to rest.",
      acceptedAnswers: ["The woman having prepared dinner sat down to rest."],
    },
    {
      no: 4,
      source: "The workers who had repaired the road went home.",
      hint: "having repaired the road",
      answer: "The workers having repaired the road went home.",
      acceptedAnswers: ["The workers having repaired the road went home."],
    },
    {
      no: 5,
      source: "The boy who had cleaned his room went out to play.",
      hint: "having cleaned his room",
      answer: "The boy having cleaned his room went out to play.",
      acceptedAnswers: ["The boy having cleaned his room went out to play."],
    },
    {
      no: 6,
      source: "The guests who had arrived early waited in the living room.",
      hint: "having arrived early",
      answer: "The guests having arrived early waited in the living room.",
      acceptedAnswers: [
        "The guests having arrived early waited in the living room.",
      ],
    },
    {
      no: 7,
      source: "The teacher who had checked the exams announced the results.",
      hint: "having checked the exams",
      answer: "The teacher having checked the exams announced the results.",
      acceptedAnswers: [
        "The teacher having checked the exams announced the results.",
      ],
    },
    {
      no: 8,
      source: "The employees who had attended the meeting returned to their offices.",
      hint: "having attended the meeting",
      answer:
        "The employees having attended the meeting returned to their offices.",
      acceptedAnswers: [
        "The employees having attended the meeting returned to their offices.",
      ],
    },
    {
      no: 9,
      source: "The girl who had finished her homework watched television.",
      hint: "having finished her homework",
      answer: "The girl having finished her homework watched television.",
      acceptedAnswers: [
        "The girl having finished her homework watched television.",
      ],
    },
    {
      no: 10,
      source: "The tourists who had visited the museum took a break.",
      hint: "having visited the museum",
      answer: "The tourists having visited the museum took a break.",
      acceptedAnswers: ["The tourists having visited the museum took a break."],
    },
    {
      no: 11,
      source: "The chef who had cooked the meal served the guests.",
      hint: "having cooked the meal",
      answer: "The chef having cooked the meal served the guests.",
      acceptedAnswers: ["The chef having cooked the meal served the guests."],
    },
    {
      no: 12,
      source: "The students who had passed the exam celebrated together.",
      hint: "having passed the exam",
      answer: "The students having passed the exam celebrated together.",
      acceptedAnswers: [
        "The students having passed the exam celebrated together.",
      ],
    },
    {
      no: 13,
      source: "The woman who had written the report submitted it to her manager.",
      hint: "having written the report",
      answer:
        "The woman having written the report submitted it to her manager.",
      acceptedAnswers: [
        "The woman having written the report submitted it to her manager.",
      ],
    },
    {
      no: 14,
      source: "The athletes who had completed the race received medals.",
      hint: "having completed the race",
      answer: "The athletes having completed the race received medals.",
      acceptedAnswers: [
        "The athletes having completed the race received medals.",
      ],
    },
    {
      no: 15,
      source: "The man who had repaired the computer tested it again.",
      hint: "having repaired the computer",
      answer: "The man having repaired the computer tested it again.",
      acceptedAnswers: [
        "The man having repaired the computer tested it again.",
      ],
    },
  ],
  passive: [
    {
      no: 1,
      source: "The house which is being built near my school is very large.",
      hint: "being built near my school · drop 'which is'",
      answer: "The house being built near my school is very large.",
      acceptedAnswers: [
        "The house being built near my school is very large.",
      ],
    },
    {
      no: 2,
      source: "The road which is being repaired is closed to traffic.",
      hint: "being repaired · drop 'which is'",
      answer: "The road being repaired is closed to traffic.",
      acceptedAnswers: ["The road being repaired is closed to traffic."],
    },
    {
      no: 3,
      source:
        "The documents which are being prepared by the staff are important.",
      hint: "being prepared by the staff · drop 'which are'",
      answer: "The documents being prepared by the staff are important.",
      acceptedAnswers: [
        "The documents being prepared by the staff are important.",
      ],
    },
    {
      no: 4,
      source: "The car which is being washed belongs to my father.",
      hint: "being washed · drop 'which is'",
      answer: "The car being washed belongs to my father.",
      acceptedAnswers: ["The car being washed belongs to my father."],
    },
    {
      no: 5,
      source:
        "The bridge which is being constructed will connect two cities.",
      hint: "being constructed · drop 'which is'",
      answer: "The bridge being constructed will connect two cities.",
      acceptedAnswers: [
        "The bridge being constructed will connect two cities.",
      ],
    },
    {
      no: 6,
      source: "The patient who is being treated by the doctor is my uncle.",
      hint: "being treated by the doctor · drop 'who is'",
      answer: "The patient being treated by the doctor is my uncle.",
      acceptedAnswers: [
        "The patient being treated by the doctor is my uncle.",
      ],
    },
    {
      no: 7,
      source: "The rooms which are being cleaned will be ready soon.",
      hint: "being cleaned · drop 'which are'",
      answer: "The rooms being cleaned will be ready soon.",
      acceptedAnswers: ["The rooms being cleaned will be ready soon."],
    },
    {
      no: 8,
      source:
        "The movie which is being filmed in this city looks interesting.",
      hint: "being filmed in this city · drop 'which is'",
      answer: "The movie being filmed in this city looks interesting.",
      acceptedAnswers: [
        "The movie being filmed in this city looks interesting.",
      ],
    },
    {
      no: 9,
      source:
        "The trees which are being planted will make the park greener.",
      hint: "being planted · drop 'which are'",
      answer: "The trees being planted will make the park greener.",
      acceptedAnswers: [
        "The trees being planted will make the park greener.",
      ],
    },
    {
      no: 10,
      source: "The problem which is being discussed is very serious.",
      hint: "being discussed · drop 'which is'",
      answer: "The problem being discussed is very serious.",
      acceptedAnswers: ["The problem being discussed is very serious."],
    },
    {
      no: 11,
      source: "The computers which are being installed are brand new.",
      hint: "being installed · drop 'which are'",
      answer: "The computers being installed are brand new.",
      acceptedAnswers: ["The computers being installed are brand new."],
    },
    {
      no: 12,
      source:
        "The building which is being renovated will become a hotel.",
      hint: "being renovated · drop 'which is'",
      answer: "The building being renovated will become a hotel.",
      acceptedAnswers: [
        "The building being renovated will become a hotel.",
      ],
    },
    {
      no: 13,
      source: "The meals which are being prepared smell delicious.",
      hint: "being prepared · drop 'which are'",
      answer: "The meals being prepared smell delicious.",
      acceptedAnswers: ["The meals being prepared smell delicious."],
    },
    {
      no: 14,
      source: "The letter which is being written by Anna is for her mother.",
      hint: "being written by Anna · drop 'which is'",
      answer: "The letter being written by Anna is for her mother.",
      acceptedAnswers: [
        "The letter being written by Anna is for her mother.",
      ],
    },
    {
      no: 15,
      source:
        "The products which are being tested will be released next month.",
      hint: "being tested · drop 'which are'",
      answer: "The products being tested will be released next month.",
      acceptedAnswers: [
        "The products being tested will be released next month.",
      ],
    },
  ],
  mixed: [
    {
      no: 1,
      source: "The girl who is standing near the window is my sister.",
      hint: "Present participle (V-ing) · active & ongoing",
      answer: "The girl standing near the window is my sister.",
      acceptedAnswers: ["The girl standing near the window is my sister."],
      note: "Present participle: V-ing",
    },
    {
      no: 2,
      source: "The book which was written by J.K. Rowling became a bestseller.",
      hint: "Past participle (V3/ed) · passive",
      answer: "The book written by J.K. Rowling became a bestseller.",
      acceptedAnswers: [
        "The book written by J.K. Rowling became a bestseller.",
      ],
      note: "Past participle: V3/ed",
    },
    {
      no: 3,
      source:
        "The house which is being built next to the school will have three floors.",
      hint: "Passive participle (Being + V3) · passive in progress",
      answer:
        "The house being built next to the school will have three floors.",
      acceptedAnswers: [
        "The house being built next to the school will have three floors.",
      ],
      note: "Passive participle: Being + V3",
    },
    {
      no: 4,
      source: "The man who works in the hospital is my uncle.",
      hint: "Present participle (V-ing) · active",
      answer: "The man working in the hospital is my uncle.",
      acceptedAnswers: ["The man working in the hospital is my uncle."],
      note: "Present participle: V-ing",
    },
    {
      no: 5,
      source: "The bridge which was damaged by the storm has been repaired.",
      hint: "Past participle (V3/ed) · passive",
      answer: "The bridge damaged by the storm has been repaired.",
      acceptedAnswers: [
        "The bridge damaged by the storm has been repaired.",
      ],
      note: "Past participle: V3/ed",
    },
    {
      no: 6,
      source:
        "The students who are studying in the library are preparing for their exams.",
      hint: "Present participle (V-ing) · active & ongoing",
      answer:
        "The students studying in the library are preparing for their exams.",
      acceptedAnswers: [
        "The students studying in the library are preparing for their exams.",
      ],
      note: "Present participle: V-ing",
    },
    {
      no: 7,
      source:
        "The car which is being repaired by the mechanic belongs to my father.",
      hint: "Passive participle (Being + V3) · passive in progress",
      answer:
        "The car being repaired by the mechanic belongs to my father.",
      acceptedAnswers: [
        "The car being repaired by the mechanic belongs to my father.",
      ],
      note: "Passive participle: Being + V3",
    },
    {
      no: 8,
      source:
        "The documents which were signed by the director are on the table.",
      hint: "Past participle (V3/ed) · passive",
      answer: "The documents signed by the director are on the table.",
      acceptedAnswers: [
        "The documents signed by the director are on the table.",
      ],
      note: "Past participle: V3/ed",
    },
    {
      no: 9,
      source: "The woman who teaches us English is very kind.",
      hint: "Present participle (V-ing) · active",
      answer: "The woman teaching us English is very kind.",
      acceptedAnswers: ["The woman teaching us English is very kind."],
      note: "Present participle: V-ing",
    },
    {
      no: 10,
      source:
        "The road which is being widened will reduce traffic congestion.",
      hint: "Passive participle (Being + V3) · passive in progress",
      answer: "The road being widened will reduce traffic congestion.",
      acceptedAnswers: [
        "The road being widened will reduce traffic congestion.",
      ],
      note: "Passive participle: Being + V3",
    },
    {
      no: 11,
      source:
        "The paintings which were created by local artists are displayed in the museum.",
      hint: "Past participle (V3/ed) · passive",
      answer:
        "The paintings created by local artists are displayed in the museum.",
      acceptedAnswers: [
        "The paintings created by local artists are displayed in the museum.",
      ],
      note: "Past participle: V3/ed",
    },
    {
      no: 12,
      source: "The boy who is playing basketball is my classmate.",
      hint: "Present participle (V-ing) · active & ongoing",
      answer: "The boy playing basketball is my classmate.",
      acceptedAnswers: ["The boy playing basketball is my classmate."],
      note: "Present participle: V-ing",
    },
    {
      no: 13,
      source:
        "The products which are manufactured in this factory are exported to Japan.",
      hint: "Past participle (V3/ed) · passive",
      answer:
        "The products manufactured in this factory are exported to Japan.",
      acceptedAnswers: [
        "The products manufactured in this factory are exported to Japan.",
      ],
      note: "Past participle: V3/ed",
    },
    {
      no: 14,
      source:
        "The workers who are building the new hospital come from different provinces.",
      hint: "Present participle (V-ing) · active & ongoing",
      answer:
        "The workers building the new hospital come from different provinces.",
      acceptedAnswers: [
        "The workers building the new hospital come from different provinces.",
      ],
      note: "Present participle: V-ing",
    },
    {
      no: 15,
      source:
        "The man who had finished his presentation answered all the questions.",
      hint: "Perfect participle (Having + V3) · prior completed action",
      answer:
        "The man having finished his presentation answered all the questions.",
      acceptedAnswers: [
        "The man having finished his presentation answered all the questions.",
      ],
      note: "Perfect participle: Having + V3",
    },
    {
      no: 16,
      source:
        "The students who were selected for the competition will receive scholarships.",
      hint: "Past participle (V3/ed) · passive",
      answer:
        "The students selected for the competition will receive scholarships.",
      acceptedAnswers: [
        "The students selected for the competition will receive scholarships.",
      ],
      note: "Past participle: V3/ed",
    },
    {
      no: 17,
      source: "The building which is being renovated will reopen next month.",
      hint: "Passive participle (Being + V3) · passive in progress",
      answer: "The building being renovated will reopen next month.",
      acceptedAnswers: [
        "The building being renovated will reopen next month.",
      ],
      note: "Passive participle: Being + V3",
    },
    {
      no: 18,
      source: "The woman who is talking to the principal is my mother.",
      hint: "Present participle (V-ing) · active & ongoing",
      answer: "The woman talking to the principal is my mother.",
      acceptedAnswers: ["The woman talking to the principal is my mother."],
      note: "Present participle: V-ing",
    },
    {
      no: 19,
      source:
        "The scientist who had completed the experiment published his findings.",
      hint: "Perfect participle (Having + V3) · prior completed action",
      answer:
        "The scientist having completed the experiment published his findings.",
      acceptedAnswers: [
        "The scientist having completed the experiment published his findings.",
      ],
      note: "Perfect participle: Having + V3",
    },
    {
      no: 20,
      source: "The letters which were sent yesterday have not arrived yet.",
      hint: "Past participle (V3/ed) · passive",
      answer: "The letters sent yesterday have not arrived yet.",
      acceptedAnswers: [
        "The letters sent yesterday have not arrived yet.",
      ],
      note: "Past participle: V3/ed",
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

export default function ParticipleClausesPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("present");
  const [inputs, setInputs] = useState<Record<TabKey, Record<number, string>>>({
    present: {},
    past: {},
    perfect: {},
    passive: {},
    mixed: {},
  });
  const [hints, setHints] = useState<Record<TabKey, Record<number, boolean>>>({
    present: {},
    past: {},
    perfect: {},
    passive: {},
    mixed: {},
  });
  const [submitted, setSubmitted] = useState<Record<TabKey, boolean>>({
    present: false,
    past: false,
    perfect: false,
    passive: false,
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

  const handleSelectTab = (key: TabKey) => {
    setActiveTab(key);
  };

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
              Participle Clauses <span className="italic text-[#98302d]">Practice</span>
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

        {/* 5 Tabs */}
        <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {TABS.map((tab) => {
            const active = tab.key === activeTab;
            const total = DATA[tab.key].length;
            const tabDone = DATA[tab.key].filter(
              (it) => (inputs[tab.key][it.no] ?? "").trim().length > 0
            ).length;
            const isDoneSub = submitted[tab.key];
            const tabScore = isDoneSub
              ? DATA[tab.key].reduce(
                  (acc, it) => acc + (isCorrect(inputs[tab.key][it.no] ?? "", it) ? 1 : 0),
                  0
                )
              : null;

            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => handleSelectTab(tab.key)}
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
                        active ? "bg-white/20 text-white" : "bg-[#fbf7f0] text-[#98302d]"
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
                    <span className="font-semibold text-[#98302d]">Hint:</span> {it.hint}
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
                    <p className="font-semibold text-[#141414]">Answer: {it.answer}</p>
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