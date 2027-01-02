"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { lora, plusJakartaSans } from "@/lib/fonts";

type ReductionKind =
  | "present-participle"
  | "past-participle"
  | "passive-participle"
  | "infinitive"
  | "adjective-phrase"
  | "prepositional-phrase"
  | "noun-phrase"
  | "omit-pronoun"
  | "none";

type Item = {
  no: number;
  pair: [string, string];
  combineAnswer: string;
  combineAccepted?: string[];
  reductionKind: ReductionKind;
  reduceAnswer: string;
  reduceAccepted?: string[];
  note?: string;
};

const KIND_LABEL: Record<ReductionKind, string> = {
  "present-participle": "Reduce (V-ing)",
  "past-participle": "Reduce (V3/ed)",
  "passive-participle": "Reduce (being + V3)",
  infinitive: "Reduce (to V / to be V3)",
  "adjective-phrase": "Reduce (Adj phrase)",
  "prepositional-phrase": "Reduce (Prep phrase)",
  "noun-phrase": "Reduce (Noun phrase)",
  "omit-pronoun": "Omit object pronoun",
  none: "No reduction / N/A",
};

const ITEMS: Item[] = [
  {
    no: 1,
    pair: ["The girl is my younger sister.", "She is singing on the stage."],
    combineAnswer: "The girl who is singing on the stage is my younger sister.",
    combineAccepted: [
      "The girl that is singing on the stage is my younger sister.",
    ],
    reductionKind: "present-participle",
    reduceAnswer: "The girl singing on the stage is my younger sister.",
  },
  {
    no: 2,
    pair: ["The documents must be signed.", "They are on the manager's desk."],
    combineAnswer:
      "The documents which must be signed are on the manager's desk.",
    combineAccepted: [
      "The documents that must be signed are on the manager's desk.",
    ],
    reductionKind: "infinitive",
    reduceAnswer: "The documents to be signed are on the manager's desk.",
  },
  {
    no: 3,
    pair: [
      "The woman is my English teacher.",
      "She is standing near the window.",
    ],
    combineAnswer:
      "The woman who is standing near the window is my English teacher.",
    combineAccepted: [
      "The woman that is standing near the window is my English teacher.",
    ],
    reductionKind: "present-participle",
    reduceAnswer: "The woman standing near the window is my English teacher.",
  },
  {
    no: 4,
    pair: [
      "The students should join the English club.",
      "They are interested in foreign languages.",
    ],
    combineAnswer:
      "The students who are interested in foreign languages should join the English club.",
    combineAccepted: [
      "The students that are interested in foreign languages should join the English club.",
    ],
    reductionKind: "adjective-phrase",
    reduceAnswer:
      "The students interested in foreign languages should join the English club.",
  },
  {
    no: 5,
    pair: ["The book is very popular.", "It was written by a famous author."],
    combineAnswer:
      "The book which was written by a famous author is very popular.",
    combineAccepted: [
      "The book that was written by a famous author is very popular.",
    ],
    reductionKind: "past-participle",
    reduceAnswer: "The book written by a famous author is very popular.",
  },
  {
    no: 6,
    pair: ["The boy is my best friend.", "I invited him to my birthday party."],
    combineAnswer:
      "The boy whom I invited to my birthday party is my best friend.",
    combineAccepted: [
      "The boy who I invited to my birthday party is my best friend.",
      "The boy that I invited to my birthday party is my best friend.",
    ],
    reductionKind: "omit-pronoun",
    reduceAnswer: "The boy I invited to my birthday party is my best friend.",
    note: "Object relative pronoun (whom/who/that) can be omitted.",
  },
  {
    no: 7,
    pair: ["She was the first student.", "She finished the examination."],
    combineAnswer:
      "She was the first student who finished the examination.",
    combineAccepted: [
      "She was the first student that finished the examination.",
    ],
    reductionKind: "infinitive",
    reduceAnswer: "She was the first student to finish the examination.",
  },
  {
    no: 8,
    pair: ["The keys belong to my mother.", "They are under the sofa."],
    combineAnswer: "The keys which are under the sofa belong to my mother.",
    combineAccepted: [
      "The keys that are under the sofa belong to my mother.",
    ],
    reductionKind: "prepositional-phrase",
    reduceAnswer: "The keys under the sofa belong to my mother.",
  },
  {
    no: 9,
    pair: [
      "The house will be very large.",
      "It is being built near the river.",
    ],
    combineAnswer:
      "The house which is being built near the river will be very large.",
    combineAccepted: [
      "The house that is being built near the river will be very large.",
    ],
    reductionKind: "passive-participle",
    reduceAnswer: "The house being built near the river will be very large.",
  },
  {
    no: 10,
    pair: ["This is the restaurant.", "We had dinner there last night."],
    combineAnswer: "This is the restaurant where we had dinner last night.",
    combineAccepted: [
      "This is the restaurant in which we had dinner last night.",
      "This is the restaurant at which we had dinner last night.",
    ],
    reductionKind: "none",
    reduceAnswer: "N/A",
    note: "Relative adverb clause ('where') is not reduced here.",
  },
  {
    no: 11,
    pair: ["The woman is my new manager.", "She is in the black suit."],
    combineAnswer: "The woman who is in the black suit is my new manager.",
    combineAccepted: [
      "The woman that is in the black suit is my new manager.",
    ],
    reductionKind: "prepositional-phrase",
    reduceAnswer: "The woman in the black suit is my new manager.",
  },
  {
    no: 12,
    pair: ["The man is my uncle.", "He works at the local hospital."],
    combineAnswer: "The man who works at the local hospital is my uncle.",
    combineAccepted: [
      "The man that works at the local hospital is my uncle.",
    ],
    reductionKind: "present-participle",
    reduceAnswer: "The man working at the local hospital is my uncle.",
  },
  {
    no: 13,
    pair: [
      "He was the only person.",
      "He understood the complicated problem.",
    ],
    combineAnswer:
      "He was the only person who understood the complicated problem.",
    combineAccepted: [
      "He was the only person that understood the complicated problem.",
    ],
    reductionKind: "infinitive",
    reduceAnswer:
      "He was the only person to understand the complicated problem.",
  },
  {
    no: 14,
    pair: [
      "The girl won the first prize.",
      "Her painting was displayed in the exhibition.",
    ],
    combineAnswer:
      "The girl whose painting was displayed in the exhibition won the first prize.",
    reductionKind: "none",
    reduceAnswer: "N/A",
    note: "Possessive 'whose' clauses are not reduced in standard school grammar.",
  },
  {
    no: 15,
    pair: [
      "Paris attracts millions of tourists every year.",
      "It is the capital of France.",
    ],
    combineAnswer:
      "Paris, which is the capital of France, attracts millions of tourists every year.",
    reductionKind: "noun-phrase",
    reduceAnswer:
      "Paris, the capital of France, attracts millions of tourists every year.",
  },
  {
    no: 16,
    pair: [
      "The bridge is closed to traffic.",
      "It is being repaired after the accident.",
    ],
    combineAnswer:
      "The bridge which is being repaired after the accident is closed to traffic.",
    reductionKind: "passive-participle",
    reduceAnswer:
      "The bridge being repaired after the accident is closed to traffic.",
  },
  {
    no: 17,
    pair: ["The laptop is very expensive.", "My father bought it yesterday."],
    combineAnswer:
      "The laptop which my father bought yesterday is very expensive.",
    combineAccepted: [
      "The laptop that my father bought yesterday is very expensive.",
    ],
    reductionKind: "omit-pronoun",
    reduceAnswer: "The laptop my father bought yesterday is very expensive.",
    note: "Object relative pronoun can be omitted.",
  },
  {
    no: 18,
    pair: ["The woman is talking to the principal.", "She is my mother."],
    combineAnswer:
      "The woman who is talking to the principal is my mother.",
    combineAccepted: [
      "The woman that is talking to the principal is my mother.",
    ],
    reductionKind: "present-participle",
    reduceAnswer: "The woman talking to the principal is my mother.",
  },
  {
    no: 19,
    pair: ["The report needs to be submitted tomorrow.", "It is on your desk."],
    combineAnswer:
      "The report which needs to be submitted tomorrow is on your desk.",
    combineAccepted: [
      "The report that needs to be submitted tomorrow is on your desk.",
    ],
    reductionKind: "infinitive",
    reduceAnswer: "The report to be submitted tomorrow is on your desk.",
  },
  {
    no: 20,
    pair: ["The students are very hardworking.", "Their parents are teachers."],
    combineAnswer:
      "The students whose parents are teachers are very hardworking.",
    reductionKind: "none",
    reduceAnswer: "N/A",
    note: "Possessive 'whose' clause.",
  },
  {
    no: 21,
    pair: [
      "The paintings are beautiful.",
      "They were created by local artists.",
    ],
    combineAnswer:
      "The paintings which were created by local artists are beautiful.",
    combineAccepted: [
      "The paintings that were created by local artists are beautiful.",
    ],
    reductionKind: "past-participle",
    reduceAnswer: "The paintings created by local artists are beautiful.",
  },
  {
    no: 22,
    pair: ["Mr. James lives next door.", "He is a famous surgeon."],
    combineAnswer: "Mr. James, who is a famous surgeon, lives next door.",
    reductionKind: "noun-phrase",
    reduceAnswer: "Mr. James, a famous surgeon, lives next door.",
  },
  {
    no: 23,
    pair: [
      "The man is a famous scientist.",
      "You spoke to him at the conference.",
    ],
    combineAnswer:
      "The man whom you spoke to at the conference is a famous scientist.",
    combineAccepted: [
      "The man who you spoke to at the conference is a famous scientist.",
      "The man that you spoke to at the conference is a famous scientist.",
      "The man to whom you spoke at the conference is a famous scientist.",
    ],
    reductionKind: "omit-pronoun",
    reduceAnswer:
      "The man you spoke to at the conference is a famous scientist.",
    note: "Object relative pronoun can be omitted when the preposition stays at the end.",
  },
  {
    no: 24,
    pair: [
      "The products are suitable for children.",
      "They are available in this store.",
    ],
    combineAnswer:
      "The products which are suitable for children are available in this store.",
    reductionKind: "adjective-phrase",
    reduceAnswer:
      "The products suitable for children are available in this store.",
  },
  {
    no: 25,
    pair: [
      "The project will be completed next month.",
      "It is very important.",
    ],
    combineAnswer:
      "The project which will be completed next month is very important.",
    reductionKind: "infinitive",
    reduceAnswer: "The project to be completed next month is very important.",
  },
  {
    no: 26,
    pair: ["The movie was very interesting.", "We watched it last weekend."],
    combineAnswer:
      "The movie which we watched last weekend was very interesting.",
    combineAccepted: [
      "The movie that we watched last weekend was very interesting.",
    ],
    reductionKind: "omit-pronoun",
    reduceAnswer:
      "The movie we watched last weekend was very interesting.",
    note: "Object relative pronoun can be omitted.",
  },
  {
    no: 27,
    pair: ["The woman is a doctor.", "I sent an email to her yesterday."],
    combineAnswer:
      "The woman to whom I sent an email yesterday is a doctor.",
    combineAccepted: [
      "The woman whom I sent an email to yesterday is a doctor.",
      "The woman who I sent an email to yesterday is a doctor.",
      "The woman that I sent an email to yesterday is a doctor.",
    ],
    reductionKind: "omit-pronoun",
    reduceAnswer: "The woman I sent an email to yesterday is a doctor.",
    note: "Move 'to' after the verb before omitting the object pronoun.",
  },
  {
    no: 28,
    pair: [
      "The car belongs to my father.",
      "It is being repaired by a mechanic.",
    ],
    combineAnswer:
      "The car which is being repaired by a mechanic belongs to my father.",
    reductionKind: "passive-participle",
    reduceAnswer:
      "The car being repaired by a mechanic belongs to my father.",
  },
  {
    no: 29,
    pair: ["She was the last employee.", "She left the office."],
    combineAnswer: "She was the last employee who left the office.",
    combineAccepted: ["She was the last employee that left the office."],
    reductionKind: "infinitive",
    reduceAnswer: "She was the last employee to leave the office.",
  },
  {
    no: 30,
    pair: [
      "The employees can apply for the position.",
      "They are responsible for this project.",
    ],
    combineAnswer:
      "The employees who are responsible for this project can apply for the position.",
    reductionKind: "adjective-phrase",
    reduceAnswer:
      "The employees responsible for this project can apply for the position.",
  },
  {
    no: 31,
    pair: ["The man is waiting for his friend.", "He is near the entrance."],
    combineAnswer:
      "The man who is near the entrance is waiting for his friend.",
    reductionKind: "prepositional-phrase",
    reduceAnswer: "The man near the entrance is waiting for his friend.",
  },
  {
    no: 32,
    pair: ["I remember the day.", "We first met on that day."],
    combineAnswer: "I remember the day when we first met.",
    combineAccepted: ["I remember the day on which we first met."],
    reductionKind: "none",
    reduceAnswer: "N/A",
    note: "Relative adverb clause ('when') is not reduced here.",
  },
  {
    no: 33,
    pair: [
      "The products are exported to many countries.",
      "They are manufactured in this factory.",
    ],
    combineAnswer:
      "The products which are manufactured in this factory are exported to many countries.",
    reductionKind: "past-participle",
    reduceAnswer:
      "The products manufactured in this factory are exported to many countries.",
  },
  {
    no: 34,
    pair: [
      "Mary was the only student.",
      "She passed the difficult examination.",
    ],
    combineAnswer:
      "Mary was the only student who passed the difficult examination.",
    reductionKind: "infinitive",
    reduceAnswer: "Mary was the only student to pass the difficult examination.",
  },
  {
    no: 35,
    pair: [
      "The company has just opened a new office.",
      "My brother works for the company.",
    ],
    combineAnswer:
      "The company which my brother works for has just opened a new office.",
    combineAccepted: [
      "The company that my brother works for has just opened a new office.",
      "The company for which my brother works has just opened a new office.",
    ],
    reductionKind: "omit-pronoun",
    reduceAnswer:
      "The company my brother works for has just opened a new office.",
    note: "Object relative pronoun can be omitted.",
  },
  {
    no: 36,
    pair: [
      "The houses are very expensive.",
      "They are located near the beach.",
    ],
    combineAnswer:
      "The houses which are located near the beach are very expensive.",
    reductionKind: "past-participle",
    reduceAnswer: "The houses located near the beach are very expensive.",
  },
  {
    no: 37,
    pair: ["The woman is very kind.", "She teaches us English."],
    combineAnswer: "The woman who teaches us English is very kind.",
    combineAccepted: ["The woman that teaches us English is very kind."],
    reductionKind: "present-participle",
    reduceAnswer: "The woman teaching us English is very kind.",
  },
  {
    no: 38,
    pair: ["The next task must be completed.", "It is the final report."],
    combineAnswer:
      "The next task which must be completed is the final report.",
    reductionKind: "infinitive",
    reduceAnswer: "The next task to be completed is the final report.",
  },
  {
    no: 39,
    pair: ["The teacher is very helpful.", "I learned a lot from her."],
    combineAnswer: "The teacher from whom I learned a lot is very helpful.",
    combineAccepted: [
      "The teacher whom I learned a lot from is very helpful.",
      "The teacher who I learned a lot from is very helpful.",
      "The teacher that I learned a lot from is very helpful.",
    ],
    reductionKind: "omit-pronoun",
    reduceAnswer: "The teacher I learned a lot from is very helpful.",
    note: "Move 'from' after the verb before omitting the object pronoun.",
  },
  {
    no: 40,
    pair: [
      "The agreement must be approved by the board.",
      "It is confidential.",
    ],
    combineAnswer:
      "The agreement which must be approved by the board is confidential.",
    reductionKind: "infinitive",
    reduceAnswer: "The agreement to be approved by the board is confidential.",
  },
  {
    no: 41,
    pair: [
      "The boy is my classmate.",
      "He is playing football in the schoolyard.",
    ],
    combineAnswer:
      "The boy who is playing football in the schoolyard is my classmate.",
    reductionKind: "present-participle",
    reduceAnswer:
      "The boy playing football in the schoolyard is my classmate.",
  },
  {
    no: 42,
    pair: [
      "Tokyo is a popular tourist destination.",
      "It is the capital of Japan.",
    ],
    combineAnswer:
      "Tokyo, which is the capital of Japan, is a popular tourist destination.",
    reductionKind: "noun-phrase",
    reduceAnswer:
      "Tokyo, the capital of Japan, is a popular tourist destination.",
  },
  {
    no: 43,
    pair: [
      "The students are preparing for the examination.",
      "They are studying in the library.",
    ],
    combineAnswer:
      "The students who are studying in the library are preparing for the examination.",
    reductionKind: "present-participle",
    reduceAnswer:
      "The students studying in the library are preparing for the examination.",
  },
  {
    no: 44,
    pair: [
      "My brother is studying at Stanford University.",
      "He is a talented computer science student.",
    ],
    combineAnswer:
      "My brother, who is a talented computer science student, is studying at Stanford University.",
    reductionKind: "noun-phrase",
    reduceAnswer:
      "My brother, a talented computer science student, is studying at Stanford University.",
  },
  {
    no: 45,
    pair: ["The man is very helpful.", "I spoke to him at the conference."],
    combineAnswer:
      "The man whom I spoke to at the conference is very helpful.",
    combineAccepted: [
      "The man who I spoke to at the conference is very helpful.",
      "The man that I spoke to at the conference is very helpful.",
      "The man to whom I spoke at the conference is very helpful.",
    ],
    reductionKind: "omit-pronoun",
    reduceAnswer:
      "The man I spoke to at the conference is very helpful.",
    note: "Object relative pronoun can be omitted.",
  },
  {
    no: 46,
    pair: [
      "The documents are on the manager's desk.",
      "They were signed by the director.",
    ],
    combineAnswer:
      "The documents which were signed by the director are on the manager's desk.",
    reductionKind: "past-participle",
    reduceAnswer:
      "The documents signed by the director are on the manager's desk.",
  },
  {
    no: 47,
    pair: ["He was the second athlete.", "He crossed the finish line."],
    combineAnswer: "He was the second athlete who crossed the finish line.",
    reductionKind: "infinitive",
    reduceAnswer: "He was the second athlete to cross the finish line.",
  },
  {
    no: 48,
    pair: ["The woman is my grandmother.", "She lives in the countryside."],
    combineAnswer:
      "The woman who lives in the countryside is my grandmother.",
    reductionKind: "present-participle",
    reduceAnswer:
      "The woman living in the countryside is my grandmother.",
  },
  {
    no: 49,
    pair: [
      "The road will be wider.",
      "It is being expanded by the government.",
    ],
    combineAnswer:
      "The road which is being expanded by the government will be wider.",
    reductionKind: "passive-participle",
    reduceAnswer:
      "The road being expanded by the government will be wider.",
  },
  {
    no: 50,
    pair: [
      "The building is an important historical site.",
      "It was constructed in the 19th century.",
    ],
    combineAnswer:
      "The building which was constructed in the 19th century is an important historical site.",
    reductionKind: "past-participle",
    reduceAnswer:
      "The building constructed in the 19th century is an important historical site.",
  },
  {
    no: 51,
    pair: [
      "The hotel was very comfortable.",
      "We stayed there during our holiday.",
    ],
    combineAnswer:
      "The hotel where we stayed during our holiday was very comfortable.",
    combineAccepted: [
      "The hotel in which we stayed during our holiday was very comfortable.",
    ],
    reductionKind: "none",
    reduceAnswer: "N/A",
    note: "Relative adverb clause ('where') is not reduced here.",
  },
  {
    no: 52,
    pair: [
      "The woman is responsible for this project.",
      "She will attend the meeting.",
    ],
    combineAnswer:
      "The woman who is responsible for this project will attend the meeting.",
    reductionKind: "adjective-phrase",
    reduceAnswer:
      "The woman responsible for this project will attend the meeting.",
  },
  {
    no: 53,
    pair: [
      "The computer is not working properly.",
      "It is being checked by the technician.",
    ],
    combineAnswer:
      "The computer which is being checked by the technician is not working properly.",
    reductionKind: "passive-participle",
    reduceAnswer:
      "The computer being checked by the technician is not working properly.",
  },
  {
    no: 54,
    pair: [
      "She was the only applicant.",
      "She had completed all the required training courses before the interview.",
    ],
    combineAnswer:
      "She was the only applicant who had completed all the required training courses before the interview.",
    reductionKind: "infinitive",
    reduceAnswer:
      "She was the only applicant to have completed all the required training courses before the interview.",
  },
  {
    no: 55,
    pair: ["The book is on the table.", "You gave it to me last week."],
    combineAnswer:
      "The book which you gave me last week is on the table.",
    combineAccepted: [
      "The book that you gave me last week is on the table.",
    ],
    reductionKind: "omit-pronoun",
    reduceAnswer: "The book you gave me last week is on the table.",
    note: "Object relative pronoun can be omitted.",
  },
  {
    no: 56,
    pair: [
      "The workers are very experienced.",
      "They are constructing the new hospital.",
    ],
    combineAnswer:
      "The workers who are constructing the new hospital are very experienced.",
    reductionKind: "present-participle",
    reduceAnswer:
      "The workers constructing the new hospital are very experienced.",
  },
  {
    no: 57,
    pair: ["The man is my manager.", "You sent the email to him."],
    combineAnswer: "The man to whom you sent the email is my manager.",
    combineAccepted: [
      "The man whom you sent the email to is my manager.",
      "The man who you sent the email to is my manager.",
      "The man that you sent the email to is my manager.",
    ],
    reductionKind: "omit-pronoun",
    reduceAnswer: "The man you sent the email to is my manager.",
    note: "Move 'to' after the verb before omitting the object pronoun.",
  },
  {
    no: 58,
    pair: [
      "The students received scholarships.",
      "They were selected for the international competition.",
    ],
    combineAnswer:
      "The students who were selected for the international competition received scholarships.",
    reductionKind: "past-participle",
    reduceAnswer:
      "The students selected for the international competition received scholarships.",
  },
  {
    no: 59,
    pair: [
      "The books are on the top shelf.",
      "They are useful for beginners.",
    ],
    combineAnswer:
      "The books which are useful for beginners are on the top shelf.",
    reductionKind: "adjective-phrase",
    reduceAnswer:
      "The books useful for beginners are on the top shelf.",
  },
  {
    no: 60,
    pair: [
      "The Eiffel Tower is one of the most famous landmarks in the world.",
      "It is located in Paris.",
    ],
    combineAnswer:
      "The Eiffel Tower, which is located in Paris, is one of the most famous landmarks in the world.",
    reductionKind: "past-participle",
    reduceAnswer:
      "The Eiffel Tower, located in Paris, is one of the most famous landmarks in the world.",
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

function isCombineCorrect(userInput: string, item: Item) {
  const u = norm(userInput);
  if (!u) return false;
  return [item.combineAnswer, ...(item.combineAccepted ?? [])].some(
    (ans) => u === norm(ans)
  );
}

function isReduceCorrect(userInput: string, item: Item) {
  const u = norm(userInput);
  if (!u) return false;
  if (item.reductionKind === "none") {
    return ["n/a", "na", "none", "no reduction", "cannot reduce"].includes(u);
  }
  return [item.reduceAnswer, ...(item.reduceAccepted ?? [])].some(
    (ans) => u === norm(ans)
  );
}

function formatTime(totalSeconds: number) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export default function MixedRelativeClausesTwoStepPage() {
  const [questionCount, setQuestionCount] = useState(15);
  const [phase, setPhase] = useState<"setup" | "running" | "finished">("setup");
  const [timeLeft, setTimeLeft] = useState(15 * 120);
  const [timedOut, setTimedOut] = useState(false);
  const [combineInputs, setCombineInputs] = useState<Record<number, string>>(
    {}
  );
  const [reduceInputs, setReduceInputs] = useState<Record<number, string>>(
    {}
  );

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

  const doneSteps = useMemo(() => {
    return activeItems.reduce((acc, it) => {
      const c = (combineInputs[it.no] ?? "").trim().length > 0 ? 1 : 0;
      const r = (reduceInputs[it.no] ?? "").trim().length > 0 ? 1 : 0;
      return acc + c + r;
    }, 0);
  }, [activeItems, combineInputs, reduceInputs]);

  const totalSteps = activeItems.length * 2;

  const score = useMemo(() => {
    if (phase !== "finished") return 0;
    return activeItems.reduce((acc, it) => {
      const cOk = isCombineCorrect(combineInputs[it.no] ?? "", it) ? 1 : 0;
      const rOk = isReduceCorrect(reduceInputs[it.no] ?? "", it) ? 1 : 0;
      return acc + cOk + rOk;
    }, 0);
  }, [phase, activeItems, combineInputs, reduceInputs]);

  const startTest = () => {
    setCombineInputs({});
    setReduceInputs({});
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
    setCombineInputs({});
    setReduceInputs({});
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
              href="/grammar/relative-clauses"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#98302d] hover:underline"
            >
              ← Relative Clauses
            </Link>
            <h1
              className={`${lora.className} mt-2 text-3xl sm:text-4xl font-medium`}
            >
              Combine &amp; Reduce{" "}
              <span className="italic text-[#98302d]">2-Step Test</span>
            </h1>
            <p className="mt-1 text-xs font-semibold text-[#525252]">
              Stage 1: Combine clause · Stage 2: Reduce or omit · 2 mins/item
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
                {doneSteps}/{totalSteps} steps
              </span>
              {phase === "finished" && (
                <span className="rounded-full bg-[#98302d] px-3.5 py-1.5 text-white">
                  Score: {score}/{totalSteps}
                </span>
              )}
            </div>
          )}
        </div>

        {phase === "setup" && (
          <div className="mt-8 rounded-2xl border border-black/10 bg-white p-6 sm:p-8 space-y-6">
            <div>
              <h2 className={`${lora.className} text-2xl font-medium`}>
                Ready to start?
              </h2>
              <p className="mt-2 text-sm text-[#525252]">
                Each item has <strong>2 stages</strong>: first combine the two
                sentences into a relative clause, then reduce it (participle,
                infinitive, phrase) or omit the object pronoun. Unattempted
                stages are marked wrong without revealing the answer key.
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
                max={60}
                step={1}
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full accent-[#98302d]"
              />
              <div className="flex flex-wrap gap-2 pt-1">
                {[15, 20, 30, 45, 60].map((preset) => (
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
              className="rounded-full bg-[#98302d] px-7 py-2.5 text-sm font-semibold text-white hover:bg-[#7d2624]"
            >
              Start Test
            </button>
          </div>
        )}

        {phase !== "setup" && (
          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            {phase === "finished" && timedOut && (
              <div className="rounded-2xl border border-amber-300 bg-amber-50/70 px-5 py-4 text-sm text-amber-950">
                Time is up. Unattempted stages are marked wrong without showing
                the answer key.
              </div>
            )}

            {activeItems.map((it) => {
              const cRaw = combineInputs[it.no] ?? "";
              const rRaw = reduceInputs[it.no] ?? "";
              const cAttempted = cRaw.trim().length > 0;
              const rAttempted = rRaw.trim().length > 0;
              const cOk = phase === "finished" && isCombineCorrect(cRaw, it);
              const rOk = phase === "finished" && isReduceCorrect(rRaw, it);

              const cardBorder =
                phase === "finished"
                  ? cOk && rOk
                    ? "border-emerald-300 bg-emerald-50/40"
                    : "border-red-300 bg-red-50/40"
                  : "border-black/10 bg-white";

              return (
                <div
                  key={it.no}
                  className={`rounded-2xl border p-5 space-y-4 transition-colors ${cardBorder}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#98302d]">#{it.no}</span>
                      <span className="rounded-full bg-[#fbf7f0] border border-black/10 px-2.5 py-0.5 font-semibold text-[#525252]">
                        {KIND_LABEL[it.reductionKind]}
                      </span>
                    </div>
                    {phase === "finished" && (
                      <span className="font-semibold text-[#525252]">
                        {(cOk ? 1 : 0) + (rOk ? 1 : 0)}/2
                      </span>
                    )}
                  </div>

                  <div className="space-y-0.5 text-sm font-medium">
                    <p>{it.pair[0]}</p>
                    <p className="text-[#525252]">{it.pair[1]}</p>
                  </div>

                  {/* Step 1: Combine */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#525252]">
                        Step 1 · Combine into relative clause
                      </span>
                      {phase === "finished" && (
                        <span
                          className={
                            cOk ? "text-emerald-700" : "text-red-700"
                          }
                        >
                          {cOk
                            ? "Correct"
                            : cAttempted
                            ? "Incorrect"
                            : "Unanswered"}
                        </span>
                      )}
                    </div>
                    <input
                      type="text"
                      disabled={phase === "finished"}
                      value={cRaw}
                      onChange={(e) =>
                        setCombineInputs((prev) => ({
                          ...prev,
                          [it.no]: e.target.value,
                        }))
                      }
                      placeholder="Write the full relative clause..."
                      className={`w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none disabled:cursor-default ${
                        phase === "finished"
                          ? cOk
                            ? "border-emerald-400 bg-white"
                            : "border-red-400 bg-white"
                          : "border-black/15 bg-[#fbf7f0] focus:border-[#98302d] focus:bg-white"
                      }`}
                    />
                    {phase === "finished" && cAttempted && !cOk && (
                      <p className="text-xs text-red-900">
                        Combine answer: {it.combineAnswer}
                      </p>
                    )}
                  </div>

                  {/* Step 2: Reduce / Omit */}
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                      <span className="text-[#525252]">
                        Step 2 · Reduce or omit
                      </span>
                      <div className="flex items-center gap-2">
                        {phase === "running" && it.reductionKind === "none" && (
                          <button
                            type="button"
                            onClick={() =>
                              setReduceInputs((prev) => ({
                                ...prev,
                                [it.no]: "N/A",
                              }))
                            }
                            className="rounded-full border border-black/15 bg-white px-2.5 py-0.5 text-[11px] text-[#525252] hover:border-[#98302d] hover:text-[#98302d]"
                          >
                            Mark N/A
                          </button>
                        )}
                        {phase === "finished" && (
                          <span
                            className={
                              rOk ? "text-emerald-700" : "text-red-700"
                            }
                          >
                            {rOk
                              ? "Correct"
                              : rAttempted
                              ? "Incorrect"
                              : "Unanswered"}
                          </span>
                        )}
                      </div>
                    </div>
                    <input
                      type="text"
                      disabled={phase === "finished"}
                      value={rRaw}
                      onChange={(e) =>
                        setReduceInputs((prev) => ({
                          ...prev,
                          [it.no]: e.target.value,
                        }))
                      }
                      placeholder={
                        it.reductionKind === "none"
                          ? "Type N/A or click Mark N/A..."
                          : "Write the reduced / omitted sentence..."
                      }
                      className={`w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none disabled:cursor-default ${
                        phase === "finished"
                          ? rOk
                            ? "border-emerald-400 bg-white"
                            : "border-red-400 bg-white"
                          : "border-black/15 bg-[#fbf7f0] focus:border-[#98302d] focus:bg-white"
                      }`}
                    />
                    {phase === "finished" && rAttempted && !rOk && (
                      <p className="text-xs text-red-900">
                        Reduce answer: {it.reduceAnswer}
                      </p>
                    )}
                  </div>

                  {phase === "finished" && it.note && (
                    <p className="rounded-xl bg-[#fbf7f0] px-3.5 py-2 text-xs text-[#525252]">
                      {it.note}
                    </p>
                  )}
                </div>
              );
            })}

            <div className="flex flex-wrap gap-3 pt-2">
              {phase === "running" ? (
                <button
                  type="submit"
                  className="rounded-full bg-[#98302d] px-7 py-2.5 text-sm font-semibold text-white hover:bg-[#7d2624]"
                >
                  Submit Test ({doneSteps}/{totalSteps} steps)
                </button>
              ) : (
                <button
                  type="button"
                  onClick={startTest}
                  className="rounded-full bg-[#98302d] px-7 py-2.5 text-sm font-semibold text-white hover:bg-[#7d2624]"
                >
                  Retry ({activeItems.length} questions)
                </button>
              )}

              <button
                type="button"
                onClick={handleResetToSetup}
                className="rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#525252] hover:border-[#98302d]"
              >
                Change Count / Reset
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}