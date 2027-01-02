"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { lora, plusJakartaSans } from "@/lib/fonts";

type OmitDecision = "can" | "cannot";

type CombineItem = {
  no: number;
  pair: [string, string];
  hint: string;
  answer: string;
  acceptedAnswers: string[];
  decision: OmitDecision;
  omittableWord?: string;
  explanation: string;
};

type SingleItem = {
  no: number;
  tokens: string[];
  omitIndices: number[];
  candidateIndices: number[];
  resultPreview: string;
  explanation: string;
};

const PART1_COMBINE: CombineItem[] = [
  {
    no: 1,
    pair: ["I know a boy.", "He is very good at Japanese."],
    hint: "who (subject) · cannot omit",
    answer: "I know a boy who is very good at Japanese.",
    acceptedAnswers: ["I know a boy who is very good at Japanese."],
    decision: "cannot",
    explanation: 'Combine with "who". Cannot omit because "who" is the subject of "is".',
  },
  {
    no: 2,
    pair: ["The book is very interesting.", "I bought it yesterday."],
    hint: "which / that (object) · can omit",
    answer: "The book which I bought yesterday is very interesting.",
    acceptedAnswers: [
      "The book which I bought yesterday is very interesting.",
      "The book that I bought yesterday is very interesting.",
      "The book I bought yesterday is very interesting.",
    ],
    decision: "can",
    omittableWord: "which / that",
    explanation: 'Replaces "it" (object of "bought"), so it can be omitted.',
  },
  {
    no: 3,
    pair: ["The man is my teacher.", "He lives next door."],
    hint: "who (subject) · cannot omit",
    answer: "The man who lives next door is my teacher.",
    acceptedAnswers: [
      "The man who lives next door is my teacher.",
      "The man that lives next door is my teacher.",
    ],
    decision: "cannot",
    explanation: 'Cannot omit "who" because it is the subject of "lives".',
  },
  {
    no: 4,
    pair: ["I visited a city.", "The city was very beautiful."],
    hint: "which / that (subject) · cannot omit",
    answer: "I visited a city which was very beautiful.",
    acceptedAnswers: [
      "I visited a city which was very beautiful.",
      "I visited a city that was very beautiful.",
    ],
    decision: "cannot",
    explanation: 'Cannot omit "which/that" because it is the subject of "was".',
  },
  {
    no: 5,
    pair: ["She has a dog.", "The dog has a long tail."],
    hint: "which / that (subject) · cannot omit",
    answer: "She has a dog which has a long tail.",
    acceptedAnswers: [
      "She has a dog which has a long tail.",
      "She has a dog that has a long tail.",
    ],
    decision: "cannot",
    explanation: 'Cannot omit "which/that" because it is the subject of "has".',
  },
  {
    no: 6,
    pair: ["The movie was exciting.", "We watched it last night."],
    hint: "which / that (object) · can omit",
    answer: "The movie which we watched last night was exciting.",
    acceptedAnswers: [
      "The movie which we watched last night was exciting.",
      "The movie that we watched last night was exciting.",
      "The movie we watched last night was exciting.",
    ],
    decision: "can",
    omittableWord: "which / that",
    explanation: 'Replaces "it" (object of "watched"), so it can be omitted.',
  },
  {
    no: 7,
    pair: ["I met a woman.", "Her son is a famous actor."],
    hint: "whose (possession) · cannot omit",
    answer: "I met a woman whose son is a famous actor.",
    acceptedAnswers: ["I met a woman whose son is a famous actor."],
    decision: "cannot",
    explanation: 'Possessive "whose" can never be omitted.',
  },
  {
    no: 8,
    pair: ["This is the house.", "I was born in this house."],
    hint: "which / that ... in · can omit",
    answer: "This is the house which I was born in.",
    acceptedAnswers: [
      "This is the house which I was born in.",
      "This is the house that I was born in.",
      "This is the house I was born in.",
    ],
    decision: "can",
    omittableWord: "which / that",
    explanation: 'Can omit the relative pronoun when keeping "in" at the end.',
  },
  {
    no: 9,
    pair: ["I remember the day.", "We first met on that day."],
    hint: "which / that ... on · can omit",
    answer: "I remember the day which we first met on.",
    acceptedAnswers: [
      "I remember the day which we first met on.",
      "I remember the day that we first met on.",
      "I remember the day we first met on.",
    ],
    decision: "can",
    omittableWord: "which / that",
    explanation: 'In the stranded-preposition form ("met on"), the pronoun can be omitted.',
  },
  {
    no: 10,
    pair: ["The boy won the competition.", "He is my best friend."],
    hint: "who (subject) · cannot omit",
    answer: "The boy who is my best friend won the competition.",
    acceptedAnswers: [
      "The boy who is my best friend won the competition.",
      "The boy that is my best friend won the competition.",
    ],
    decision: "cannot",
    explanation: 'Cannot omit "who" because it is the subject of "is".',
  },
  {
    no: 11,
    pair: ["She bought a laptop.", "It was very expensive."],
    hint: "which / that (subject) · cannot omit",
    answer: "She bought a laptop which was very expensive.",
    acceptedAnswers: [
      "She bought a laptop which was very expensive.",
      "She bought a laptop that was very expensive.",
    ],
    decision: "cannot",
    explanation: 'Cannot omit "which/that" because it is the subject of "was".',
  },
  {
    no: 12,
    pair: ["The teacher helped me.", "I really like the teacher."],
    hint: "whom / who / that (object) · can omit",
    answer: "The teacher whom I really like helped me.",
    acceptedAnswers: [
      "The teacher whom I really like helped me.",
      "The teacher who I really like helped me.",
      "The teacher that I really like helped me.",
      "The teacher I really like helped me.",
    ],
    decision: "can",
    omittableWord: "whom / who / that",
    explanation: 'Object of "like", so it can be omitted.',
  },
  {
    no: 13,
    pair: ["I have a friend.", "His father works for Google."],
    hint: "whose (possession) · cannot omit",
    answer: "I have a friend whose father works for Google.",
    acceptedAnswers: ["I have a friend whose father works for Google."],
    decision: "cannot",
    explanation: 'Possessive "whose" cannot be omitted.',
  },
  {
    no: 14,
    pair: ["This is the restaurant.", "We had dinner there last night."],
    hint: "where / which ... at · check omission",
    answer: "This is the restaurant where we had dinner last night.",
    acceptedAnswers: [
      "This is the restaurant where we had dinner last night.",
      "This is the restaurant which we had dinner at last night.",
      "This is the restaurant that we had dinner at last night.",
      "This is the restaurant we had dinner last night.",
      "This is the restaurant we had dinner at last night.",
    ],
    decision: "can",
    omittableWord: "which / that (in stranded-prep form)",
    explanation:
      'In the key, this is marked "Can omit" (note: "where" itself cannot be dropped, only "which/that" with a stranded preposition).',
  },
  {
    no: 15,
    pair: ["I will never forget the moment.", "I received the news at that moment."],
    hint: "which / that ... at · can omit",
    answer: "I will never forget the moment which I received the news at.",
    acceptedAnswers: [
      "I will never forget the moment which I received the news at.",
      "I will never forget the moment that I received the news at.",
      "I will never forget the moment I received the news at.",
    ],
    decision: "can",
    omittableWord: "which / that",
    explanation: 'Can omit the pronoun when keeping "at" at the end.',
  },
];

const PART2_SINGLE: SingleItem[] = [
  {
    no: 16,
    tokens: ["The", "book", "that", "I", "bought", "yesterday", "is", "interesting."],
    omitIndices: [2],
    candidateIndices: [2],
    resultPreview: "The book I bought yesterday is interesting.",
    explanation: 'Can omit "that" (object of "bought").',
  },
  {
    no: 17,
    tokens: ["The", "woman", "who", "lives", "next", "door", "is", "a", "doctor."],
    omitIndices: [],
    candidateIndices: [2],
    resultPreview: "The woman who lives next door is a doctor.",
    explanation: 'Cannot omit "who" (subject of "lives").',
  },
  {
    no: 18,
    tokens: ["The", "movie", "which", "we", "watched", "last", "night", "was", "great."],
    omitIndices: [2],
    candidateIndices: [2],
    resultPreview: "The movie we watched last night was great.",
    explanation: 'Can omit "which" (object of "watched").',
  },
  {
    no: 19,
    tokens: ["The", "boy", "who", "won", "the", "competition", "is", "my", "brother."],
    omitIndices: [],
    candidateIndices: [2],
    resultPreview: "The boy who won the competition is my brother.",
    explanation: 'Cannot omit "who" (subject of "won").',
  },
  {
    no: 20,
    tokens: ["The", "teacher", "who", "teaches", "us", "English", "is", "very", "friendly."],
    omitIndices: [],
    candidateIndices: [2],
    resultPreview: "The teacher who teaches us English is very friendly.",
    explanation: 'Cannot omit "who" (subject of "teaches").',
  },
  {
    no: 21,
    tokens: ["The", "cake", "that", "she", "made", "was", "delicious."],
    omitIndices: [2],
    candidateIndices: [2],
    resultPreview: "The cake she made was delicious.",
    explanation: 'Can omit "that" (object of "made").',
  },
  {
    no: 22,
    tokens: ["The", "car", "which", "my", "father", "bought", "is", "very", "expensive."],
    omitIndices: [2],
    candidateIndices: [2],
    resultPreview: "The car my father bought is very expensive.",
    explanation: 'Can omit "which" (object of "bought").',
  },
  {
    no: 23,
    tokens: ["The", "girl", "who", "is", "wearing", "a", "red", "dress", "is", "my", "sister."],
    omitIndices: [],
    candidateIndices: [2],
    resultPreview: "The girl who is wearing a red dress is my sister.",
    explanation: 'Cannot omit "who" (subject of "is wearing").',
  },
  {
    no: 24,
    tokens: ["The", "house", "that", "they", "built", "is", "beautiful."],
    omitIndices: [2],
    candidateIndices: [2],
    resultPreview: "The house they built is beautiful.",
    explanation: 'Can omit "that" (object of "built").',
  },
  {
    no: 25,
    tokens: ["The", "man", "who", "called", "you", "yesterday", "is", "my", "uncle."],
    omitIndices: [],
    candidateIndices: [2],
    resultPreview: "The man who called you yesterday is my uncle.",
    explanation: 'Cannot omit "who" (subject of "called").',
  },
  {
    no: 26,
    tokens: ["The", "song", "which", "I", "listened", "to", "this", "morning", "is", "beautiful."],
    omitIndices: [2],
    candidateIndices: [2],
    resultPreview: "The song I listened to this morning is beautiful.",
    explanation: 'Can omit "which" (object of preposition "to").',
  },
  {
    no: 27,
    tokens: ["The", "students", "who", "study", "hard", "usually", "get", "good", "grades."],
    omitIndices: [],
    candidateIndices: [2],
    resultPreview: "The students who study hard usually get good grades.",
    explanation: 'Cannot omit "who" (subject of "study").',
  },
  {
    no: 28,
    tokens: ["The", "computer", "that", "I", "use", "at", "work", "is", "very", "old."],
    omitIndices: [2],
    candidateIndices: [2],
    resultPreview: "The computer I use at work is very old.",
    explanation: 'Can omit "that" (object of "use").',
  },
  {
    no: 29,
    tokens: ["The", "restaurant", "that", "we", "visited", "last", "week", "was", "excellent."],
    omitIndices: [2],
    candidateIndices: [2],
    resultPreview: "The restaurant we visited last week was excellent.",
    explanation: 'Can omit "that" (object of "visited").',
  },
  {
    no: 30,
    tokens: ["The", "dog", "which", "is", "sleeping", "under", "the", "table", "is", "mine."],
    omitIndices: [],
    candidateIndices: [2],
    resultPreview: "The dog which is sleeping under the table is mine.",
    explanation: 'Cannot omit "which" (subject of "is sleeping").',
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

function isCombineTextCorrect(userInput: string, item: CombineItem) {
  const u = norm(userInput);
  if (!u) return false;
  return [item.answer, ...item.acceptedAnswers].some((ans) => u === norm(ans));
}

function arraysEqual(a: number[], b: number[]) {
  if (a.length !== b.length) return false;
  return a.every((v, i) => v === b[i]);
}

function isSingleCorrect(item: SingleItem, omitted: number[] = []) {
  return arraysEqual([...omitted].sort((a, b) => a - b), item.omitIndices);
}

export default function OmissionPage() {
  // Part 1 states
  const [combineInputs, setCombineInputs] = useState<Record<number, string>>({});
  const [combineDecisions, setCombineDecisions] = useState<Record<number, OmitDecision>>({});
  const [showHints, setShowHints] = useState<Record<number, boolean>>({});

  // Part 2 states
  const [omittedMap, setOmittedMap] = useState<Record<number, number[]>>({});

  const [submitted, setSubmitted] = useState(false);

  const part1Filled = useMemo(
    () =>
      PART1_COMBINE.filter(
        (it) => (combineInputs[it.no] ?? "").trim().length > 0 && Boolean(combineDecisions[it.no])
      ).length,
    [combineInputs, combineDecisions]
  );

  const part2OmittedCount = useMemo(
    () => PART2_SINGLE.filter((it) => (omittedMap[it.no] ?? []).length > 0).length,
    [omittedMap]
  );

  const { part1Score, part2Score } = useMemo(() => {
    if (!submitted) return { part1Score: 0, part2Score: 0 };
    const p1 = PART1_COMBINE.reduce((acc, it) => {
      const textOk = isCombineTextCorrect(combineInputs[it.no] ?? "", it);
      const decOk = combineDecisions[it.no] === it.decision;
      return acc + (textOk && decOk ? 1 : 0);
    }, 0);
    const p2 = PART2_SINGLE.reduce(
      (acc, it) => acc + (isSingleCorrect(it, omittedMap[it.no]) ? 1 : 0),
      0
    );
    return { part1Score: p1, part2Score: p2 };
  }, [submitted, combineInputs, combineDecisions, omittedMap]);

  const totalScore = part1Score + part2Score;
  const totalItems = PART1_COMBINE.length + PART2_SINGLE.length;

  const toggleToken = (no: number, idx: number) => {
    if (submitted) return;
    setOmittedMap((prev) => {
      const current = prev[no] ?? [];
      const next = current.includes(idx)
        ? current.filter((i) => i !== idx)
        : [...current, idx];
      return { ...prev, [no]: next };
    });
  };

  const handleReset = () => {
    setCombineInputs({});
    setCombineDecisions({});
    setShowHints({});
    setOmittedMap({});
    setSubmitted(false);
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
              Omission of Pronouns —{" "}
              <span className="italic text-[#98302d]">Combine &amp; Omit</span>
            </h1>
            <p className="mt-1 text-xs font-semibold text-[#525252]">
              Part 1: Combine into defining relative clauses + decide Can/Cannot omit · Part 2: Tap pronoun to omit
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full border border-black/10 bg-white px-3.5 py-1.5">
              Part 1: {part1Filled}/{PART1_COMBINE.length}
            </span>
            <span className="rounded-full border border-black/10 bg-white px-3.5 py-1.5">
              Part 2: {part2OmittedCount} omitted
            </span>
            {submitted && (
              <span className="rounded-full bg-[#98302d] px-3.5 py-1.5 text-white">
                Score: {totalScore}/{totalItems}
              </span>
            )}
          </div>
        </div>

        {/* PART 1: Combine + Decide */}
        <section className="mt-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className={`${lora.className} text-xl font-medium`}>
              Part 1 — Combine &amp; Check Omission (1–15)
            </h2>
            {submitted && (
              <span className="text-xs font-semibold text-[#98302d]">
                {part1Score}/{PART1_COMBINE.length}
              </span>
            )}
          </div>

          {PART1_COMBINE.map((it) => {
            const inputVal = combineInputs[it.no] ?? "";
            const decVal = combineDecisions[it.no];
            const textOk = submitted && isCombineTextCorrect(inputVal, it);
            const decOk = submitted && decVal === it.decision;
            const ok = submitted && textOk && decOk;

            const cardClass = !submitted
              ? "border-black/10 bg-white"
              : ok
              ? "border-emerald-300 bg-emerald-50/40"
              : "border-red-300 bg-red-50/40";

            return (
              <div
                key={it.no}
                className={`rounded-2xl border p-5 space-y-3 transition-colors ${cardClass}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#98302d]">#{it.no}</span>
                    {submitted && (
                      <>
                        <span
                          className={`rounded-full px-2 py-0.5 font-semibold ${
                            textOk
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          Sentence {textOk ? "✓" : "✗"}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 font-semibold ${
                            decOk
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          Omission {decOk ? "✓" : "✗"}
                        </span>
                      </>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowHints((p) => ({ ...p, [it.no]: !p[it.no] }))}
                      className="font-semibold text-[#525252] hover:text-[#98302d]"
                    >
                      {showHints[it.no] ? "Hide hint" : "Hint"}
                    </button>

                    <div className="flex rounded-full border border-black/10 bg-[#fbf7f0] p-0.5">
                      {(["can", "cannot"] as const).map((opt) => {
                        const active = decVal === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={submitted}
                            onClick={() =>
                              setCombineDecisions((p) => ({ ...p, [it.no]: opt }))
                            }
                            className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors disabled:cursor-default ${
                              active
                                ? "bg-[#98302d] text-white"
                                : "text-[#525252] hover:text-[#141414]"
                            }`}
                          >
                            {opt === "can" ? "Can omit" : "Cannot omit"}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="space-y-0.5 text-sm font-medium">
                  <p>{it.pair[0]}</p>
                  <p className="text-[#525252]">{it.pair[1]}</p>
                </div>

                <input
                  type="text"
                  disabled={submitted}
                  value={inputVal}
                  onChange={(e) =>
                    setCombineInputs((p) => ({ ...p, [it.no]: e.target.value }))
                  }
                  placeholder="Combine into one sentence with a relative clause..."
                  className="w-full rounded-xl border border-black/15 bg-[#fbf7f0] px-4 py-2.5 text-sm focus:border-[#98302d] focus:bg-white focus:outline-none disabled:cursor-default"
                />

                {showHints[it.no] && (
                  <p className="rounded-xl bg-[#fbf7f0] px-3.5 py-2 text-xs text-[#525252]">
                    <span className="font-semibold text-[#98302d]">Hint:</span> {it.hint}
                  </p>
                )}

                {submitted && (
                  <div className="rounded-xl border border-black/10 bg-white/85 p-3.5 text-xs space-y-1">
                    <p className="font-semibold text-[#141414]">
                      Model: <span className="text-[#98302d]">{it.answer}</span>
                      <span className="mx-2 text-black/20">|</span>
                      <span>
                        {it.decision === "can" ? "Can omit" : "Cannot omit"}
                        {it.omittableWord ? ` (${it.omittableWord})` : ""}
                      </span>
                    </p>
                    <p className="text-[#525252] leading-relaxed">{it.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </section>

        {/* PART 2: Single sentences — Tap to omit */}
        <section className="mt-12 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className={`${lora.className} text-xl font-medium`}>
              Part 2 — Omit Only (16–30)
            </h2>
            {submitted && (
              <span className="text-xs font-semibold text-[#98302d]">
                {part2Score}/{PART2_SINGLE.length}
              </span>
            )}
          </div>

          {PART2_SINGLE.map((it) => {
            const omitted = omittedMap[it.no] ?? [];
            const ok = submitted && isSingleCorrect(it, omitted);

            const cardClass = !submitted
              ? "border-black/10 bg-white"
              : ok
              ? "border-emerald-300 bg-emerald-50/40"
              : "border-red-300 bg-red-50/40";

            const previewTokens = it.tokens.filter((_, idx) => !omitted.includes(idx));

            return (
              <div
                key={it.no}
                className={`rounded-2xl border p-5 space-y-3 transition-colors ${cardClass}`}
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

                  {omitted.length > 0 && !submitted && (
                    <button
                      type="button"
                      onClick={() =>
                        setOmittedMap((prev) => {
                          const next = { ...prev };
                          delete next[it.no];
                          return next;
                        })
                      }
                      className="text-xs font-medium text-[#525252] hover:text-[#98302d]"
                    >
                      Restore
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-1.5 leading-relaxed">
                  {it.tokens.map((tok, idx) => {
                    const isOmitted = omitted.includes(idx);
                    const isCandidate = it.candidateIndices.includes(idx);
                    const shouldBeOmitted = it.omitIndices.includes(idx);

                    let tokClass = "text-[#141414] hover:bg-black/5";
                    if (isCandidate && !submitted) {
                      tokClass = isOmitted
                        ? "bg-[#98302d]/15 text-[#98302d] line-through decoration-2 ring-1 ring-[#98302d]/40"
                        : "bg-[#fbf7f0] text-[#98302d] ring-1 ring-[#98302d]/30 hover:bg-[#98302d]/10";
                    } else if (submitted && shouldBeOmitted) {
                      tokClass = isOmitted
                        ? "bg-emerald-100 text-emerald-900 line-through decoration-2"
                        : "bg-amber-100 text-amber-900 ring-1 ring-amber-400";
                    } else if (isOmitted) {
                      tokClass = "bg-red-100 text-red-900 line-through decoration-2";
                    }

                    return (
                      <button
                        key={`${it.no}-${idx}`}
                        type="button"
                        disabled={submitted}
                        onClick={() => toggleToken(it.no, idx)}
                        className={`rounded-md px-1.5 py-0.5 text-sm sm:text-base transition-all disabled:cursor-default ${tokClass}`}
                      >
                        {tok}
                      </button>
                    );
                  })}
                </div>

                <p className="text-xs text-[#525252]">
                  <span className="font-semibold text-[#141414]">Result:</span>{" "}
                  {previewTokens.join(" ")}
                </p>

                {submitted && (
                  <div className="rounded-xl border border-black/10 bg-white/85 p-3.5 text-xs space-y-1">
                    <p className="font-semibold text-[#141414]">
                      Key:{" "}
                      <span className="text-[#98302d]">
                        {it.omitIndices.length === 0 ? "Cannot omit." : it.resultPreview}
                      </span>
                    </p>
                    <p className="text-[#525252] leading-relaxed">{it.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </section>

        {/* Actions */}
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setSubmitted(true)}
            className="rounded-full bg-[#98302d] px-7 py-2.5 text-sm font-semibold text-white hover:bg-[#7d2624]"
          >
            Submit ({totalItems} items)
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#525252] hover:border-[#98302d]"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}