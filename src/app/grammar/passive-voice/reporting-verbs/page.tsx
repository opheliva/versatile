"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { lora, plusJakartaSans } from "@/lib/fonts";

type TabKey =
  | "all"
  | "present-simple"
  | "past-simple"
  | "present-perfect"
  | "past-perfect"
  | "future-simple";

type Item = {
  id: string;
  subType: Exclude<TabKey, "all">;
  no: number;
  active: string;
  hint: string;
  type1: string;
  type2: string;
  acceptedType1?: string[];
  acceptedType2?: string[];
  note?: string;
};

const TABS: { key: TabKey; label: string; formula: string }[] = [
  {
    key: "all",
    label: "All",
    formula: "Type 1: It + be + V3/ed + that...  ·  Type 2: S + be + V3/ed + to V / to have V3",
  },
  {
    key: "present-simple",
    label: "Present Simple",
    formula: "Type 1: It is + V3/ed that...  ·  Type 2: S + is/are + V3/ed + to V / to have V3",
  },
  {
    key: "past-simple",
    label: "Past Simple",
    formula: "Type 1: It was + V3/ed that...  ·  Type 2: S + was/were + V3/ed + to V / to have V3",
  },
  {
    key: "present-perfect",
    label: "Present Perfect",
    formula: "Type 1: It has been + V3/ed that...  ·  Type 2: S + has/have been + V3/ed + to V / to have V3",
  },
  {
    key: "past-perfect",
    label: "Past Perfect",
    formula: "Type 1: It had been + V3/ed that...  ·  Type 2: S + had been + V3/ed + to V / to have V3",
  },
  {
    key: "future-simple",
    label: "Future Simple",
    formula: "Type 1: It will be + V3/ed that...  ·  Type 2: S + will be + V3/ed + to V / to have V3",
  },
];

const ITEMS: Item[] = [
  // 1. Present Simple (15)
  {
    id: "ps-1",
    subType: "present-simple",
    no: 1,
    active: "People believe that he is honest.",
    hint: "Same time → to be",
    type1: "It is believed that he is honest.",
    type2: "He is believed to be honest.",
  },
  {
    id: "ps-2",
    subType: "present-simple",
    no: 2,
    active: "People say that she lives in London.",
    hint: "Same time → to live",
    type1: "It is said that she lives in London.",
    type2: "She is said to live in London.",
  },
  {
    id: "ps-3",
    subType: "present-simple",
    no: 3,
    active: "People think that the company will succeed.",
    hint: "Future in clause → to succeed",
    type1: "It is thought that the company will succeed.",
    type2: "The company is thought to succeed.",
  },
  {
    id: "ps-4",
    subType: "present-simple",
    no: 4,
    active: "People know that English is spoken worldwide.",
    hint: "Passive in clause → to be spoken",
    type1: "It is known that English is spoken worldwide.",
    type2: "English is known to be spoken worldwide.",
  },
  {
    id: "ps-5",
    subType: "present-simple",
    no: 5,
    active: "People expect that the team will win the championship.",
    hint: "Future in clause → to win",
    type1: "It is expected that the team will win the championship.",
    type2: "The team is expected to win the championship.",
  },
  {
    id: "ps-6",
    subType: "present-simple",
    no: 6,
    active: "Scientists believe that the new medicine is effective.",
    hint: "Same time → to be",
    type1: "It is believed that the new medicine is effective.",
    type2: "The new medicine is believed to be effective.",
  },
  {
    id: "ps-7",
    subType: "present-simple",
    no: 7,
    active: "People report that two people were injured in the accident.",
    hint: "Earlier passive → to have been injured",
    type1: "It is reported that two people were injured in the accident.",
    type2: "Two people are reported to have been injured in the accident.",
  },
  {
    id: "ps-8",
    subType: "present-simple",
    no: 8,
    active: "Experts consider that this painting is very valuable.",
    hint: "Same time → to be",
    type1: "It is considered that this painting is very valuable.",
    type2: "This painting is considered to be very valuable.",
  },
  {
    id: "ps-9",
    subType: "present-simple",
    no: 9,
    active: "People suppose that he has left the country.",
    hint: "Earlier action → to have left",
    type1: "It is supposed that he has left the country.",
    type2: "He is supposed to have left the country.",
  },
  {
    id: "ps-10",
    subType: "present-simple",
    no: 10,
    active: "Researchers believe that climate change affects wildlife.",
    hint: "Same time → to affect",
    type1: "It is believed that climate change affects wildlife.",
    type2: "Climate change is believed to affect wildlife.",
  },
  {
    id: "ps-11",
    subType: "present-simple",
    no: 11,
    active: "People think that the missing boy was found yesterday.",
    hint: "Earlier passive → to have been found",
    type1: "It is thought that the missing boy was found yesterday.",
    type2: "The missing boy is thought to have been found yesterday.",
  },
  {
    id: "ps-12",
    subType: "present-simple",
    no: 12,
    active: "Journalists report that the president will visit Japan next week.",
    hint: "Planned future → to be going to visit / to visit",
    type1: "It is reported that the president will visit Japan next week.",
    type2: "The president is reported to be going to visit Japan next week.",
    acceptedType2: ["The president is reported to visit Japan next week."],
    note: "Both 'to be going to visit' and 'to visit' are accepted.",
  },
  {
    id: "ps-13",
    subType: "present-simple",
    no: 13,
    active: "Historians believe that this temple was built in the 15th century.",
    hint: "Earlier passive → to have been built",
    type1: "It is believed that this temple was built in the 15th century.",
    type2: "This temple is believed to have been built in the 15th century.",
  },
  {
    id: "ps-14",
    subType: "present-simple",
    no: 14,
    active: "People claim that the actor has donated a large amount of money.",
    hint: "Earlier action → to have donated",
    type1: "It is claimed that the actor has donated a large amount of money.",
    type2: "The actor is claimed to have donated a large amount of money.",
  },
  {
    id: "ps-15",
    subType: "present-simple",
    no: 15,
    active: "Experts estimate that the population will reach ten million by 2050.",
    hint: "Future in clause → to reach",
    type1: "It is estimated that the population will reach ten million by 2050.",
    type2: "The population is estimated to reach ten million by 2050.",
  },

  // 2. Past Simple (15)
  {
    id: "pasts-1",
    subType: "past-simple",
    no: 1,
    active: "People said that he was a famous actor.",
    hint: "It was said... · to be",
    type1: "It was said that he was a famous actor.",
    type2: "He was said to be a famous actor.",
  },
  {
    id: "pasts-2",
    subType: "past-simple",
    no: 2,
    active: "They believed that the man was innocent.",
    hint: "It was believed... · to be",
    type1: "It was believed that the man was innocent.",
    type2: "The man was believed to be innocent.",
  },
  {
    id: "pasts-3",
    subType: "past-simple",
    no: 3,
    active: "People thought that she was very intelligent.",
    hint: "It was thought... · to be",
    type1: "It was thought that she was very intelligent.",
    type2: "She was thought to be very intelligent.",
  },
  {
    id: "pasts-4",
    subType: "past-simple",
    no: 4,
    active: "They reported that the plane had crashed.",
    hint: "Earlier action → to have crashed",
    type1: "It was reported that the plane had crashed.",
    type2: "The plane was reported to have crashed.",
  },
  {
    id: "pasts-5",
    subType: "past-simple",
    no: 5,
    active: "People said that the company was losing money.",
    hint: "Continuous → to be losing",
    type1: "It was said that the company was losing money.",
    type2: "The company was said to be losing money.",
  },
  {
    id: "pasts-6",
    subType: "past-simple",
    no: 6,
    active: "They believed that the thief had escaped.",
    hint: "Earlier action → to have escaped",
    type1: "It was believed that the thief had escaped.",
    type2: "The thief was believed to have escaped.",
  },
  {
    id: "pasts-7",
    subType: "past-simple",
    no: 7,
    active: "People thought that the painting was very valuable.",
    hint: "Same time → to be",
    type1: "It was thought that the painting was very valuable.",
    type2: "The painting was thought to be very valuable.",
  },
  {
    id: "pasts-8",
    subType: "past-simple",
    no: 8,
    active: "They reported that the president had resigned.",
    hint: "Earlier action → to have resigned",
    type1: "It was reported that the president had resigned.",
    type2: "The president was reported to have resigned.",
  },
  {
    id: "pasts-9",
    subType: "past-simple",
    no: 9,
    active: "People said that John knew the truth.",
    hint: "Same time → to know",
    type1: "It was said that John knew the truth.",
    type2: "John was said to know the truth.",
  },
  {
    id: "pasts-10",
    subType: "past-simple",
    no: 10,
    active: "They believed that the building was unsafe.",
    hint: "Same time → to be",
    type1: "It was believed that the building was unsafe.",
    type2: "The building was believed to be unsafe.",
  },
  {
    id: "pasts-11",
    subType: "past-simple",
    no: 11,
    active: "People thought that the children were sleeping.",
    hint: "Continuous → to be sleeping",
    type1: "It was thought that the children were sleeping.",
    type2: "The children were thought to be sleeping.",
  },
  {
    id: "pasts-12",
    subType: "past-simple",
    no: 12,
    active: "They reported that the police had arrested the suspect.",
    hint: "Earlier passive → to have been arrested",
    type1: "It was reported that the police had arrested the suspect.",
    type2: "The suspect was reported to have been arrested by the police.",
    acceptedType2: ["The suspect was reported to have been arrested."],
  },
  {
    id: "pasts-13",
    subType: "past-simple",
    no: 13,
    active: "People said that the restaurant served excellent food.",
    hint: "Same time → to serve",
    type1: "It was said that the restaurant served excellent food.",
    type2: "The restaurant was said to serve excellent food.",
  },
  {
    id: "pasts-14",
    subType: "past-simple",
    no: 14,
    active: "They believed that the missing man was still alive.",
    hint: "Same time → to be still alive",
    type1: "It was believed that the missing man was still alive.",
    type2: "The missing man was believed to be still alive.",
    acceptedType2: ["The missing man was believed to still be alive."],
  },
  {
    id: "pasts-15",
    subType: "past-simple",
    no: 15,
    active: "People thought that the team had won the competition.",
    hint: "Earlier action → to have won",
    type1: "It was thought that the team had won the competition.",
    type2: "The team was thought to have won the competition.",
  },

  // 3. Present Perfect (15)
  {
    id: "pp-1",
    subType: "present-perfect",
    no: 1,
    active: "People have said that he is a very talented musician.",
    hint: "It has been said... · to be",
    type1: "It has been said that he is a very talented musician.",
    type2: "He has been said to be a very talented musician.",
  },
  {
    id: "pp-2",
    subType: "present-perfect",
    no: 2,
    active: "They have believed that the company is in financial trouble.",
    hint: "It has been believed... · to be",
    type1: "It has been believed that the company is in financial trouble.",
    type2: "The company has been believed to be in financial trouble.",
  },
  {
    id: "pp-3",
    subType: "present-perfect",
    no: 3,
    active: "People have thought that she is the best candidate for the job.",
    hint: "It has been thought... · to be",
    type1: "It has been thought that she is the best candidate for the job.",
    type2: "She has been thought to be the best candidate for the job.",
  },
  {
    id: "pp-4",
    subType: "present-perfect",
    no: 4,
    active: "They have reported that the president is seriously ill.",
    hint: "It has been reported... · to be",
    type1: "It has been reported that the president is seriously ill.",
    type2: "The president has been reported to be seriously ill.",
  },
  {
    id: "pp-5",
    subType: "present-perfect",
    no: 5,
    active: "People have claimed that the painting is worth millions of dollars.",
    hint: "It has been claimed... · to be worth",
    type1: "It has been claimed that the painting is worth millions of dollars.",
    type2: "The painting has been claimed to be worth millions of dollars.",
  },
  {
    id: "pp-6",
    subType: "present-perfect",
    no: 6,
    active: "They have announced that the new shopping center will open next month.",
    hint: "Future in clause → to open",
    type1: "It has been announced that the new shopping center will open next month.",
    type2: "The new shopping center has been announced to open next month.",
  },
  {
    id: "pp-7",
    subType: "present-perfect",
    no: 7,
    active: "People have said that John knows the answer.",
    hint: "Same time → to know",
    type1: "It has been said that John knows the answer.",
    type2: "John has been said to know the answer.",
  },
  {
    id: "pp-8",
    subType: "present-perfect",
    no: 8,
    active: "They have reported that the police have arrested the suspect.",
    hint: "Earlier passive → to have been arrested",
    type1: "It has been reported that the police have arrested the suspect.",
    type2: "The suspect has been reported to have been arrested by the police.",
    acceptedType2: ["The suspect has been reported to have been arrested."],
  },
  {
    id: "pp-9",
    subType: "present-perfect",
    no: 9,
    active: "People have believed that the missing child is still alive.",
    hint: "Same time → to be still alive",
    type1: "It has been believed that the missing child is still alive.",
    type2: "The missing child has been believed to be still alive.",
    acceptedType2: ["The missing child has been believed to still be alive."],
  },
  {
    id: "pp-10",
    subType: "present-perfect",
    no: 10,
    active: "They have thought that the building is unsafe.",
    hint: "Same time → to be",
    type1: "It has been thought that the building is unsafe.",
    type2: "The building has been thought to be unsafe.",
  },
  {
    id: "pp-11",
    subType: "present-perfect",
    no: 11,
    active: "People have said that the team has won the competition.",
    hint: "Earlier action → to have won",
    type1: "It has been said that the team has won the competition.",
    type2: "The team has been said to have won the competition.",
  },
  {
    id: "pp-12",
    subType: "present-perfect",
    no: 12,
    active: "They have reported that several people were injured in the accident.",
    hint: "Earlier passive → to have been injured",
    type1: "It has been reported that several people were injured in the accident.",
    type2: "Several people have been reported to have been injured in the accident.",
  },
  {
    id: "pp-13",
    subType: "present-perfect",
    no: 13,
    active: "People have believed that the scientist discovered a new treatment.",
    hint: "Earlier action → to have discovered",
    type1: "It has been believed that the scientist discovered a new treatment.",
    type2: "The scientist has been believed to have discovered a new treatment.",
  },
  {
    id: "pp-14",
    subType: "present-perfect",
    no: 14,
    active: "They have claimed that the product can improve memory.",
    hint: "can → to be able to",
    type1: "It has been claimed that the product can improve memory.",
    type2: "The product has been claimed to be able to improve memory.",
  },
  {
    id: "pp-15",
    subType: "present-perfect",
    no: 15,
    active: "People have said that the company has developed a new technology.",
    hint: "Earlier action → to have developed",
    type1: "It has been said that the company has developed a new technology.",
    type2: "The company has been said to have developed a new technology.",
  },

  // 4. Past Perfect (15)
  {
    id: "pastp-1",
    subType: "past-perfect",
    no: 1,
    active: "People had said that he was a talented musician.",
    hint: "It had been said... · to be",
    type1: "It had been said that he was a talented musician.",
    type2: "He had been said to be a talented musician.",
  },
  {
    id: "pastp-2",
    subType: "past-perfect",
    no: 2,
    active: "They had believed that the company was in financial trouble.",
    hint: "It had been believed... · to be",
    type1: "It had been believed that the company was in financial trouble.",
    type2: "The company had been believed to be in financial trouble.",
  },
  {
    id: "pastp-3",
    subType: "past-perfect",
    no: 3,
    active: "People had thought that she was the best candidate for the job.",
    hint: "It had been thought... · to be",
    type1: "It had been thought that she was the best candidate for the job.",
    type2: "She had been thought to be the best candidate for the job.",
  },
  {
    id: "pastp-4",
    subType: "past-perfect",
    no: 4,
    active: "They had reported that the president was seriously ill.",
    hint: "It had been reported... · to be",
    type1: "It had been reported that the president was seriously ill.",
    type2: "The president had been reported to be seriously ill.",
  },
  {
    id: "pastp-5",
    subType: "past-perfect",
    no: 5,
    active: "People had claimed that the painting was worth millions of dollars.",
    hint: "It had been claimed... · to be worth",
    type1: "It had been claimed that the painting was worth millions of dollars.",
    type2: "The painting had been claimed to be worth millions of dollars.",
  },
  {
    id: "pastp-6",
    subType: "past-perfect",
    no: 6,
    active: "They had announced that the new shopping center would open the following month.",
    hint: "Future in clause → to open",
    type1: "It had been announced that the new shopping center would open the following month.",
    type2: "The new shopping center had been announced to open the following month.",
  },
  {
    id: "pastp-7",
    subType: "past-perfect",
    no: 7,
    active: "People had said that John knew the answer.",
    hint: "Same time → to know",
    type1: "It had been said that John knew the answer.",
    type2: "John had been said to know the answer.",
  },
  {
    id: "pastp-8",
    subType: "past-perfect",
    no: 8,
    active: "They had reported that the police had arrested the suspect.",
    hint: "Earlier action → to have arrested",
    type1: "It had been reported that the police had arrested the suspect.",
    type2: "The police had been reported to have arrested the suspect.",
    acceptedType2: ["The suspect had been reported to have been arrested."],
  },
  {
    id: "pastp-9",
    subType: "past-perfect",
    no: 9,
    active: "People had believed that the missing child was still alive.",
    hint: "Same time → to be still alive",
    type1: "It had been believed that the missing child was still alive.",
    type2: "The missing child had been believed to be still alive.",
  },
  {
    id: "pastp-10",
    subType: "past-perfect",
    no: 10,
    active: "They had thought that the building was unsafe.",
    hint: "Same time → to be",
    type1: "It had been thought that the building was unsafe.",
    type2: "The building had been thought to be unsafe.",
  },
  {
    id: "pastp-11",
    subType: "past-perfect",
    no: 11,
    active: "People had said that the team had won the competition.",
    hint: "Earlier action → to have won",
    type1: "It had been said that the team had won the competition.",
    type2: "The team had been said to have won the competition.",
  },
  {
    id: "pastp-12",
    subType: "past-perfect",
    no: 12,
    active: "They had reported that several people had been injured in the accident.",
    hint: "Earlier passive → to have been injured",
    type1: "It had been reported that several people had been injured in the accident.",
    type2: "Several people had been reported to have been injured in the accident.",
  },
  {
    id: "pastp-13",
    subType: "past-perfect",
    no: 13,
    active: "People had believed that the scientist had discovered a new treatment.",
    hint: "Earlier action → to have discovered",
    type1: "It had been believed that the scientist had discovered a new treatment.",
    type2: "The scientist had been believed to have discovered a new treatment.",
  },
  {
    id: "pastp-14",
    subType: "past-perfect",
    no: 14,
    active: "They had claimed that the product could improve memory.",
    hint: "could → to be able to",
    type1: "It had been claimed that the product could improve memory.",
    type2: "The product had been claimed to be able to improve memory.",
  },
  {
    id: "pastp-15",
    subType: "past-perfect",
    no: 15,
    active: "People had said that the company had developed a new technology.",
    hint: "Earlier action → to have developed",
    type1: "It had been said that the company had developed a new technology.",
    type2: "The company had been said to have developed a new technology.",
  },

  // 5. Future Simple (15)
  {
    id: "fs-1",
    subType: "future-simple",
    no: 1,
    active: "People will say that he is a talented singer.",
    hint: "It will be said... · to be",
    type1: "It will be said that he is a talented singer.",
    type2: "He will be said to be a talented singer.",
  },
  {
    id: "fs-2",
    subType: "future-simple",
    no: 2,
    active: "They will believe that the company is successful.",
    hint: "It will be believed... · to be",
    type1: "It will be believed that the company is successful.",
    type2: "The company will be believed to be successful.",
  },
  {
    id: "fs-3",
    subType: "future-simple",
    no: 3,
    active: "People will think that she is the best candidate for the position.",
    hint: "It will be thought... · to be",
    type1: "It will be thought that she is the best candidate for the position.",
    type2: "She will be thought to be the best candidate for the position.",
  },
  {
    id: "fs-4",
    subType: "future-simple",
    no: 4,
    active: "They will report that the president is seriously ill.",
    hint: "It will be reported... · to be",
    type1: "It will be reported that the president is seriously ill.",
    type2: "The president will be reported to be seriously ill.",
  },
  {
    id: "fs-5",
    subType: "future-simple",
    no: 5,
    active: "People will claim that the painting is extremely valuable.",
    hint: "It will be claimed... · to be",
    type1: "It will be claimed that the painting is extremely valuable.",
    type2: "The painting will be claimed to be extremely valuable.",
  },
  {
    id: "fs-6",
    subType: "future-simple",
    no: 6,
    active: "They will announce that the new hospital will open next year.",
    hint: "Future in clause → to open",
    type1: "It will be announced that the new hospital will open next year.",
    type2: "The new hospital will be announced to open next year.",
  },
  {
    id: "fs-7",
    subType: "future-simple",
    no: 7,
    active: "People will say that John knows the truth.",
    hint: "Same time → to know",
    type1: "It will be said that John knows the truth.",
    type2: "John will be said to know the truth.",
  },
  {
    id: "fs-8",
    subType: "future-simple",
    no: 8,
    active: "They will report that the police have arrested the suspect.",
    hint: "Earlier passive → to have been arrested",
    type1: "It will be reported that the police have arrested the suspect.",
    type2: "The suspect will be reported to have been arrested by the police.",
    acceptedType2: ["The suspect will be reported to have been arrested."],
  },
  {
    id: "fs-9",
    subType: "future-simple",
    no: 9,
    active: "People will believe that the missing child is still alive.",
    hint: "Same time → to be still alive",
    type1: "It will be believed that the missing child is still alive.",
    type2: "The missing child will be believed to be still alive.",
  },
  {
    id: "fs-10",
    subType: "future-simple",
    no: 10,
    active: "They will think that the building is unsafe.",
    hint: "Same time → to be",
    type1: "It will be thought that the building is unsafe.",
    type2: "The building will be thought to be unsafe.",
  },
  {
    id: "fs-11",
    subType: "future-simple",
    no: 11,
    active: "People will say that the team has won the competition.",
    hint: "Earlier action → to have won",
    type1: "It will be said that the team has won the competition.",
    type2: "The team will be said to have won the competition.",
  },
  {
    id: "fs-12",
    subType: "future-simple",
    no: 12,
    active: "They will report that several people were injured in the accident.",
    hint: "Earlier passive → to have been injured",
    type1: "It will be reported that several people were injured in the accident.",
    type2: "Several people will be reported to have been injured in the accident.",
  },
  {
    id: "fs-13",
    subType: "future-simple",
    no: 13,
    active: "People will believe that the scientist has discovered a new treatment.",
    hint: "Earlier action → to have discovered",
    type1: "It will be believed that the scientist has discovered a new treatment.",
    type2: "The scientist will be believed to have discovered a new treatment.",
  },
  {
    id: "fs-14",
    subType: "future-simple",
    no: 14,
    active: "They will claim that the new product can reduce stress.",
    hint: "can → to be able to",
    type1: "It will be claimed that the new product can reduce stress.",
    type2: "The new product will be claimed to be able to reduce stress.",
  },
  {
    id: "fs-15",
    subType: "future-simple",
    no: 15,
    active: "People will say that the company has developed a new technology.",
    hint: "Earlier action → to have developed",
    type1: "It will be said that the company has developed a new technology.",
    type2: "The company will be said to have developed a new technology.",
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

export default function PassiveReportingVerbsPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("all");
  const [inputs, setInputs] = useState<Record<string, { t1: string; t2: string }>>({});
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

  const totalFields = visibleItems.length * 2;
  const doneFields = useMemo(
    () =>
      visibleItems.reduce((acc, it) => {
        const cur = inputs[it.id];
        return (
          acc +
          (cur?.t1?.trim() ? 1 : 0) +
          (cur?.t2?.trim() ? 1 : 0)
        );
      }, 0),
    [visibleItems, inputs]
  );
  const allDone = doneFields === totalFields && totalFields > 0;

  const score = useMemo(() => {
    if (!submitted) return 0;
    return visibleItems.reduce((acc, it) => {
      const cur = inputs[it.id];
      const ok1 = check(cur?.t1 ?? "", it.type1, it.acceptedType1) ? 1 : 0;
      const ok2 = check(cur?.t2 ?? "", it.type2, it.acceptedType2) ? 1 : 0;
      return acc + ok1 + ok2;
    }, 0);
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
              href="/grammar/passive-voice#reporting-verbs"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#98302d] hover:underline"
            >
              ← Active &amp; Passive Voice
            </Link>
            <h1 className={`${lora.className} mt-2 text-3xl sm:text-4xl font-medium`}>
              Passive Reporting Verbs{" "}
              <span className="italic text-[#98302d]">Practice</span>
            </h1>
            <p className="mt-1 text-xs font-semibold text-[#525252]">
              Formula: {currentTab.formula}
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

        {/* Tense Tabs */}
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
            const cur = inputs[it.id] ?? { t1: "", t2: "" };
            const ok1 = submitted && check(cur.t1, it.type1, it.acceptedType1);
            const ok2 = submitted && check(cur.t2, it.type2, it.acceptedType2);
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
                    <span className="font-bold text-[#98302d]">
                      #{activeTab === "all" ? idx + 1 : it.no}
                    </span>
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
                      Type 1 (It + passive reporting verb + that...)
                    </label>
                    <input
                      type="text"
                      value={cur.t1}
                      onChange={(e) => {
                        setInputs((p) => ({
                          ...p,
                          [it.id]: { ...cur, t1: e.target.value },
                        }));
                        if (submitted) {
                          setSubmittedByTab((prev) => ({
                            ...prev,
                            [activeTab]: false,
                          }));
                        }
                      }}
                      placeholder="It is/was/has been/had been/will be + V3/ed that..."
                      className={`w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none ${inputCls(
                        ok1
                      )}`}
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#525252]">
                      Type 2 (Subject + passive reporting verb + to V-inf...)
                    </label>
                    <input
                      type="text"
                      value={cur.t2}
                      onChange={(e) => {
                        setInputs((p) => ({
                          ...p,
                          [it.id]: { ...cur, t2: e.target.value },
                        }));
                        if (submitted) {
                          setSubmittedByTab((prev) => ({
                            ...prev,
                            [activeTab]: false,
                          }));
                        }
                      }}
                      placeholder="S + passive reporting verb + to V / to have V3..."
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
                      Type 1: {it.type1}
                    </p>
                    <p className="font-semibold text-[#141414]">
                      Type 2: {it.type2}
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