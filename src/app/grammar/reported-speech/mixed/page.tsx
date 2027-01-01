"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { lora, plusJakartaSans } from "@/lib/fonts";

type Item = {
  no: number;
  direct: string;
  answer: string;
  acceptedAnswers?: string[];
};

const ITEMS: Item[] = [
  {
    no: 1,
    direct: 'Mary said, “I have finished my homework.”',
    answer: "Mary said (that) she had finished her homework.",
    acceptedAnswers: [
      "Mary said that she had finished her homework.",
      "Mary said she had finished her homework.",
    ],
  },
  {
    no: 2,
    direct: 'The teacher said, “Don’t talk during the test.”',
    answer: "The teacher told us not to talk during the test.",
    acceptedAnswers: [
      "The teacher told me not to talk during the test.",
      "The teacher asked us not to talk during the test.",
      "The teacher asked me not to talk during the test.",
    ],
  },
  {
    no: 3,
    direct: 'Tom asked, “Where do you live?”',
    answer: "Tom asked where I lived.",
    acceptedAnswers: [
      "Tom asked me where I lived.",
      "Tom asked where we lived.",
    ],
  },
  {
    no: 4,
    direct: 'John said, “I will help you with your homework.” (offer)',
    answer: "John offered to help me with my homework.",
    acceptedAnswers: ["John offered to help us with our homework."],
  },
  {
    no: 5,
    direct: 'My mother said, “Please don’t stay up late.”',
    answer: "My mother asked me not to stay up late.",
    acceptedAnswers: [
      "My mother told me not to stay up late.",
      "My mother asked us not to stay up late.",
    ],
  },
  {
    no: 6,
    direct: 'Anna asked, “Have you finished your homework?”',
    answer: "Anna asked if/whether I had finished my homework.",
    acceptedAnswers: [
      "Anna asked if I had finished my homework.",
      "Anna asked whether I had finished my homework.",
      "Anna asked me if I had finished my homework.",
      "Anna asked me whether I had finished my homework.",
    ],
  },
  {
    no: 7,
    direct: 'The doctor said, “You should exercise more.” (advise)',
    answer: "The doctor advised me to exercise more.",
    acceptedAnswers: ["The doctor advised us to exercise more."],
  },
  {
    no: 8,
    direct: 'Lisa said, “I was watching TV at 8 p.m. last night.”',
    answer: "Lisa said (that) she had been watching TV at 8 p.m. the night before.",
    acceptedAnswers: [
      "Lisa said that she had been watching TV at 8 p.m. the night before.",
      "Lisa said she had been watching TV at 8 p.m. the night before.",
      "Lisa said that she had been watching TV at 8 p.m. the previous night.",
      "Lisa said she had been watching TV at 8 p.m. the previous night.",
    ],
  },
  {
    no: 9,
    direct: 'Mary said, “Thank you for helping me.” (thank)',
    answer: "Mary thanked me for helping her.",
    acceptedAnswers: ["Mary thanked us for helping her."],
  },
  {
    no: 10,
    direct: 'Peter asked, “Will you come to my party next week?”',
    answer: "Peter asked if/whether I would come to his party the following week.",
    acceptedAnswers: [
      "Peter asked if I would come to his party the following week.",
      "Peter asked whether I would come to his party the following week.",
      "Peter asked if I would come to his party the next week.",
      "Peter asked whether I would come to his party the next week.",
      "Peter asked me if I would come to his party the following week.",
      "Peter asked me whether I would come to his party the following week.",
    ],
  },
  {
    no: 11,
    direct: 'Tom said, “Yes, I broke the window.” (admit)',
    answer: "Tom admitted breaking the window.",
  },
  {
    no: 12,
    direct: 'The police officer said, “Show me your ID.”',
    answer: "The police officer ordered me to show him my ID.",
    acceptedAnswers: [
      "The police officer ordered me to show her my ID.",
      "The police officer told me to show him my ID.",
      "The police officer told me to show her my ID.",
    ],
  },
  {
    no: 13,
    direct: 'Anna said, “Can you send me the file today?”',
    answer: "Anna asked me to send her the file that day.",
    acceptedAnswers: ["Anna asked us to send her the file that day."],
  },
  {
    no: 14,
    direct: 'Jane said, “I can speak Japanese.”',
    answer: "Jane said (that) she could speak Japanese.",
    acceptedAnswers: [
      "Jane said that she could speak Japanese.",
      "Jane said she could speak Japanese.",
    ],
  },
  {
    no: 15,
    direct: 'Mary asked, “When did you arrive here?”',
    answer: "Mary asked when I had arrived there.",
    acceptedAnswers: [
      "Mary asked me when I had arrived there.",
      "Mary asked when I arrived there.",
    ],
  },
  {
    no: 16,
    direct: 'Tom said, “I will call you tomorrow.” (promise)',
    answer: "Tom promised to call me the next day.",
    acceptedAnswers: ["Tom promised to call me the following day."],
  },
  {
    no: 17,
    direct: 'She said, “Would you mind helping me?”',
    answer: "She asked me to help her.",
    acceptedAnswers: ["She asked us to help her."],
  },
  {
    no: 18,
    direct: 'David said, “I visited my grandmother yesterday.”',
    answer: "David said (that) he had visited his grandmother the day before.",
    acceptedAnswers: [
      "David said that he had visited his grandmother the day before.",
      "David said he had visited his grandmother the day before.",
      "David said that he had visited his grandmother the previous day.",
      "David said he had visited his grandmother the previous day.",
    ],
  },
  {
    no: 19,
    direct: 'The police said, “You stole the money.” (accuse)',
    answer: "The police accused me of stealing the money.",
    acceptedAnswers: ["The police accused us of stealing the money."],
  },
  {
    no: 20,
    direct: 'John asked, “Why have you finished the project so early?”',
    answer: "John asked why I had finished the project so early.",
    acceptedAnswers: [
      "John asked me why I had finished the project so early.",
      "John asked why we had finished the project so early.",
    ],
  },
  {
    no: 21,
    direct: 'My father said, “Finish your homework before dinner.”',
    answer: "My father told me to finish my homework before dinner.",
    acceptedAnswers: ["My father told us to finish our homework before dinner."],
  },
  {
    no: 22,
    direct: 'Lisa said, “I have been studying English for three years.”',
    answer: "Lisa said (that) she had been studying English for three years.",
    acceptedAnswers: [
      "Lisa said that she had been studying English for three years.",
      "Lisa said she had been studying English for three years.",
    ],
  },
  {
    no: 23,
    direct: 'Mary said, “Would you call me tonight?”',
    answer: "Mary asked me to call her that night.",
    acceptedAnswers: ["Mary asked us to call her that night."],
  },
  {
    no: 24,
    direct: 'Anna said, “Come to my house tomorrow.” (invite)',
    answer: "Anna invited me to come to her house the next day.",
    acceptedAnswers: [
      "Anna invited me to come to her house the following day.",
      "Anna invited us to come to her house the next day.",
    ],
  },
  {
    no: 25,
    direct: 'Tom asked, “What are you doing now?”',
    answer: "Tom asked what I was doing then.",
    acceptedAnswers: ["Tom asked me what I was doing then."],
  },
  {
    no: 26,
    direct: 'John said, “No, I won\'t do the work.” (refuse)',
    answer: "John refused to do the work.",
  },
  {
    no: 27,
    direct: 'The teacher said, “Try to speak English more often.” (encourage)',
    answer: "The teacher encouraged me to speak English more often.",
    acceptedAnswers: [
      "The teacher encouraged us to speak English more often.",
    ],
  },
  {
    no: 28,
    direct: 'She asked, “Do you like coffee?”',
    answer: "She asked if/whether I liked coffee.",
    acceptedAnswers: [
      "She asked if I liked coffee.",
      "She asked whether I liked coffee.",
      "She asked me if I liked coffee.",
      "She asked me whether I liked coffee.",
    ],
  },
  {
    no: 29,
    direct: 'My friend said, “I will help organize the event.” (volunteer)',
    answer: "My friend volunteered to help organize the event.",
  },
  {
    no: 30,
    direct: 'The librarian said, “Please don’t make noise here.”',
    answer: "The librarian asked us not to make noise there.",
    acceptedAnswers: [
      "The librarian asked me not to make noise there.",
      "The librarian told us not to make noise there.",
    ],
  },
  {
    no: 31,
    direct: 'Peter said, “I work at a hospital.”',
    answer: "Peter said (that) he worked at a hospital.",
    acceptedAnswers: [
      "Peter said that he worked at a hospital.",
      "Peter said he worked at a hospital.",
    ],
  },
  {
    no: 32,
    direct: 'Anna said, “Congratulations on passing your exam!” (congratulate)',
    answer: "Anna congratulated me on passing my exam.",
    acceptedAnswers: ["Anna congratulated us on passing our exam."],
  },
  {
    no: 33,
    direct: 'The manager said, “Send me the report today.”',
    answer: "The manager told me to send him/her the report that day.",
    acceptedAnswers: [
      "The manager told me to send him the report that day.",
      "The manager told me to send her the report that day.",
      "The manager asked me to send him the report that day.",
      "The manager asked me to send her the report that day.",
    ],
  },
  {
    no: 34,
    direct: 'John said, “Would you mind waiting for me here?”',
    answer: "John asked me to wait for him there.",
    acceptedAnswers: ["John asked us to wait for him there."],
  },
  {
    no: 35,
    direct: 'Mary said, “I am very busy now.”',
    answer: "Mary said (that) she was very busy then.",
    acceptedAnswers: [
      "Mary said that she was very busy then.",
      "Mary said she was very busy then.",
    ],
  },
  {
    no: 36,
    direct: 'The guide said, “Be careful near the river.” (warn)',
    answer: "The guide warned me to be careful near the river.",
    acceptedAnswers: ["The guide warned us to be careful near the river."],
  },
  {
    no: 37,
    direct: 'David asked, “Why can’t you come tomorrow?”',
    answer: "David asked why I couldn't come the next day.",
    acceptedAnswers: [
      "David asked why I could not come the next day.",
      "David asked why I couldn't come the following day.",
      "David asked me why I couldn't come the next day.",
    ],
  },
  {
    no: 38,
    direct: 'Mary said, “I didn\'t steal the money.” (deny)',
    answer: "Mary denied stealing the money.",
  },
  {
    no: 39,
    direct: 'The teacher said, “Open your books.”',
    answer: "The teacher told us to open our books.",
    acceptedAnswers: [
      "The teacher told me to open my books.",
      "The teacher asked us to open our books.",
    ],
  },
  {
    no: 40,
    direct: 'Anna asked, “How long have you been studying English?”',
    answer: "Anna asked how long I had been studying English.",
    acceptedAnswers: [
      "Anna asked me how long I had been studying English.",
    ],
  },
  {
    no: 41,
    direct: 'John said, “I bought this book here last week.”',
    answer: "John said (that) he had bought that book there the week before.",
    acceptedAnswers: [
      "John said that he had bought that book there the week before.",
      "John said he had bought that book there the week before.",
      "John said that he had bought that book there the previous week.",
      "John said he had bought that book there the previous week.",
    ],
  },
  {
    no: 42,
    direct: 'My mother said, “Don\'t forget to lock the door.” (remind)',
    answer: "My mother reminded me to lock the door.",
    acceptedAnswers: ["My mother reminded us to lock the door."],
  },
  {
    no: 43,
    direct: 'She said, “Please help me with my homework.”',
    answer: "She asked me to help her with her homework.",
    acceptedAnswers: ["She asked us to help her with her homework."],
  },
  {
    no: 44,
    direct: 'Peter asked, “Where were you going yesterday?”',
    answer: "Peter asked where I had been going the day before.",
    acceptedAnswers: [
      "Peter asked me where I had been going the day before.",
      "Peter asked where I had been going the previous day.",
    ],
  },
  {
    no: 45,
    direct: 'John said, “Let\'s go to the cinema.” (suggest)',
    answer: "John suggested going to the cinema.",
  },
  {
    no: 46,
    direct: 'Tom said, “Could you open the window?”',
    answer: "Tom asked me to open the window.",
    acceptedAnswers: ["Tom asked us to open the window."],
  },
  {
    no: 47,
    direct: 'Anna said, “Yes, I will join you.” (agree)',
    answer: "Anna agreed to join me.",
    acceptedAnswers: ["Anna agreed to join us."],
  },
  {
    no: 48,
    direct: 'The doctor said, “You should exercise regularly.” (recommend)',
    answer: "The doctor recommended exercising regularly.",
  },
  {
    no: 49,
    direct: 'She said, “I am going to travel next month.”',
    answer: "She said (that) she was going to travel the following month.",
    acceptedAnswers: [
      "She said that she was going to travel the following month.",
      "She said she was going to travel the following month.",
      "She said that she was going to travel the next month.",
      "She said she was going to travel the next month.",
    ],
  },
  {
    no: 50,
    direct: 'David asked, “Have you been working here for a long time?”',
    answer: "David asked if/whether I had been working there for a long time.",
    acceptedAnswers: [
      "David asked if I had been working there for a long time.",
      "David asked whether I had been working there for a long time.",
      "David asked me if I had been working there for a long time.",
      "David asked me whether I had been working there for a long time.",
    ],
  },
  {
    no: 51,
    direct: 'John said, “Please don’t tell anyone.”',
    answer: "John asked me not to tell anyone.",
    acceptedAnswers: ["John asked us not to tell anyone."],
  },
  {
    no: 52,
    direct: 'Lisa asked, “When will you visit this place?”',
    answer: "Lisa asked when I would visit that place.",
    acceptedAnswers: ["Lisa asked me when I would visit that place."],
  },
  {
    no: 53,
    direct: 'Mary said, “I have lived here for five years.”',
    answer: "Mary said (that) she had lived there for five years.",
    acceptedAnswers: [
      "Mary said that she had lived there for five years.",
      "Mary said she had lived there for five years.",
    ],
  },
  {
    no: 54,
    direct: 'The police officer said, “Don’t park your car here.”',
    answer: "The police officer ordered me not to park my car there.",
    acceptedAnswers: [
      "The police officer told me not to park my car there.",
    ],
  },
  {
    no: 55,
    direct: 'Tom said, “I am studying English now.”',
    answer: "Tom said (that) he was studying English then.",
    acceptedAnswers: [
      "Tom said that he was studying English then.",
      "Tom said he was studying English then.",
    ],
  },
  {
    no: 56,
    direct: 'The doctor said, “I\'m sorry I was late.” (apologize)',
    answer: "The doctor apologized for being late.",
    acceptedAnswers: ["The doctor apologised for being late."],
  },
  {
    no: 57,
    direct: 'Anna said, “I bought this dress last week.”',
    answer: "Anna said (that) she had bought that dress the week before.",
    acceptedAnswers: [
      "Anna said that she had bought that dress the week before.",
      "Anna said she had bought that dress the week before.",
      "Anna said that she had bought that dress the previous week.",
      "Anna said she had bought that dress the previous week.",
    ],
  },
  {
    no: 58,
    direct: 'John said, “Would you mind turning off the TV?”',
    answer: "John asked me to turn off the TV.",
    acceptedAnswers: ["John asked us to turn off the TV."],
  },
  {
    no: 59,
    direct: 'The teacher said, “Please listen carefully.”',
    answer: "The teacher asked us to listen carefully.",
    acceptedAnswers: [
      "The teacher asked me to listen carefully.",
      "The teacher told us to listen carefully.",
    ],
  },
  {
    no: 60,
    direct: 'Mary said, “I will finish this project next week.”',
    answer: "Mary said (that) she would finish that project the following week.",
    acceptedAnswers: [
      "Mary said that she would finish that project the following week.",
      "Mary said she would finish that project the following week.",
      "Mary said that she would finish that project the next week.",
      "Mary said she would finish that project the next week.",
    ],
  },
];

function norm(s: string) {
  return s
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\bapologised\b/g, "apologized")
    .replace(/\bif\/whether\b/g, "if")
    .replace(/\bwhether\b/g, "if")
    .replace(/\bhe\/she\b/g, "he")
    .replace(/\bhim\/her\b/g, "him")
    .replace(/\bthe previous day\b/g, "the day before")
    .replace(/\bthe previous night\b/g, "the night before")
    .replace(/\bthe previous week\b/g, "the week before")
    .replace(/\bthe next day\b/g, "the following day")
    .replace(/\bthe next week\b/g, "the following week")
    .replace(/\bthe next month\b/g, "the following month")
    .replace(/\bcouldn't\b/g, "could not")
    .replace(/[.,!?"]/g, "")
    .replace(/\(that\)/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function isCorrect(userInput: string, item: Item) {
  const u = norm(userInput);
  if (!u) return false;
  const candidates = [item.answer, ...(item.acceptedAnswers ?? [])];
  return candidates.some((ans) => u === norm(ans));
}

function formatTime(totalSeconds: number) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export default function MixedReportedSpeechPage() {
  const [questionCount, setQuestionCount] = useState(15);
  const [phase, setPhase] = useState<"setup" | "running" | "finished">("setup");
  const [timeLeft, setTimeLeft] = useState(15 * 120);
  const [timedOut, setTimedOut] = useState(false);
  const [inputs, setInputs] = useState<Record<number, string>>({});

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

  const doneCount = useMemo(
    () =>
      activeItems.filter((it) => (inputs[it.no] ?? "").trim().length > 0)
        .length,
    [activeItems, inputs]
  );

  const score = useMemo(() => {
    if (phase !== "finished") return 0;
    return activeItems.reduce(
      (acc, it) => acc + (isCorrect(inputs[it.no] ?? "", it) ? 1 : 0),
      0
    );
  }, [phase, activeItems, inputs]);

  const startTest = () => {
    setInputs({});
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
    setInputs({});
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
              href="/grammar/reported-speech"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#98302d] hover:underline"
            >
              ← Reported Speech
            </Link>
            <h1
              className={`${lora.className} mt-2 text-3xl sm:text-4xl font-medium`}
            >
              Mixed <span className="italic text-[#98302d]">Timed Test</span>
            </h1>
            <p className="mt-1 text-xs font-semibold text-[#525252]">
              2 minutes per question · Minimum 15 questions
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
                {doneCount}/{activeItems.length}
              </span>
              {phase === "finished" && (
                <span className="rounded-full bg-[#98302d] px-3.5 py-1.5 text-white">
                  Score: {score}/{activeItems.length}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Setup Phase */}
        {phase === "setup" && (
          <div className="mt-8 rounded-2xl border border-black/10 bg-white p-6 sm:p-8 space-y-6">
            <div>
              <h2 className={`${lora.className} text-2xl font-medium`}>
                Ready to start?
              </h2>
              <p className="mt-2 text-sm text-[#525252]">
                Choose how many questions you want to take (from 15 to 60 in
                order). You have <strong>2 minutes per question</strong>. When
                time runs out, unanswered questions are marked wrong without
                revealing the answer key. Only attempted wrong answers show the
                correct answer.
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
              className="rounded-full bg-[#98302d] px-7 py-3 text-sm font-semibold text-white hover:bg-[#7d2624]"
            >
              Start Test ({questionCount} questions · {questionCount * 2}:00)
            </button>
          </div>
        )}

        {/* Running / Finished Phase */}
        {phase !== "setup" && (
          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            {phase === "finished" && timedOut && (
              <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
                <strong>Time&apos;s up!</strong> Your test was submitted
                automatically. Unanswered questions count as incorrect and do
                not show the answer key.
              </div>
            )}

            {activeItems.map((it) => {
              const rawInput = inputs[it.no] ?? "";
              const attempted = rawInput.trim().length > 0;
              const ok = phase === "finished" && isCorrect(rawInput, it);
              const wrongAttempt = phase === "finished" && attempted && !ok;
              const unanswered = phase === "finished" && !attempted;

              const cardBorder =
                phase !== "finished"
                  ? "border-black/10 bg-white"
                  : ok
                  ? "border-emerald-300 bg-emerald-50/40"
                  : wrongAttempt
                  ? "border-red-300 bg-red-50/40"
                  : "border-black/15 bg-black/[0.03]";

              const inputBorder =
                phase !== "finished"
                  ? "border-black/15 bg-[#fbf7f0] focus:border-[#98302d] focus:bg-white"
                  : ok
                  ? "border-emerald-400 bg-white"
                  : wrongAttempt
                  ? "border-red-400 bg-white"
                  : "border-black/15 bg-black/[0.02]";

              return (
                <div
                  key={it.no}
                  className={`rounded-2xl border p-5 space-y-3 transition-colors ${cardBorder}`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#98302d]">#{it.no}</span>
                      {phase === "finished" && ok && (
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-semibold text-emerald-800">
                          Correct
                        </span>
                      )}
                      {wrongAttempt && (
                        <span className="rounded-full bg-red-100 px-2.5 py-0.5 font-semibold text-red-800">
                          Incorrect
                        </span>
                      )}
                      {unanswered && (
                        <span className="rounded-full bg-black/10 px-2.5 py-0.5 font-semibold text-[#525252]">
                          Not answered (0 pt)
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-sm font-medium">{it.direct}</p>

                  <input
                    type="text"
                    disabled={phase === "finished"}
                    value={rawInput}
                    onChange={(e) =>
                      setInputs((p) => ({ ...p, [it.no]: e.target.value }))
                    }
                    placeholder="Write reported speech sentence..."
                    className={`w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none disabled:cursor-not-allowed ${inputBorder}`}
                  />

                  {wrongAttempt && (
                    <div className="rounded-xl border border-red-200 bg-red-50/70 p-3.5 text-xs">
                      <p className="font-semibold text-[#141414]">
                        Answer: {it.answer}
                      </p>
                    </div>
                  )}

                  {unanswered && (
                    <p className="text-xs italic text-[#525252]">
                      Marked incorrect (no answer submitted before finishing).
                    </p>
                  )}
                </div>
              );
            })}

            <div className="flex flex-wrap gap-3 pt-2">
              {phase === "running" && (
                <button
                  type="submit"
                  className="rounded-full bg-[#98302d] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#7d2624]"
                >
                  Submit Test ({doneCount}/{activeItems.length})
                </button>
              )}
              <button
                type="button"
                onClick={handleResetToSetup}
                className="rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#525252]"
              >
                {phase === "finished" ? "Configure New Test" : "Cancel & Reset"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}