"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { lora, plusJakartaSans } from "@/lib/fonts";

type TocItem = {
  id: string;
  label: string;
  level: 0 | 1;
};

type TenseStructureRow = {
  tense: string;
  passive: string;
  activeEx: string;
  passiveEx: string;
};

type ModalPassiveRow = {
  active: string;
  passive: string;
  example: string;
};

type ReportingTenseRow = {
  tense: string;
  activePrefix: string;
  activeVerb: string;
  activeSuffix: string;
  passivePrefix: string;
  passiveVerb: string;
  passiveSuffix: string;
};

type ReportingTableSection = {
  id: string;
  title: string;
  subtitle: string;
  rows: ReportingTenseRow[];
};

type SlideItem = {
  page: number;
  title: string;
  src: string;
  practiceHref?: string;
  practiceLabel?: string;
};

const CANVA_ACTIVE_PASSIVE_URL = "#"; // TODO: Dán link Canva deck Active & Passive Voice vào đây

const TOC_ITEMS: TocItem[] = [
  { id: "overview", label: "Overview", level: 0 },
  { id: "when-to-use", label: "When to Use Passive", level: 0 },
  { id: "tense-structures", label: "Passive Tense Structures", level: 0 },
  { id: "questions", label: "Questions in Passive", level: 0 },
  { id: "yes-no-q", label: "Yes/No Questions", level: 1 },
  { id: "wh-q", label: "WH-Questions", level: 1 },
  { id: "who-subject", label: "Who = Subject", level: 1 },
  { id: "who-object", label: "Who = Object", level: 1 },
  { id: "two-objects", label: "Sentences with Two Objects", level: 0 },
  { id: "reporting-verbs", label: "Passive Reporting Verbs", level: 0 },
  { id: "reporting-modals", label: "Modal Verbs (Type 2)", level: 1 },
  { id: "reporting-present-simple", label: "Present Simple (Type 2)", level: 1 },
  { id: "reporting-past-simple", label: "Past Simple (Type 2)", level: 1 },
  { id: "reporting-present-perfect", label: "Present Perfect (Type 2)", level: 1 },
  { id: "reporting-past-perfect", label: "Past Perfect (Type 2)", level: 1 },
  { id: "reporting-future-simple", label: "Future Simple (Type 2)", level: 1 },
  { id: "summary-sheet", label: "Summary Sheet", level: 0 },
  { id: "mixed-test", label: "Mixed Test (40 Questions)", level: 0 },
];

const SLIDE_GALLERY: SlideItem[] = [
  { page: 1, title: "Active Voice & Passive Voice", src: "/passive-voice/1.png" },
  { page: 3, title: "When do we use the passive?", src: "/passive-voice/3.png" },
  { page: 4, title: "Active ↔ Passive Diagram", src: "/passive-voice/4.png" },
  { page: 5, title: "Passive Voice Structures", src: "/passive-voice/5.png" },
  {
    page: 6,
    title: "Examples Across Tenses",
    src: "/passive-voice/6.png",
    practiceHref: "/grammar/passive-voice/statement",
    practiceLabel: "Tense Structures",
  },
  {
    page: 17,
    title: "Questions: Yes/No",
    src: "/passive-voice/17.png",
    practiceHref: "/grammar/passive-voice/questions",
    practiceLabel: "Questions",
  },
  {
    page: 19,
    title: "Questions: WH-Question",
    src: "/passive-voice/19.png",
    practiceHref: "/grammar/passive-voice/questions",
    practiceLabel: "Questions",
  },
  {
    page: 21,
    title: "Questions: Who = Subject",
    src: "/passive-voice/21.png",
    practiceHref: "/grammar/passive-voice/questions",
    practiceLabel: "Questions",
  },
  {
    page: 22,
    title: "Questions: Who = Subject",
    src: "/passive-voice/22.png",
    practiceHref: "/grammar/passive-voice/questions",
    practiceLabel: "Questions",
  },
  {
    page: 24,
    title: "Questions: Who = Object",
    src: "/passive-voice/24.png",
    practiceHref: "/grammar/passive-voice/questions",
    practiceLabel: "Questions",
  },
  {
    page: 26,
    title: "Sentences with Two Objects",
    src: "/passive-voice/26.png",
    practiceHref: "/grammar/passive-voice/two-objects",
    practiceLabel: "Two Objects",
  },
  {
    page: 28,
    title: "Passive Reporting Verbs",
    src: "/passive-voice/28.png",
    practiceHref: "/grammar/passive-voice/reporting-verbs",
    practiceLabel: "Reporting Verbs",
  },
  { page: 29, title: "Reporting Verbs: Type 1", src: "/passive-voice/29.png" },
  { page: 30, title: "Reporting Verbs: Type 2 (Modal Verbs)", src: "/passive-voice/30.png" },
  { page: 31, title: "Reporting Verbs: Type 2 (Present Simple)", src: "/passive-voice/31.png" },
  {
    page: 32,
    title: "Reporting Verbs: Type 2 (Present Simple)",
    src: "/passive-voice/32.png",
    practiceHref: "/grammar/passive-voice/reporting-verbs",
    practiceLabel: "Reporting Verbs",
  },
  {
    page: 34,
    title: "Reporting Verbs: Type 2 (Past Simple)",
    src: "/passive-voice/34.png",
    practiceHref: "/grammar/passive-voice/reporting-verbs",
    practiceLabel: "Reporting Verbs",
  },
  {
    page: 40,
    title: "Summary",
    src: "/passive-voice/40.png",
    practiceHref: "/grammar/passive-voice/mixed",
    practiceLabel: "Mixed Test",
  },
];

const TENSE_STRUCTURES: TenseStructureRow[] = [
  {
    tense: "Present Simple",
    passive: "S + am/is/are + V3/ed",
    activeEx: "Tom cleans the room.",
    passiveEx: "The room is cleaned by Tom.",
  },
  {
    tense: "Present Continuous",
    passive: "S + am/is/are + being + V3/ed",
    activeEx: "Tom is cleaning the room.",
    passiveEx: "The room is being cleaned by Tom.",
  },
  {
    tense: "Present Perfect",
    passive: "S + have/has + been + V3/ed",
    activeEx: "Tom has cleaned the room.",
    passiveEx: "The room has been cleaned by Tom.",
  },
  {
    tense: "Past Simple",
    passive: "S + was/were + V3/ed",
    activeEx: "Tom cleaned the room.",
    passiveEx: "The room was cleaned by Tom.",
  },
  {
    tense: "Past Continuous",
    passive: "S + was/were + being + V3/ed",
    activeEx: "Tom was cleaning the room.",
    passiveEx: "The room was being cleaned by Tom.",
  },
  {
    tense: "Past Perfect",
    passive: "S + had + been + V3/ed",
    activeEx: "Tom had cleaned the room.",
    passiveEx: "The room had been cleaned by Tom.",
  },
  {
    tense: "Future Simple",
    passive: "S + will + be + V3/ed",
    activeEx: "Tom will clean the room.",
    passiveEx: "The room will be cleaned by Tom.",
  },
  {
    tense: "Be Going To",
    passive: "S + am/is/are + going to + be + V3/ed",
    activeEx: "Tom is going to clean the room.",
    passiveEx: "The room is going to be cleaned by Tom.",
  },
  {
    tense: "Modal Verbs",
    passive: "S + modal verb + be + V3/ed",
    activeEx: "Tom can clean the room.",
    passiveEx: "The room can be cleaned by Tom.",
  },
  {
    tense: "Future Perfect",
    passive: "S + will + have + been + V3/ed",
    activeEx: "They will have finished the report.",
    passiveEx: "The report will have been finished.",
  },
];

const MODAL_PASSIVES: ModalPassiveRow[] = [
  {
    active: "can / could",
    passive: "to be able to",
    example: "He is said to be able to speak five languages.",
  },
  {
    active: "may",
    passive: "to be allowed to",
    example: "Students are said to be allowed to use dictionaries.",
  },
  {
    active: "might",
    passive: "to be likely to / to possibly / to be allowed to",
    example: "She is believed to possibly pass the exam.",
  },
  {
    active: "must",
    passive: "to have to",
    example: "He is said to have to wear a uniform.",
  },
  {
    active: "should",
    passive: "to be supposed to / ought to",
    example: "Children are said to be supposed to respect their parents.",
  },
  {
    active: "ought to",
    passive: "to be expected to / ought to",
    example: "He is said to be expected to apologize.",
  },
  {
    active: "shall",
    passive: "to be expected to / to be required to",
    example: "He is said to be required to obey.",
  },
  {
    active: "have to / need to",
    passive: "to have to / to need to",
    example: "She is said to have to work overtime.",
  },
  {
    active: "needn't",
    passive: "not to need to",
    example: "He is said not to need to come early.",
  },
  {
    active: "had better",
    passive: "to be advised to / be better off + V-ing",
    example: "He is said to be better off seeing a doctor.",
  },
];

function buildReportingRows(
  reportingActive: string,
  reportingPassive: string
): ReportingTenseRow[] {
  return [
    {
      tense: "Present Simple",
      activePrefix: `${reportingActive} that he `,
      activeVerb: "lives",
      activeSuffix: " in London.",
      passivePrefix: `He ${reportingPassive} to `,
      passiveVerb: "live",
      passiveSuffix: " in London.",
    },
    {
      tense: "Present Continuous",
      activePrefix: `${reportingActive} that he `,
      activeVerb: "is living",
      activeSuffix: " in London.",
      passivePrefix: `He ${reportingPassive} to `,
      passiveVerb: "be living",
      passiveSuffix: " in London.",
    },
    {
      tense: "Present Perfect",
      activePrefix: `${reportingActive} that he `,
      activeVerb: "has lived",
      activeSuffix: " in London.",
      passivePrefix: `He ${reportingPassive} to `,
      passiveVerb: "have lived",
      passiveSuffix: " in London.",
    },
    {
      tense: "Past Simple",
      activePrefix: `${reportingActive} that he `,
      activeVerb: "lived",
      activeSuffix: " in London.",
      passivePrefix: `He ${reportingPassive} to `,
      passiveVerb: "have lived",
      passiveSuffix: " in London.",
    },
    {
      tense: "Past Continuous",
      activePrefix: `${reportingActive} that he `,
      activeVerb: "was living",
      activeSuffix: " in London.",
      passivePrefix: `He ${reportingPassive} to `,
      passiveVerb: "have been living",
      passiveSuffix: " in London.",
    },
    {
      tense: "Past Perfect",
      activePrefix: `${reportingActive} that he `,
      activeVerb: "had lived",
      activeSuffix: " in London.",
      passivePrefix: `He ${reportingPassive} to `,
      passiveVerb: "have lived",
      passiveSuffix: " in London.",
    },
    {
      tense: "Future Simple",
      activePrefix: `${reportingActive} that he `,
      activeVerb: "will live",
      activeSuffix: " in London.",
      passivePrefix: `He ${reportingPassive} to `,
      passiveVerb: "live",
      passiveSuffix: " in London.",
    },
    {
      tense: "Be Going To",
      activePrefix: `${reportingActive} that he `,
      activeVerb: "is going to live",
      activeSuffix: " in London.",
      passivePrefix: `He ${reportingPassive} to `,
      passiveVerb: "be going to live",
      passiveSuffix: " in London.",
    },
    {
      tense: "Modal Verbs",
      activePrefix: `${reportingActive} that he `,
      activeVerb: "can live",
      activeSuffix: " in London.",
      passivePrefix: `He ${reportingPassive} to `,
      passiveVerb: "be able to live",
      passiveSuffix: " in London.",
    },
  ];
}

const REPORTING_TENSE_TABLES: ReportingTableSection[] = [
  {
    id: "reporting-present-simple",
    title: "Present Simple (Type 2)",
    subtitle: "Reporting verb: is/are said · Clause tenses in Active vs. Passive",
    rows: buildReportingRows("People say", "is said"),
  },
  {
    id: "reporting-past-simple",
    title: "Past Simple (Type 2)",
    subtitle: "Reporting verb: was/were said · Clause tenses in Active vs. Passive",
    rows: buildReportingRows("People said", "was said"),
  },
  {
    id: "reporting-present-perfect",
    title: "Present Perfect (Type 2)",
    subtitle: "Reporting verb: has/have been said · Clause tenses in Active vs. Passive",
    rows: buildReportingRows("People have said", "has been said"),
  },
  {
    id: "reporting-past-perfect",
    title: "Past Perfect (Type 2)",
    subtitle: "Reporting verb: had been said · Clause tenses in Active vs. Passive",
    rows: buildReportingRows("People had said", "had been said"),
  },
  {
    id: "reporting-future-simple",
    title: "Future Simple (Type 2)",
    subtitle: "Reporting verb: will be said · Clause tenses in Active vs. Passive",
    rows: buildReportingRows("People will say", "will be said"),
  },
];

const PRACTICE_LINK_CLASS =
  "mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#98302d]/25 bg-[#98302d]/5 px-4 py-1.5 text-xs font-semibold text-[#98302d] transition-colors hover:bg-[#98302d] hover:text-white";

export default function ActivePassiveVoicePage() {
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
              Active &amp; Passive Voice —{" "}
              <span className="italic text-[#98302d]">Complete Guide</span>
            </h1>
          </div>

          <a
            href={CANVA_ACTIVE_PASSIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-semibold text-[#141414] hover:border-[#98302d]"
          >
            Open Canva deck (43 slides) ↗
          </a>
        </div>

        <div className="grid gap-8 lg:grid-cols-[270px_minmax(0,1fr)] lg:items-start">
          {/* Sticky Summary Sidebar */}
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

          {/* Main Content */}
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
                    alt={`Active and Passive Voice slide ${currentSlide.page}`}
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
                Active and passive voice are two ways of constructing sentences. When A does B,
                you can focus on the doer (active) or the receiver of the action (passive).
              </p>
              <div className="grid gap-3 sm:grid-cols-2 pt-1">
                <div className="rounded-xl border border-black/10 bg-[#fbf7f0] p-4 text-sm">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#98302d]">
                    Active Voice
                  </p>
                  <p className="mt-1 text-xs text-[#525252]">
                    Subject performs the action.
                  </p>
                  <p className="mt-2 font-medium">
                    Tom cleaned the room at home yesterday.
                  </p>
                </div>
                <div className="rounded-xl border border-black/10 bg-[#fbf7f0] p-4 text-sm">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#98302d]">
                    Passive Voice
                  </p>
                  <p className="mt-1 text-xs text-[#525252]">
                    Subject receives the action (to be + V3/ed).
                  </p>
                  <p className="mt-2 font-medium">
                    The room was cleaned by Tom at home yesterday.
                  </p>
                </div>
              </div>
            </section>

            {/* When to Use */}
            <section id="when-to-use" className="scroll-mt-6 space-y-3 border-t border-black/10 pt-8">
              <h2 className={`${lora.className} text-2xl font-semibold`}>
                When Do We Use the Passive?
              </h2>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-[#262626]">
                <li>
                  <strong>The doer is unknown:</strong> My bike was stolen.
                </li>
                <li>
                  <strong>The doer is unimportant:</strong> English is spoken all over the world.
                </li>
                <li>
                  <strong>The doer is obvious:</strong> The thief was arrested.
                </li>
                <li>
                  <strong>Focus on the action, not the doer:</strong> The bridge was built in 2020.
                </li>
                <li>
                  <strong>Formal, scientific, or academic writing:</strong> The experiment was conducted in a laboratory.
                </li>
              </ul>
            </section>

            {/* Tense Structures */}
            <section id="tense-structures" className="scroll-mt-6 space-y-4 border-t border-black/10 pt-8">
              <h2 className={`${lora.className} text-2xl font-semibold`}>
                Passive Voice Structures (All Tenses)
              </h2>
              <div className="overflow-x-auto rounded-xl border border-black/10">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#fbf7f0] text-xs uppercase tracking-wider text-[#525252]">
                    <tr>
                      <th className="px-4 py-3">Tense</th>
                      <th className="px-4 py-3">Passive Formula</th>
                      <th className="px-4 py-3">Active → Passive Example</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10">
                    {TENSE_STRUCTURES.map((row) => (
                      <tr key={row.tense}>
                        <td className="px-4 py-2.5 font-medium whitespace-nowrap">
                          {row.tense}
                        </td>
                        <td className="px-4 py-2.5 text-[#98302d] font-semibold">
                          {row.passive}
                        </td>
                        <td className="px-4 py-2.5 text-xs text-[#525252]">
                          <div>{row.activeEx}</div>
                          <div className="font-medium text-[#141414]">→ {row.passiveEx}</div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <Link href="/grammar/passive-voice/statement" className={PRACTICE_LINK_CLASS}>
                Practice now (60 questions) →
              </Link>
            </section>

            {/* Questions in Passive */}
            <section id="questions" className="scroll-mt-6 space-y-6 border-t border-black/10 pt-8">
              <h2 className={`${lora.className} text-2xl font-semibold`}>
                Questions in Passive
              </h2>

              <div id="yes-no-q" className="scroll-mt-6 space-y-1">
                <h3 className={`${lora.className} text-lg font-semibold`}>
                  Yes/No Questions
                </h3>
                <p className="text-sm font-semibold text-[#98302d]">
                  Formula: To be / Auxiliary + S + (be/been/being) + V3/ed + (by O)?
                </p>
                <p className="text-sm text-[#525252]">
                  Did Tom break the window? → Was the window broken by Tom?
                </p>
              </div>

              <div id="wh-q" className="scroll-mt-6 space-y-1">
                <h3 className={`${lora.className} text-lg font-semibold`}>
                  WH-Questions (what, where, when, how, which...)
                </h3>
                <p className="text-sm font-semibold text-[#98302d]">
                  Formula: WH-word + to be / auxiliary + S + V3/ed?
                </p>
                <p className="text-sm text-[#525252]">
                  Where do they make these cars? → Where are these cars made?
                </p>
              </div>

              <div id="who-subject" className="scroll-mt-6 space-y-1">
                <h3 className={`${lora.className} text-lg font-semibold`}>
                  Who = Subject
                </h3>
                <p className="text-sm font-semibold text-[#98302d]">
                  Informal: Who + to be + S + V3/ed + by? · Formal: By whom + to be + S + V3/ed?
                </p>
                <p className="text-sm text-[#525252]">
                  Who wrote this book? → Who was this book written by? / By whom was this book written?
                </p>
              </div>

              <div id="who-object" className="scroll-mt-6 space-y-1">
                <h3 className={`${lora.className} text-lg font-semibold`}>
                  Who = Object
                </h3>
                <p className="text-sm font-semibold text-[#98302d]">
                  Formula: Who + to be + V3/ed + by O?
                </p>
                <p className="text-sm text-[#525252]">
                  Who did John invite? → Who was invited by John?
                </p>
              </div>

              <Link href="/grammar/passive-voice/questions" className={PRACTICE_LINK_CLASS}>
                Practice Questions →
              </Link>
            </section>

            {/* Sentences with Two Objects */}
            <section id="two-objects" className="scroll-mt-6 space-y-3 border-t border-black/10 pt-8">
              <h2 className={`${lora.className} text-2xl font-semibold`}>
                Sentences with Two Objects
              </h2>
              <p className="text-sm text-[#525252]">
                Active: My father gave me (indirect object) a gift (direct object).
              </p>
              <ul className="list-disc space-y-1 pl-5 text-sm text-[#262626]">
                <li>
                  <strong>Passive 1:</strong> I was given a gift by my father.
                </li>
                <li>
                  <strong>Passive 2 (add preposition):</strong> A gift was given <strong>to</strong> me by my father.
                </li>
              </ul>
              <p className="text-xs text-[#525252]">
                Most verbs use <strong>to</strong>. Exceptions: <strong>buy → for</strong>, <strong>ask → of</strong>.
              </p>
              <Link href="/grammar/passive-voice/two-objects" className={PRACTICE_LINK_CLASS}>
                Practice Two Objects (15 questions) →
              </Link>
            </section>

            {/* Passive Reporting Verbs */}
            <section id="reporting-verbs" className="scroll-mt-6 space-y-6 border-t border-black/10 pt-8">
              <h2 className={`${lora.className} text-2xl font-semibold`}>
                Passive Reporting Verbs
              </h2>
              <p className="text-sm text-[#525252]">
                Used to report what people say, think, believe, know, report, etc. without mentioning the doer.
                Active: <em>People believe that he is honest.</em>
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-black/10 bg-[#fbf7f0] p-4 text-sm">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#98302d]">
                    Type 1
                  </p>
                  <p className="mt-1 font-semibold">It + passive reporting verb + that + clause</p>
                  <p className="mt-1 text-xs text-[#525252]">
                    It is believed that he is honest. (Also works with was said, has been said, had been said, will be said.)
                  </p>
                </div>
                <div className="rounded-xl border border-black/10 bg-[#fbf7f0] p-4 text-sm">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#98302d]">
                    Type 2
                  </p>
                  <p className="mt-1 font-semibold">S + passive reporting verb + to V-inf</p>
                  <p className="mt-1 text-xs text-[#525252]">
                    Same/later time: <strong>to V-inf / to be V-ing</strong>. Earlier time: <strong>to have V3 / to have been V-ing</strong>.
                  </p>
                </div>
              </div>

              {/* 1. Modal Verbs (Type 2) */}
              <div id="reporting-modals" className="scroll-mt-6 pt-2 space-y-3">
                <h3 className={`${lora.className} text-lg font-semibold`}>
                  Type 2 · Modal Verbs Mapping
                </h3>
                <div className="overflow-x-auto rounded-xl border border-black/10">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#fbf7f0] text-xs uppercase tracking-wider text-[#525252]">
                      <tr>
                        <th className="px-4 py-2.5">Active Modal</th>
                        <th className="px-4 py-2.5">Passive Equivalent</th>
                        <th className="px-4 py-2.5">Example</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/10">
                      {MODAL_PASSIVES.map((row) => (
                        <tr key={row.active}>
                          <td className="px-4 py-2 font-medium whitespace-nowrap">
                            {row.active}
                          </td>
                          <td className="px-4 py-2 text-[#98302d] font-semibold">
                            → {row.passive}
                          </td>
                          <td className="px-4 py-2 text-xs text-[#525252]">
                            {row.example}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 2. 5 Tense Tables (Type 2) */}
              <div className="space-y-6">
                {REPORTING_TENSE_TABLES.map((sec) => (
                  <div
                    key={sec.id}
                    id={sec.id}
                    className="scroll-mt-6 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className={`${lora.className} text-lg font-semibold`}>
                          Type 2 · {sec.title.replace(" (Type 2)", "")}
                        </h3>
                        <p className="text-xs text-[#525252]">{sec.subtitle}</p>
                      </div>
                      <span className="rounded-full bg-[#98302d]/10 px-3 py-0.5 text-xs font-semibold text-[#98302d]">
                        Type 2
                      </span>
                    </div>

                    <div className="overflow-x-auto rounded-xl border border-black/10">
                      <table className="w-full text-left text-sm">
                        <thead className="bg-[#fbf7f0] text-xs uppercase tracking-wider text-[#525252]">
                          <tr>
                            <th className="px-4 py-2.5">Tenses</th>
                            <th className="px-4 py-2.5">Active</th>
                            <th className="px-4 py-2.5">Passive</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-black/10">
                          {sec.rows.map((row) => (
                            <tr key={row.tense} className="hover:bg-[#fbf7f0]/60">
                              <td className="px-4 py-2 font-medium whitespace-nowrap text-[#98302d]">
                                {row.tense}
                              </td>
                              <td className="px-4 py-2 text-xs text-[#141414]">
                                {row.activePrefix}
                                <span className="font-semibold text-[#98302d]">
                                  {row.activeVerb}
                                </span>
                                {row.activeSuffix}
                              </td>
                              <td className="px-4 py-2 text-xs text-[#141414]">
                                → {row.passivePrefix}
                                <span className="font-semibold text-[#1f6f54]">
                                  {row.passiveVerb}
                                </span>
                                {row.passiveSuffix}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>

              <Link href="/grammar/passive-voice/reporting-verbs" className={PRACTICE_LINK_CLASS}>
                Practice Passive Reporting Verbs →
              </Link>
            </section>

            {/* Summary Sheet */}
            <section id="summary-sheet" className="scroll-mt-6 space-y-2 border-t border-black/10 pt-8">
              <h2 className={`${lora.className} text-2xl font-semibold`}>Summary Sheet</h2>
              <ol className="list-decimal space-y-1 pl-5 text-sm text-[#262626]">
                <li>Present Simple Passive · Present Continuous Passive · Present Perfect Passive</li>
                <li>Past Simple Passive · Past Continuous Passive · Past Perfect Passive</li>
                <li>Future Simple Passive · Be Going To Passive · Modal Verbs Passive · Future Perfect Passive</li>
                <li>Questions in Passive (Yes/No, WH-question, Who = Subject, Who = Object)</li>
                <li>Sentences with Two Objects (most verbs use <em>to</em>; buy → <em>for</em>, ask → <em>of</em>)</li>
                <li>Passive Reporting Verbs (5 tenses · Type 1 &amp; Type 2)</li>
              </ol>
            </section>

            {/* Mixed Test */}
            <section id="mixed-test" className="scroll-mt-6 space-y-3 border-t border-black/10 pt-8">
              <h2 className={`${lora.className} text-2xl font-semibold`}>
                Mixed Passive Voice Test
              </h2>
              <p className="text-sm text-[#525252]">
                40 mixed active-to-passive transformation questions covering all tenses, questions, two objects, and reporting verbs.
              </p>
              <Link
                href="/grammar/passive-voice/mixed"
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