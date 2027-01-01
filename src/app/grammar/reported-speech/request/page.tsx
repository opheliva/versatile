"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { lora, plusJakartaSans } from "@/lib/fonts";

type TabKey = "all" | "please" | "please-dont" | "modal" | "would-you-mind";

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
    formula: "S + asked/requested + O + (not) to + V",
  },
  {
    key: "please",
    label: "Please...",
    formula: "S + asked/requested + O + to + V",
  },
  {
    key: "please-dont",
    label: "Please don't...",
    formula: "S + asked/requested + O + not to + V",
  },
  {
    key: "modal",
    label: "Can/Could/Would you...?",
    formula: "S + asked/requested + O + (not) to + V",
  },
  {
    key: "would-you-mind",
    label: "Would you mind + V-ing",
    formula: "S + asked/requested + O + to + V",
  },
];

const ITEMS: Item[] = [
  // 1. Polite Imperatives with "Please"
  {
    id: "please-1",
    subType: "please",
    no: 1,
    direct: 'Mary said to me, “Please open the window.”',
    hint: "asked + me + to V",
    answer: "Mary asked me to open the window.",
    acceptedAnswers: ["Mary requested me to open the window."],
  },
  {
    id: "please-2",
    subType: "please",
    no: 2,
    direct:
      'The teacher said to the students, “Please finish your homework before tomorrow.”',
    hint: "your -> their · tomorrow -> the following day / the next day",
    answer:
      "The teacher asked the students to finish their homework before the following day.",
    acceptedAnswers: [
      "The teacher asked the students to finish their homework before the next day.",
    ],
  },
  {
    id: "please-3",
    subType: "please",
    no: 3,
    direct:
      'My mother said to me, “Please help your younger brother with his English tonight.”',
    hint: "your -> my · tonight -> that night",
    answer:
      "My mother asked me to help my younger brother with his English that night.",
  },
  {
    id: "please-4",
    subType: "please",
    no: 4,
    direct:
      'The manager said to his assistant, “Please send this email to the client as soon as possible.”',
    hint: "this -> that",
    answer:
      "The manager asked his assistant to send that email to the client as soon as possible.",
  },
  {
    id: "please-5",
    subType: "please",
    no: 5,
    direct:
      'John said to Peter, “Please bring me the documents you borrowed yesterday.”',
    hint: "me -> him · borrowed -> had borrowed · yesterday -> the day before / the previous day",
    answer:
      "John asked Peter to bring him the documents he had borrowed the day before.",
    acceptedAnswers: [
      "John asked Peter to bring him the documents he had borrowed the previous day.",
    ],
  },
  {
    id: "please-6",
    subType: "please",
    no: 6,
    direct:
      'The doctor said to the patient, “Please take this medicine twice a day.”',
    hint: "this -> that",
    answer: "The doctor asked the patient to take that medicine twice a day.",
  },
  {
    id: "please-7",
    subType: "please",
    no: 7,
    direct:
      'Sarah said to her friend, “Please wait for me here until I come back.”',
    hint: "me -> her · here -> there · come back -> came back",
    answer:
      "Sarah asked her friend to wait for her there until she came back.",
  },
  {
    id: "please-8",
    subType: "please",
    no: 8,
    direct:
      'The librarian said to the students, “Please return these books by the end of this week.”',
    hint: "these -> those · this week -> that week",
    answer:
      "The librarian asked the students to return those books by the end of that week.",
  },
  {
    id: "please-9",
    subType: "please",
    no: 9,
    direct:
      'The professor said to the research team, “Please submit your revised report before the deadline.”',
    hint: "your -> their",
    answer:
      "The professor asked the research team to submit their revised report before the deadline.",
  },
  {
    id: "please-10",
    subType: "please",
    no: 10,
    direct:
      'David said to his colleague, “Please look into this problem and let me know what you find.”',
    hint: "this -> that · me -> him · find -> found",
    answer:
      "David asked his colleague to look into that problem and let him know what he found.",
    acceptedAnswers: [
      "David asked his colleague to look into that problem and let him know what she found.",
      "David asked his colleague to look into that problem and let him know what he/she found.",
    ],
  },
  {
    id: "please-11",
    subType: "please",
    no: 11,
    direct:
      'The tour guide said to the visitors, “Please keep your belongings with you while we are walking through the museum.”',
    hint: "your -> their · we are walking -> they were walking",
    answer:
      "The tour guide asked the visitors to keep their belongings with them while they were walking through the museum.",
  },
  {
    id: "please-12",
    subType: "please",
    no: 12,
    direct:
      'The director said to the employees, “Please make sure that all the necessary documents have been signed before the meeting tomorrow.”',
    hint: "have been signed -> had been signed · tomorrow -> the following day / the next day",
    answer:
      "The director asked the employees to make sure that all the necessary documents had been signed before the meeting the following day.",
    acceptedAnswers: [
      "The director asked the employees to make sure that all the necessary documents had been signed before the meeting the next day.",
    ],
  },
  {
    id: "please-13",
    subType: "please",
    no: 13,
    direct:
      'Anna said to her brother, “Please remind me to call Grandma when I get home tonight.”',
    hint: "me -> her · get -> got · tonight -> that night",
    answer:
      "Anna asked her brother to remind her to call Grandma when she got home that night.",
  },
  {
    id: "please-14",
    subType: "please",
    no: 14,
    direct:
      'The supervisor said to the intern, “Please go over the instructions carefully before you carry out the experiment.”',
    hint: "before carrying out / before he(she) carried out",
    answer:
      "The supervisor asked the intern to go over the instructions carefully before carrying out the experiment.",
    acceptedAnswers: [
      "The supervisor asked the intern to go over the instructions carefully before he carried out the experiment.",
      "The supervisor asked the intern to go over the instructions carefully before she carried out the experiment.",
    ],
  },
  {
    id: "please-15",
    subType: "please",
    no: 15,
    direct:
      'The professor said to his students, “Please hand in your assignments after you have checked all the references and corrected any mistakes.”',
    hint: "have checked -> had checked · your -> their",
    answer:
      "The professor asked his students to hand in their assignments after they had checked all the references and corrected any mistakes.",
  },

  // 2. Negative Requests with "Please don't..."
  {
    id: "please-dont-1",
    subType: "please-dont",
    no: 1,
    direct: 'My mother said to me, “Please don’t stay up too late tonight.”',
    hint: "not to V · tonight -> that night",
    answer: "My mother asked me not to stay up too late that night.",
  },
  {
    id: "please-dont-2",
    subType: "please-dont",
    no: 2,
    direct:
      'The teacher said to the students, “Please don’t make noise while I am explaining the lesson.”',
    hint: "not to V · while he/she was explaining",
    answer:
      "The teacher asked the students not to make noise while he/she was explaining the lesson.",
    acceptedAnswers: [
      "The teacher asked the students not to make noise while he was explaining the lesson.",
      "The teacher asked the students not to make noise while she was explaining the lesson.",
    ],
  },
  {
    id: "please-dont-3",
    subType: "please-dont",
    no: 3,
    direct:
      'John said to his younger brother, “Please don’t touch my laptop without asking me first.”',
    hint: "not to V · my -> his · me -> him",
    answer:
      "John asked his younger brother not to touch his laptop without asking him first.",
  },
  {
    id: "please-dont-4",
    subType: "please-dont",
    no: 4,
    direct:
      'The doctor said to the patient, “Please don’t eat anything before the medical examination tomorrow morning.”',
    hint: "not to V · tomorrow morning -> the following morning / the next morning",
    answer:
      "The doctor asked the patient not to eat anything before the medical examination the following morning.",
    acceptedAnswers: [
      "The doctor asked the patient not to eat anything before the medical examination the next morning.",
    ],
  },
  {
    id: "please-dont-5",
    subType: "please-dont",
    no: 5,
    direct:
      'Sarah said to her friend, “Please don’t tell anyone what I told you yesterday.”',
    hint: "not to V · told -> had told · yesterday -> the day before / the previous day",
    answer:
      "Sarah asked her friend not to tell anyone what she had told him/her the day before.",
    acceptedAnswers: [
      "Sarah asked her friend not to tell anyone what she had told him the day before.",
      "Sarah asked her friend not to tell anyone what she had told her the day before.",
      "Sarah asked her friend not to tell anyone what she had told him the previous day.",
      "Sarah asked her friend not to tell anyone what she had told her the previous day.",
    ],
  },
  {
    id: "please-dont-6",
    subType: "please-dont",
    no: 6,
    direct:
      'The manager said to his assistant, “Please don’t send the email until I have checked all the details.”',
    hint: "not to V · have checked -> had checked",
    answer:
      "The manager asked his assistant not to send the email until he had checked all the details.",
  },
  {
    id: "please-dont-7",
    subType: "please-dont",
    no: 7,
    direct:
      'The tour guide said to the visitors, “Please don’t take photographs inside this building.”',
    hint: "not to V · this -> that",
    answer:
      "The tour guide asked the visitors not to take photographs inside that building.",
  },
  {
    id: "please-dont-8",
    subType: "please-dont",
    no: 8,
    direct:
      'Peter said to Mary, “Please don’t wait for me if I haven’t arrived by seven o’clock.”',
    hint: "not to V · haven't arrived -> hadn't arrived",
    answer:
      "Peter asked Mary not to wait for him if he hadn’t arrived by seven o’clock.",
    acceptedAnswers: [
      "Peter asked Mary not to wait for him if he had not arrived by seven o'clock.",
    ],
  },
  {
    id: "please-dont-9",
    subType: "please-dont",
    no: 9,
    direct:
      'The librarian said to the students, “Please don’t return these books to the wrong shelves.”',
    hint: "not to V · these -> those",
    answer:
      "The librarian asked the students not to return those books to the wrong shelves.",
  },
  {
    id: "please-dont-10",
    subType: "please-dont",
    no: 10,
    direct:
      'The police officer said to the driver, “Please don’t leave your vehicle here while the road is being repaired.”',
    hint: "not to V · here -> there · is being repaired -> was being repaired",
    answer:
      "The police officer asked the driver not to leave his/her vehicle there while the road was being repaired.",
    acceptedAnswers: [
      "The police officer asked the driver not to leave his vehicle there while the road was being repaired.",
      "The police officer asked the driver not to leave her vehicle there while the road was being repaired.",
    ],
  },
  {
    id: "please-dont-11",
    subType: "please-dont",
    no: 11,
    direct:
      'The professor said to his students, “Please don’t use any sources that have not been properly cited in your research papers.”',
    hint: "not to V · have not been -> had not been",
    answer:
      "The professor asked his students not to use any sources that had not been properly cited in their research papers.",
    acceptedAnswers: [
      "The professor asked his students not to use any sources that hadn't been properly cited in their research papers.",
    ],
  },
  {
    id: "please-dont-12",
    subType: "please-dont",
    no: 12,
    direct:
      'Anna said to her brother, “Please don’t forget to pick up the package when you come home tomorrow.”',
    hint: "not to V · come -> came · tomorrow -> the following day / the next day",
    answer:
      "Anna asked her brother not to forget to pick up the package when he came home the following day.",
    acceptedAnswers: [
      "Anna asked her brother not to forget to pick up the package when he came home the next day.",
    ],
  },
  {
    id: "please-dont-13",
    subType: "please-dont",
    no: 13,
    direct:
      'The supervisor said to the intern, “Please don’t carry out the experiment until you have read all the safety instructions carefully.”',
    hint: "not to V · have read -> had read",
    answer:
      "The supervisor asked the intern not to carry out the experiment until he/she had read all the safety instructions carefully.",
    acceptedAnswers: [
      "The supervisor asked the intern not to carry out the experiment until he had read all the safety instructions carefully.",
      "The supervisor asked the intern not to carry out the experiment until she had read all the safety instructions carefully.",
    ],
  },
  {
    id: "please-dont-14",
    subType: "please-dont",
    no: 14,
    direct:
      'The director said to the employees, “Please don’t share any confidential information with people outside the company.”',
    hint: "not to V",
    answer:
      "The director asked the employees not to share any confidential information with people outside the company.",
  },
  {
    id: "please-dont-15",
    subType: "please-dont",
    no: 15,
    direct:
      'The researcher said to her colleagues, “Please don’t draw any conclusions until we have analyzed all the data collected during the experiment.”',
    hint: "not to V · we have analyzed -> they had analyzed",
    answer:
      "The researcher asked her colleagues not to draw any conclusions until they had analyzed all the data collected during the experiment.",
  },

  // 3. Modal Questions with "Can / Could / Would you...?"
  {
    id: "modal-1",
    subType: "modal",
    no: 1,
    direct: 'Mary said to me, “Can you help me carry these boxes upstairs?”',
    hint: "asked + me + to V · these -> those",
    answer: "Mary asked me to help her carry those boxes upstairs.",
  },
  {
    id: "modal-2",
    subType: "modal",
    no: 2,
    direct:
      'The teacher said to Tom, “Could you explain your answer to the whole class?”',
    hint: "asked + Tom + to V · your -> his",
    answer: "The teacher asked Tom to explain his answer to the whole class.",
  },
  {
    id: "modal-3",
    subType: "modal",
    no: 3,
    direct:
      'Peter said to his sister, “Would you lend me your laptop for a few hours?”',
    hint: "asked + his sister + to V · me -> him · your -> her",
    answer: "Peter asked his sister to lend him her laptop for a few hours.",
  },
  {
    id: "modal-4",
    subType: "modal",
    no: 4,
    direct:
      'The manager said to his assistant, “Can you arrange a meeting with the new clients tomorrow?”',
    hint: "asked + his assistant + to V · tomorrow -> the following day / the next day",
    answer:
      "The manager asked his assistant to arrange a meeting with the new clients the following day.",
    acceptedAnswers: [
      "The manager asked his assistant to arrange a meeting with the new clients the next day.",
    ],
  },
  {
    id: "modal-5",
    subType: "modal",
    no: 5,
    direct:
      'Sarah said to her colleague, “Could you send me the documents you received yesterday?”',
    hint: "received -> had received · yesterday -> the day before / the previous day",
    answer:
      "Sarah asked her colleague to send her the documents he/she had received the day before.",
    acceptedAnswers: [
      "Sarah asked her colleague to send her the documents he had received the day before.",
      "Sarah asked her colleague to send her the documents she had received the day before.",
      "Sarah asked her colleague to send her the documents he or she had received the day before.",
      "Sarah asked her colleague to send her the documents he had received the previous day.",
      "Sarah asked her colleague to send her the documents she had received the previous day.",
    ],
  },
  {
    id: "modal-6",
    subType: "modal",
    no: 6,
    direct:
      'My father said to me, “Would you pick up your younger brother from school this afternoon?”',
    hint: "this afternoon -> that afternoon",
    answer:
      "My father asked me to pick up my younger brother from school that afternoon.",
  },
  {
    id: "modal-7",
    subType: "modal",
    no: 7,
    direct:
      'The professor said to the students, “Could you submit your research proposals before the end of this week?”',
    hint: "your -> their · this week -> that week",
    answer:
      "The professor asked the students to submit their research proposals before the end of that week.",
  },
  {
    id: "modal-8",
    subType: "modal",
    no: 8,
    direct:
      'Anna said to her friend, “Can you tell me where you bought this beautiful dress?”',
    hint: "bought -> had bought · this -> that",
    answer:
      "Anna asked her friend to tell her where she had bought that beautiful dress.",
  },
  {
    id: "modal-9",
    subType: "modal",
    no: 9,
    direct:
      'The doctor said to the nurse, “Would you check whether the patient has taken his medication?”',
    hint: "has taken -> had taken",
    answer:
      "The doctor asked the nurse to check whether the patient had taken his medication.",
  },
  {
    id: "modal-10",
    subType: "modal",
    no: 10,
    direct:
      'John said to his roommate, “Could you turn down the music while I am studying for my final examination?”',
    hint: "am studying -> was studying",
    answer:
      "John asked his roommate to turn down the music while he was studying for his final examination.",
  },
  {
    id: "modal-11",
    subType: "modal",
    no: 11,
    direct:
      'The supervisor said to the intern, “Can you find out why the computer system stopped working last night?”',
    hint: "stopped -> had stopped · last night -> the night before / the previous night",
    answer:
      "The supervisor asked the intern to find out why the computer system had stopped working the night before.",
    acceptedAnswers: [
      "The supervisor asked the intern to find out why the computer system had stopped working the previous night.",
    ],
  },
  {
    id: "modal-12",
    subType: "modal",
    no: 12,
    direct:
      'Linda said to her brother, “Would you mind helping me prepare everything before the guests arrive tomorrow evening?”',
    hint: "if he would mind + V-ing · arrive -> arrived · tomorrow evening -> the following evening",
    answer:
      "Linda asked her brother if he would mind helping her prepare everything before the guests arrived the following evening.",
    acceptedAnswers: [
      "Linda asked her brother if he would mind helping her prepare everything before the guests arrived the next evening.",
      "Linda asked her brother whether he would mind helping her prepare everything before the guests arrived the following evening.",
      "Linda asked her brother to help her prepare everything before the guests arrived the following evening.",
    ],
  },
  {
    id: "modal-13",
    subType: "modal",
    no: 13,
    direct:
      'The director said to the employees, “Could you make sure that all the reports have been reviewed before the meeting begins?”',
    hint: "have been reviewed -> had been reviewed · begins -> began",
    answer:
      "The director asked the employees to make sure that all the reports had been reviewed before the meeting began.",
  },
  {
    id: "modal-14",
    subType: "modal",
    no: 14,
    direct:
      'The researcher said to her colleagues, “Can you explain how these results could have been obtained without contaminating the samples?”',
    hint: "these -> those · keep could have been obtained",
    answer:
      "The researcher asked her colleagues to explain how those results could have been obtained without contaminating the samples.",
  },
  {
    id: "modal-15",
    subType: "modal",
    no: 15,
    direct:
      'The professor said to his research assistant, “Would you check whether the data had been analyzed correctly before the conclusions were drawn?”',
    hint: "keep Past Perfect passive",
    answer:
      "The professor asked his research assistant to check whether the data had been analyzed correctly before the conclusions were drawn.",
  },

  // 4. "Would you mind + V-ing...?"
  {
    id: "mind-1",
    subType: "would-you-mind",
    no: 1,
    direct: 'Mary said to me, “Would you mind opening the window for me?”',
    hint: "asked + me + to V · me -> her",
    answer: "Mary asked me to open the window for her.",
  },
  {
    id: "mind-2",
    subType: "would-you-mind",
    no: 2,
    direct:
      'The teacher said to Tom, “Would you mind cleaning the board before the next lesson?”',
    hint: "asked + Tom + to V",
    answer: "The teacher asked Tom to clean the board before the next lesson.",
  },
  {
    id: "mind-3",
    subType: "would-you-mind",
    no: 3,
    direct:
      'Peter said to his roommate, “Would you mind turning down the music while I am studying?”',
    hint: "asked + his roommate + to V · am studying -> was studying",
    answer:
      "Peter asked his roommate to turn down the music while he was studying.",
  },
  {
    id: "mind-4",
    subType: "would-you-mind",
    no: 4,
    direct:
      'Sarah said to her colleague, “Would you mind sending me the documents you received yesterday?”',
    hint: "received -> had received · yesterday -> the day before / the previous day",
    answer:
      "Sarah asked her colleague to send her the documents he or she had received the day before.",
    acceptedAnswers: [
      "Sarah asked her colleague to send her the documents he/she had received the day before.",
      "Sarah asked her colleague to send her the documents he had received the day before.",
      "Sarah asked her colleague to send her the documents she had received the day before.",
    ],
  },
  {
    id: "mind-5",
    subType: "would-you-mind",
    no: 5,
    direct:
      'My mother said to me, “Would you mind helping your younger sister with her homework tonight?”',
    hint: "your -> my · tonight -> that night",
    answer:
      "My mother asked me to help my younger sister with her homework that night.",
  },
  {
    id: "mind-6",
    subType: "would-you-mind",
    no: 6,
    direct:
      'The manager said to his assistant, “Would you mind arranging a meeting with our new clients next Monday?”',
    hint: "our -> their · next Monday -> the following Monday",
    answer:
      "The manager asked his assistant to arrange a meeting with their new clients the following Monday.",
    acceptedAnswers: [
      "The manager asked his assistant to arrange a meeting with their new clients the next Monday.",
    ],
  },
  {
    id: "mind-7",
    subType: "would-you-mind",
    no: 7,
    direct:
      'Anna said to her friend, “Would you mind lending me the book you told me about last week?”',
    hint: "told -> had told · last week -> the week before / the previous week",
    answer:
      "Anna asked her friend to lend her the book he or she had told her about the week before.",
    acceptedAnswers: [
      "Anna asked her friend to lend her the book he/she had told her about the week before.",
      "Anna asked her friend to lend her the book he had told her about the week before.",
      "Anna asked her friend to lend her the book she had told her about the week before.",
      "Anna asked her friend to lend her the book he had told her about the previous week.",
      "Anna asked her friend to lend her the book she had told her about the previous week.",
    ],
  },
  {
    id: "mind-8",
    subType: "would-you-mind",
    no: 8,
    direct:
      'The librarian said to the students, “Would you mind returning these books to their proper shelves before you leave?”',
    hint: "these -> those · leave -> left",
    answer:
      "The librarian asked the students to return those books to their proper shelves before they left.",
  },
  {
    id: "mind-9",
    subType: "would-you-mind",
    no: 9,
    direct:
      'The professor said to his research assistant, “Would you mind checking whether all the references have been cited correctly?”',
    hint: "have been cited -> had been cited",
    answer:
      "The professor asked his research assistant to check whether all the references had been cited correctly.",
  },
  {
    id: "mind-10",
    subType: "would-you-mind",
    no: 10,
    direct:
      'John said to his neighbor, “Would you mind moving your car so that I can park mine in front of the house?”',
    hint: "can park -> could park",
    answer:
      "John asked his neighbor to move his car so that John could park his car in front of the house.",
    acceptedAnswers: [
      "John asked his neighbor to move his car so that he could park his in front of the house.",
      "John asked his neighbor to move his car so that John could park his in front of the house.",
    ],
  },
  {
    id: "mind-11",
    subType: "would-you-mind",
    no: 11,
    direct:
      'The doctor said to the nurse, “Would you mind checking whether the patient has taken the prescribed medication?”',
    hint: "has taken -> had taken",
    answer:
      "The doctor asked the nurse to check whether the patient had taken the prescribed medication.",
  },
  {
    id: "mind-12",
    subType: "would-you-mind",
    no: 12,
    direct:
      'Linda said to her brother, “Would you mind picking me up at the airport when I arrive tomorrow evening?”',
    hint: "arrive -> arrived · tomorrow evening -> the following evening / the next evening",
    answer:
      "Linda asked her brother to pick her up at the airport when she arrived the following evening.",
    acceptedAnswers: [
      "Linda asked her brother to pick her up at the airport when she arrived the next evening.",
    ],
  },
  {
    id: "mind-13",
    subType: "would-you-mind",
    no: 13,
    direct:
      'The supervisor said to the intern, “Would you mind looking into why the system had stopped working before the technician arrived?”',
    hint: "keep had stopped · arrived -> had arrived / arrived",
    answer:
      "The supervisor asked the intern to look into why the system had stopped working before the technician had arrived.",
    acceptedAnswers: [
      "The supervisor asked the intern to look into why the system had stopped working before the technician arrived.",
    ],
  },
  {
    id: "mind-14",
    subType: "would-you-mind",
    no: 14,
    direct:
      'The director said to the employees, “Would you mind making sure that all confidential files have been removed before the computers are replaced next week?”',
    hint: "have been removed -> had been removed · are replaced -> were replaced · next week -> the following week",
    answer:
      "The director asked the employees to make sure that all confidential files had been removed before the computers were replaced the following week.",
    acceptedAnswers: [
      "The director asked the employees to make sure that all confidential files had been removed before the computers were replaced the next week.",
    ],
  },
  {
    id: "mind-15",
    subType: "would-you-mind",
    no: 15,
    direct:
      'The researcher said to her colleague, “Would you mind explaining how the samples could have been contaminated even though all the safety procedures had been followed?”',
    hint: "keep could have been contaminated and had been followed",
    answer:
      "The researcher asked her colleague to explain how the samples could have been contaminated even though all the safety procedures had been followed.",
  },
];

function norm(s: string) {
  return s
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\brequested\b/g, "asked")
    .replace(/\bhe or she\b/g, "he")
    .replace(/\bhim or her\b/g, "him")
    .replace(/\bhe\/she\b/g, "he")
    .replace(/\bhim\/her\b/g, "him")
    .replace(/\bthe previous day\b/g, "the day before")
    .replace(/\bthe previous night\b/g, "the night before")
    .replace(/\bthe previous week\b/g, "the week before")
    .replace(/\bthe next day\b/g, "the following day")
    .replace(/\bthe next morning\b/g, "the following morning")
    .replace(/\bthe next evening\b/g, "the following evening")
    .replace(/\bthe next week\b/g, "the following week")
    .replace(/\bthe next monday\b/g, "the following monday")
    .replace(/\bhadn't\b/g, "had not")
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

export default function RequestPage() {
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
              href="/grammar/reported-speech#request"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#98302d] hover:underline"
            >
              ← Reported Speech
            </Link>
            <h1 className={`${lora.className} mt-2 text-3xl sm:text-4xl font-medium`}>
              Requests <span className="italic text-[#98302d]">Practice</span>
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
                  placeholder="Write reported request..."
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