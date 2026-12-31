"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Lora, Plus_Jakarta_Sans } from "next/font/google";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

type TocItem = {
  id: string;
  label: string;
  level: 0 | 1;
};

type TenseShiftRow = {
  direct: string;
  reported: string;
};

type TimePlaceRow = {
  direct: string;
  reported: string;
};

type SlideItem = {
  page: number;
  title: string;
  src: string;
  practiceHref?: string;
  practiceLabel?: string;
};

const CANVA_REPORTED_SPEECH_URL = "https://canva.link/130kxubwhs8uqxy";

const TOC_ITEMS: TocItem[] = [
  { id: "overview", label: "Overview", level: 0 },
  { id: "steps", label: "Steps to Form", level: 0 },
  { id: "backshift", label: "Tense Backshift", level: 0 },
  { id: "time-place", label: "Time & Place Shifts", level: 0 },
  { id: "statements", label: "1. Statements", level: 0 },
  { id: "yes-no", label: "2. Yes/No Questions", level: 0 },
  { id: "wh-questions", label: "3. Wh-Questions", level: 0 },
  { id: "commands", label: "4. Commands & Orders", level: 0 },
  { id: "requests", label: "5. Requests", level: 0 },
  { id: "special-verbs", label: "6. Special Reporting Verbs", level: 0 },
  { id: "summary-sheet", label: "Summary Sheet", level: 0 },
  { id: "mixed-test", label: "Mixed Test", level: 0 },
];

const SLIDE_GALLERY: SlideItem[] = [
  { page: 3, title: "Why Reported Speech", src: "/reported-speech/3.png" },
  { page: 4, title: "Steps Overview", src: "/reported-speech/4.png" },
  { page: 5, title: "Tense Backshift Chart", src: "/reported-speech/5.png" },
  { page: 6, title: "Time & Place Shifts", src: "/reported-speech/6.png" },
  {
    page: 7,
    title: "Statement Diagram",
    src: "/reported-speech/7.png",
    practiceHref: "/grammar/reported-speech/statement",
    practiceLabel: "Statement",
  },
  {
    page: 9,
    title: "Yes/No Question Diagram",
    src: "/reported-speech/9.png",
    practiceHref: "/grammar/reported-speech/yes-no-question",
    practiceLabel: "Yes/No Question",
  },
  {
    page: 11,
    title: "Wh-Question Diagram",
    src: "/reported-speech/11.png",
    practiceHref: "/grammar/reported-speech/wh-question",
    practiceLabel: "Wh-Question",
  },
  {
    page: 13,
    title: "Command and Order Diagram",
    src: "/reported-speech/13.png",
    practiceHref: "/grammar/reported-speech/command-order",
    practiceLabel: "Command & Order",
  },
  {
    page: 15,
    title: "Request Diagram",
    src: "/reported-speech/15.png",
    practiceHref: "/grammar/reported-speech/request",
    practiceLabel: "Request",
  },
  {
    page: 17,
    title: "Request Diagram",
    src: "/reported-speech/17.png",
    practiceHref: "/grammar/reported-speech/request",
    practiceLabel: "Request",
  },
  {
    page: 19,
    title: "Request Diagram",
    src: "/reported-speech/19.png",
    practiceHref: "/grammar/reported-speech/request",
    practiceLabel: "Request",
  },
  {
    page: 21,
    title: "Request Diagram",
    src: "/reported-speech/21.png",
    practiceHref: "/grammar/reported-speech/request",
    practiceLabel: "Request",
  },
  {
    page: 23,
    title: "Special Reporting Verbs Diagram",
    src: "/reported-speech/23.png",
    practiceHref: "/grammar/reported-speech/special-reporting-verbs",
    practiceLabel: "Special Verbs",
  },
  {
    page: 25,
    title: "Special Reporting Verbs Diagram",
    src: "/reported-speech/25.png",
    practiceHref: "/grammar/reported-speech/special-reporting-verbs",
    practiceLabel: "Special Verbs",
  },
  {
    page: 27,
    title: "Special Reporting Verbs Diagram",
    src: "/reported-speech/27.png",
    practiceHref: "/grammar/reported-speech/special-reporting-verbs",
    practiceLabel: "Special Verbs",
  },
  {
    page: 29,
    title: "Special Reporting Verbs Diagram",
    src: "/reported-speech/29.png",
    practiceHref: "/grammar/reported-speech/special-reporting-verbs",
    practiceLabel: "Special Verbs",
  },
  {
    page: 31,
    title: "Summary Sheet",
    src: "/reported-speech/31.png",
    practiceHref: "/grammar/reported-speech/mixed",
    practiceLabel: "Mixed Test",
  },
];

const TENSE_SHIFTS: TenseShiftRow[] = [
  { direct: "Present Simple", reported: "Past Simple" },
  { direct: "Present Continuous", reported: "Past Continuous" },
  { direct: "Present Perfect", reported: "Past Perfect" },
  { direct: "Present Perfect Continuous", reported: "Past Perfect Continuous" },
  { direct: "Past Simple", reported: "Past Perfect" },
  { direct: "Past Continuous", reported: "Past Perfect Continuous" },
  { direct: "will", reported: "would" },
  { direct: "can", reported: "could" },
];

const TIME_PLACE_SHIFTS: TimePlaceRow[] = [
  { direct: "now", reported: "then" },
  { direct: "today", reported: "that day" },
  { direct: "tonight", reported: "that night" },
  { direct: "yesterday", reported: "the day before / the previous day" },
  { direct: "tomorrow", reported: "the next day / the following day" },
  { direct: "this week / month / year", reported: "that week / month / year" },
  { direct: "last week / month / year", reported: "the week / month / year before" },
  { direct: "next week / month / year", reported: "the following / next week / month / year" },
  { direct: "ago", reported: "before" },
  { direct: "here", reported: "there" },
  { direct: "this / these", reported: "that / those" },
];

const PRACTICE_LINK_CLASS =
  "mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#98302d]/25 bg-[#98302d]/5 px-4 py-1.5 text-xs font-semibold text-[#98302d] transition-colors hover:bg-[#98302d] hover:text-white";

export default function ReportedSpeechPage() {
  const [activeId, setActiveId] = useState<string>("overview");
  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [brokenSlides, setBrokenSlides] = useState<Record<number, boolean>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    const sections = TOC_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const currentSlide = SLIDE_GALLERY[slideIndex];

  const handleJump = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className={`${plusJakartaSans.className} min-h-screen bg-[#fbf7f0] text-[#141414] antialiased`}
    >
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-5">
          <div>
            <Link
              href="/grammar"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#98302d] hover:underline"
            >
              ← Grammar Decks
            </Link>
            <h1
              className={`${lora.className} mt-2 text-3xl sm:text-4xl font-medium tracking-[-0.02em]`}
            >
              Reported Speech —{" "}
              <span className="italic text-[#98302d]">Direct &amp; Indirect Guide</span>
            </h1>
          </div>

          <a
            href={CANVA_REPORTED_SPEECH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-semibold text-[#141414] hover:border-[#98302d]"
          >
            Open Canva deck (35 slides) ↗
          </a>
        </div>

        <div className="grid gap-8 lg:grid-cols-[270px_minmax(0,1fr)] lg:items-start">
          <aside className="lg:sticky lg:top-6 rounded-2xl border border-black/10 bg-white p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#98302d]">
              Summary
            </p>
            <nav aria-label="Table of contents" className="mt-4 space-y-1">
              {TOC_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleJump(item.id)}
                    className={`block w-full rounded-lg px-3 py-1.5 text-left transition-colors ${
                      item.level === 1 ? "pl-6 text-xs" : "text-sm font-medium"
                    } ${
                      isActive
                        ? "bg-[#98302d]/10 text-[#98302d] font-semibold"
                        : "text-[#525252] hover:bg-black/5 hover:text-[#141414]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </aside>

          <main className="max-h-[78vh] overflow-y-auto rounded-2xl border border-black/10 bg-white p-6 sm:p-10 space-y-12 scroll-smooth">
            {/* Slide Deck Previewer */}
            <section className="rounded-2xl border border-black/10 bg-[#fbf7f0] p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#98302d]">
                    Canva Slide Images
                  </p>
                  <p className="text-sm font-semibold text-[#141414]">
                    Slide {currentSlide.page}: {currentSlide.title}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIndex((i) => (i - 1 + SLIDE_GALLERY.length) % SLIDE_GALLERY.length)
                    }
                    className="rounded-full border border-black/15 bg-white px-3 py-1 text-xs font-semibold hover:border-[#98302d]"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIndex((i) => (i + 1) % SLIDE_GALLERY.length)
                    }
                    className="rounded-full border border-black/15 bg-white px-3 py-1 text-xs font-semibold hover:border-[#98302d]"
                  >
                    Next →
                  </button>
                  {currentSlide.practiceHref && (
                    <Link
                      href={currentSlide.practiceHref}
                      className="rounded-full border border-[#98302d]/30 bg-white px-3.5 py-1 text-xs font-semibold text-[#98302d] transition-colors hover:bg-[#98302d] hover:text-white"
                    >
                      Practice now →
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="rounded-full bg-[#98302d] px-3 py-1 text-xs font-semibold text-white"
                  >
                    Zoom
                  </button>
                </div>
              </div>

              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-black/10 bg-[#f3efe9]">
                {!brokenSlides[currentSlide.page] ? (
                  <Image
                    src={currentSlide.src}
                    alt={`Reported Speech slide ${currentSlide.page}`}
                    fill
                    className="object-contain"
                    onError={() =>
                      setBrokenSlides((prev) => ({ ...prev, [currentSlide.page]: true }))
                    }
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-1 px-4 text-center text-xs text-[#525252]">
                    <span className="font-semibold">Missing public{currentSlide.src}</span>
                    <span>
                      Export slide {currentSlide.page} from Canva to enable visual preview.
                    </span>
                  </div>
                )}
              </div>
            </section>

            {/* Overview */}
            <section id="overview" className="scroll-mt-6 space-y-3">
              <h2 className={`${lora.className} text-2xl sm:text-3xl font-semibold`}>
                Overview
              </h2>
              <p className="text-sm leading-relaxed text-[#525252]">
                Reported speech is used to tell someone what another person said without
                repeating their exact words.
              </p>
              <div className="grid gap-3 sm:grid-cols-2 pt-1">
                <div className="rounded-xl border border-black/10 bg-[#fbf7f0] p-4 text-sm">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#98302d]">
                    Direct Speech
                  </p>
                  <p className="mt-1 font-medium">Tom said, &ldquo;I am tired.&rdquo;</p>
                </div>
                <div className="rounded-xl border border-black/10 bg-[#fbf7f0] p-4 text-sm">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#98302d]">
                    Reported Speech
                  </p>
                  <p className="mt-1 font-medium">Tom said that he was tired.</p>
                </div>
              </div>
            </section>

            {/* Steps */}
            <section id="steps" className="scroll-mt-6 space-y-3 border-t border-black/10 pt-8">
              <h2 className={`${lora.className} text-2xl font-semibold`}>
                Steps to Form Reported Speech
              </h2>
              <ol className="list-decimal space-y-1.5 pl-5 text-sm text-[#262626]">
                <li>Identify the type of sentence (statement, Yes/No, Wh-, command, request, special reporting verb).</li>
                <li>Change pronouns (I, you, we, my, your...) according to context.</li>
                <li>Backshift the tense when the reporting verb is in the past (said, told, asked).</li>
                <li>Change time and place expressions.</li>
              </ol>
            </section>

            {/* Backshift */}
            <section id="backshift" className="scroll-mt-6 space-y-4 border-t border-black/10 pt-8">
              <h2 className={`${lora.className} text-2xl font-semibold`}>
                Step 3 · Tense Backshift
              </h2>
              <div className="overflow-x-auto rounded-xl border border-black/10">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#fbf7f0] text-xs uppercase tracking-wider text-[#525252]">
                    <tr>
                      <th className="px-4 py-3">Direct Speech</th>
                      <th className="px-4 py-3">Reported Speech</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10">
                    {TENSE_SHIFTS.map((row) => (
                      <tr key={row.direct}>
                        <td className="px-4 py-2.5 font-medium">{row.direct}</td>
                        <td className="px-4 py-2.5 text-[#98302d] font-semibold">
                          -&gt; {row.reported}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Time & Place */}
            <section id="time-place" className="scroll-mt-6 space-y-4 border-t border-black/10 pt-8">
              <h2 className={`${lora.className} text-2xl font-semibold`}>
                Step 4 · Time &amp; Place Expressions
              </h2>
              <div className="overflow-x-auto rounded-xl border border-black/10">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#fbf7f0] text-xs uppercase tracking-wider text-[#525252]">
                    <tr>
                      <th className="px-4 py-3">Direct Speech</th>
                      <th className="px-4 py-3">Reported Speech</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10">
                    {TIME_PLACE_SHIFTS.map((row) => (
                      <tr key={row.direct}>
                        <td className="px-4 py-2.5 font-medium">{row.direct}</td>
                        <td className="px-4 py-2.5 text-[#98302d] font-semibold">
                          -&gt; {row.reported}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 1. Statements */}
            <section id="statements" className="scroll-mt-6 space-y-2 border-t border-black/10 pt-8">
              <h2 className={`${lora.className} text-2xl font-semibold`}>1. Statements</h2>
              <p className="text-sm font-semibold text-[#98302d]">
                Formula: S + said (that) + S + V
              </p>
              <p className="text-sm text-[#525252]">
                Example: She said, &ldquo;I am working here now.&rdquo; -&gt; She said (that) she was working there then.
              </p>
              <Link href="/grammar/reported-speech/statement" className={PRACTICE_LINK_CLASS}>
                Practice now (15 questions) →
              </Link>
            </section>

            {/* 2. Yes/No */}
            <section id="yes-no" className="scroll-mt-6 space-y-2 border-t border-black/10 pt-8">
              <h2 className={`${lora.className} text-2xl font-semibold`}>
                2. Yes/No Questions
              </h2>
              <p className="text-sm font-semibold text-[#98302d]">
                Formula: S + asked + (O) + if/whether + S + V
              </p>
              <p className="text-sm text-[#525252]">
                Example: She asked, &ldquo;Did you finish your homework yesterday?&rdquo; -&gt; She asked if I had finished my homework the day before.
              </p>
              <Link href="/grammar/reported-speech/yes-no-question" className={PRACTICE_LINK_CLASS}>
                Practice now (15 questions) →
              </Link>
            </section>

            {/* 3. Wh-Questions */}
            <section id="wh-questions" className="scroll-mt-6 space-y-2 border-t border-black/10 pt-8">
              <h2 className={`${lora.className} text-2xl font-semibold`}>
                3. Wh-Questions
              </h2>
              <p className="text-sm font-semibold text-[#98302d]">
                Formula: S + asked + (O) + Wh-word + S + V
              </p>
              <p className="text-sm text-[#525252]">
                Example: She asked, &ldquo;When will you visit this place tomorrow?&rdquo; -&gt; She asked when I would visit that place the next day.
              </p>
              <Link href="/grammar/reported-speech/wh-question" className={PRACTICE_LINK_CLASS}>
                Practice now (15 questions) →
              </Link>
            </section>

            {/* 4. Commands */}
            <section id="commands" className="scroll-mt-6 space-y-2 border-t border-black/10 pt-8">
              <h2 className={`${lora.className} text-2xl font-semibold`}>
                4. Commands &amp; Orders
              </h2>
              <p className="text-sm font-semibold text-[#98302d]">
                Formula: S + told/ordered + O + (not) to V-inf
              </p>
              <p className="text-sm text-[#525252]">
                Example: The teacher said, &ldquo;Come here tomorrow.&rdquo; -&gt; The teacher told me to come there the next day.
              </p>
              <Link href="/grammar/reported-speech/command-order" className={PRACTICE_LINK_CLASS}>
                Practice now (15 questions) →
              </Link>
            </section>

            {/* 5. Requests */}
            <section id="requests" className="scroll-mt-6 space-y-2 border-t border-black/10 pt-8">
              <h2 className={`${lora.className} text-2xl font-semibold`}>5. Requests</h2>
              <p className="text-sm font-semibold text-[#98302d]">
                Formula: S + asked/requested + O + (not) to V-inf
              </p>
              <ul className="list-disc space-y-1 pl-5 text-sm text-[#525252]">
                <li>Polite imperatives with &ldquo;Please...&rdquo;</li>
                <li>Negative requests with &ldquo;Please don&apos;t...&rdquo;</li>
                <li>Modal questions with &ldquo;Can / Could / Would you...?&rdquo;</li>
                <li>&ldquo;Would you mind + V-ing...?&rdquo;</li>
              </ul>
              <Link href="/grammar/reported-speech/request" className={PRACTICE_LINK_CLASS}>
                Practice now →
              </Link>
            </section>

            {/* 6. Special Reporting Verbs */}
            <section id="special-verbs" className="scroll-mt-6 space-y-2 border-t border-black/10 pt-8">
              <h2 className={`${lora.className} text-2xl font-semibold`}>
                6. Special Reporting Verbs
              </h2>
              <ul className="list-disc space-y-1 pl-5 text-sm text-[#262626]">
                <li>+ to V-inf (offer, promise, refuse, agree, volunteer)</li>
                <li>+ O + to V-inf (advise, remind, warn, encourage, invite)</li>
                <li>+ V-ing (suggest, deny, admit, recommend)</li>
                <li>+ preposition + V-ing (thank for, apologize for, congratulate on, accuse of)</li>
              </ul>
              <Link href="/grammar/reported-speech/special-reporting-verbs" className={PRACTICE_LINK_CLASS}>
                Practice now →
              </Link>
            </section>

            {/* Summary Sheet */}
            <section id="summary-sheet" className="scroll-mt-6 space-y-2 border-t border-black/10 pt-8">
              <h2 className={`${lora.className} text-2xl font-semibold`}>Summary Sheet</h2>
              <ol className="list-decimal space-y-1 pl-5 text-sm text-[#262626]">
                <li>Statement: S + said (that) + S + V</li>
                <li>Yes/No question: S + asked + (O) + if/whether + S + V</li>
                <li>Wh-question: S + asked + (O) + Wh-word + S + V</li>
                <li>Command &amp; Order: S + told/ordered + O + (not) to V</li>
                <li>Request: S + asked/requested + O + (not) to V</li>
                <li>Special Reporting Verbs: to V-inf / O + to V-inf / V-ing / Prep + V-ing</li>
              </ol>
            </section>

            {/* Mixed Test */}
            <section id="mixed-test" className="scroll-mt-6 space-y-3 border-t border-black/10 pt-8">
              <h2 className={`${lora.className} text-2xl font-semibold`}>
                Mixed Reported Speech Test
              </h2>
              <p className="text-sm text-[#525252]">
                Choose up to 10 consecutive questions from the 60-question pool and start a timed test when you are ready.
              </p>
              <Link
                href="/grammar/reported-speech/mixed"
                className="inline-flex items-center gap-2 rounded-full bg-[#98302d] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7d2624]"
              >
                Go to Mixed Test →
              </Link>
            </section>
          </main>
        </div>
      </div>

      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-2xl bg-white"
          >
            <Image
              src={currentSlide.src}
              alt={`Slide ${currentSlide.page} zoomed`}
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}