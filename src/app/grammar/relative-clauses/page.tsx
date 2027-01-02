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

type RelativeWordRow = {
  word: string;
  category: "Pronoun" | "Adverb" | "Adjective (note)";
  usage: string;
  example: string;
};

type ReducedRow = {
  group: string;
  form: string;
  whenToUse: string;
  before: string;
  after: string;
};

type SlideItem = {
  page: number;
  title: string;
  src: string;
  practiceHref?: string;
  practiceLabel?: string;
};

const CANVA_RELATIVE_CLAUSES_URL = "#"; // TODO: Dán link Canva deck Relative Pronouns & Adverbs vào đây

const TOC_ITEMS: TocItem[] = [
  { id: "overview", label: "Clauses & Overview", level: 0 },
  { id: "relative-words", label: "Relative Words", level: 0 },
  { id: "defining-non-defining", label: "Defining vs. Non-defining", level: 0 },
  { id: "combine-sentences", label: "Sentence Combination", level: 0 },
  { id: "omission-prepositions", label: "Omission & Prepositions", level: 0 },
  { id: "omission", label: "Omission of Pronouns", level: 1 },
  { id: "prep-whom-which", label: "Preposition + Whom / Which", level: 1 },
  { id: "reduced-clauses", label: "Reduced Relative Clauses", level: 0 },
  { id: "reduced-participles", label: "A. Participle Phrases", level: 1 },
  { id: "reduced-infinitives", label: "B. Infinitive Phrases", level: 1 },
  { id: "reduced-other", label: "C. Other Phrases", level: 1 },
  { id: "summary-sheet", label: "Summary Sheet", level: 0 },
  { id: "mixed-test", label: "Mixed Test", level: 0 },
];

const SLIDE_GALLERY: SlideItem[] = [
  { page: 1, title: "Relative Pronouns and Relative Adverbs", src: "/relative-clauses/1.png" },
  { page: 3, title: "Clause vs. Phrase", src: "/relative-clauses/3.png" },
  { page: 4, title: "Types of Clauses", src: "/relative-clauses/4.png" },
  { page: 5, title: "Introducing Relative Clauses", src: "/relative-clauses/5.png" },
  { page: 7, title: "Overview of Relative Clauses", src: "/relative-clauses/7.png" },
  { page: 8, title: "What Are Relative Pronouns?", src: "/relative-clauses/8.png" },
  { page: 9, title: "Types of Relative Pronouns", src: "/relative-clauses/9.png" },
  { page: 10, title: "Who, Whom, and Whose", src: "/relative-clauses/10.png" },
  { page: 11, title: "Which and That", src: "/relative-clauses/11.png" },
  { page: 12, title: "What Are Relative Adverbs?", src: "/relative-clauses/12.png" },
  { page: 13, title: "Types of Relative Adverbs", src: "/relative-clauses/13.png" },
  {
    page: 14,
    title: "When, Where, and Why",
    src: "/relative-clauses/14.png",
    practiceHref: "/grammar/relative-clauses/relative-words",
    practiceLabel: "Fill in the Blanks",
  },
  { page: 17, title: "Defining Relative Clauses", src: "/relative-clauses/17.png" },
  { page: 18, title: "Non-defining Relative Clauses", src: "/relative-clauses/18.png" },
  {
    page: 19,
    title: "Defining vs. Non-defining",
    src: "/relative-clauses/19.png",
    practiceHref: "/grammar/relative-clauses/defining-non-defining",
    practiceLabel: "Fill in the Blanks",
  },
  {
    page: 22,
    title: "Sentence Combination",
    src: "/relative-clauses/22.png",
    practiceHref: "/grammar/relative-clauses/combine",
    practiceLabel: "Combine Sentences",
  },
  {
    page: 24,
    title: "Omission of Relative Pronouns",
    src: "/relative-clauses/24.png",
    practiceHref: "/grammar/relative-clauses/omission",
    practiceLabel: "Omission",
  },
  {
    page: 27,
    title: "Preposition + Whom / Which",
    src: "/relative-clauses/27.png",
    practiceHref: "/grammar/relative-clauses/prep-whom-which",
    practiceLabel: "Prepositions",
  },
  { page: 29, title: "Reduced Relative Clauses Overview", src: "/relative-clauses/29.png" },
  {
    page: 30,
    title: "Participle: V-ing",
    src: "/relative-clauses/30.png",
    practiceHref: "/grammar/relative-clauses/reduced-participles",
    practiceLabel: "Participles",
  },
  {
    page: 32,
    title: "Participle: V3/ed",
    src: "/relative-clauses/32.png",
    practiceHref: "/grammar/relative-clauses/reduced-participles",
    practiceLabel: "Participles",
  },
   {
    page: 34,
    title: "Participle: Having + V3",
    src: "/relative-clauses/34.png",
    practiceHref: "/grammar/relative-clauses/reduced-participles",
    practiceLabel: "Participles",
  },     
   {
    page: 36,
    title: "Participle: Being + V3",
    src: "/relative-clauses/36.png",
    practiceHref: "/grammar/relative-clauses/reduced-participles",
    practiceLabel: "Participles",
  }, 
  {
    page: 39,
    title: "Infinitive: To V-inf",
    src: "/relative-clauses/39.png",
    practiceHref: "/grammar/relative-clauses/reduced-infinitives",
    practiceLabel: "Infinitives",
  },
  {
    page: 41,
    title: "Infinitive: To be + V3",
    src: "/relative-clauses/41.png",
    practiceHref: "/grammar/relative-clauses/reduced-infinitives",
    practiceLabel: "Infinitives",
  },
   {
    page: 43,
    title: "Infinitive: To have + V3",
    src: "/relative-clauses/43.png",
    practiceHref: "/grammar/relative-clauses/reduced-infinitives",
    practiceLabel: "Infinitives",
  },     
   {
    page: 46,
    title: "Adjective phrase",
    src: "/relative-clauses/46.png",
    practiceHref: "/grammar/relative-clauses/reduced-other",
    practiceLabel: "Others",
  }, 
   {
    page: 48,
    title: "Prepositional phrase",
    src: "/relative-clauses/48.png",
    practiceHref: "/grammar/relative-clauses/reduced-other",
    practiceLabel: "Others",
  }, 
   {
    page: 50,
    title: "Noun phrase",
    src: "/relative-clauses/50.png",
    practiceHref: "/grammar/relative-clauses/reduced-other",
    practiceLabel: "Others",
  }, 
  {
    page: 53,
    title: "Summary",
    src: "/relative-clauses/53.png",
    practiceHref: "/grammar/relative-clauses/mixed",
    practiceLabel: "Summary",
  },
];

const RELATIVE_WORDS: RelativeWordRow[] = [
  {
    word: "who",
    category: "Pronoun",
    usage: "People (and personified animals/things) as subject.",
    example: "The musician who wrote this song is amazing.",
  },
  {
    word: "whom",
    category: "Pronoun",
    usage: "People as object of a verb or preposition.",
    example: "Elaine is someone whom my brother admires.",
  },
  {
    word: "whose",
    category: "Pronoun",
    usage: "Possession for people, animals, or things.",
    example: "That's the girl whose performance outshined everyone.",
  },
  {
    word: "which",
    category: "Pronoun",
    usage: "Animals, things, and ideas.",
    example: "My radio, which is very old, isn't worth much.",
  },
  {
    word: "that",
    category: "Pronoun",
    usage: "People, animals, or things — defining clauses only.",
    example: "This is the genre that I want to listen to.",
  },
  {
    word: "where",
    category: "Adverb",
    usage: "Specific place (= in/at/on which).",
    example: "The hotel where we stayed was excellent.",
  },
  {
    word: "when",
    category: "Adverb",
    usage: "Time (= on/at/in which).",
    example: "I remember the time when I had my first recital.",
  },
  {
    word: "why",
    category: "Adverb",
    usage: "Reason (= for which).",
    example: "Do you know the reason why she left?",
  },
  {
    word: "whose / which / what",
    category: "Adjective (note)",
    usage: "Listed in the deck's mind map; focus on standard relative clauses in tests.",
    example: "See slide 53 for deck classification.",
  },
];

const REDUCED_PARTICIPLES: ReducedRow[] = [
  {
    group: "Present participle",
    form: "V-ing",
    whenToUse: "Active / ongoing action by the noun",
    before: "The girl who is standing near the door is my sister.",
    after: "The girl standing near the door is my sister.",
  },
  {
    group: "Past participle",
    form: "V3/ed",
    whenToUse: "Passive relative clause (completed / general)",
    before: "The book which was written by J.K. Rowling is famous.",
    after: "The book written by J.K. Rowling is famous.",
  },
  {
    group: "Perfect participle",
    form: "Having + V3",
    whenToUse: "Action completed before another action",
    before: "The man who had finished his work went home.",
    after: "The man having finished his work went home.",
  },
  {
    group: "Passive participle",
    form: "Being + V3",
    whenToUse: "Passive action in progress",
    before: "The house which is being built near my school is large.",
    after: "The house being built near my school is very large.",
  },
];

const REDUCED_INFINITIVES: ReducedRow[] = [
  {
    group: "Active infinitive",
    form: "to V-inf",
    whenToUse: "After ordinals, superlatives, the first/last/only (active)",
    before: "She was the first student who answered the question.",
    after: "She was the first student to answer the question.",
  },
  {
    group: "Passive infinitive",
    form: "to be + V3",
    whenToUse: "Noun receives action (needed / planned / scheduled)",
    before: "The documents which need to be signed are on the desk.",
    after: "The documents to be signed are on the desk.",
  },
  {
    group: "Perfect infinitive",
    form: "to have + V3",
    whenToUse: "Emphasize an action completed before a reference point",
    before: "She was the first woman who had won the award.",
    after: "She was the first woman to have won the award.",
  },
];

const REDUCED_OTHER: ReducedRow[] = [
  {
    group: "Adjective phrase",
    form: "adj + complement",
    whenToUse: "Drop relative pronoun + be before an adjective phrase",
    before: "Students who are interested in English can join.",
    after: "Students interested in English can join.",
  },
  {
    group: "Prepositional phrase",
    form: "prep + noun phrase",
    whenToUse: "Drop relative pronoun + be before location/appearance",
    before: "The man who is in the black suit is my teacher.",
    after: "The man in the black suit is my teacher.",
  },
  {
    group: "Noun phrase",
    form: "appositive NP",
    whenToUse: "Non-defining be + NP gives extra identity info",
    before: "John, who is a famous doctor, lives next door.",
    after: "John, a famous doctor, lives next door.",
  },
];

const PRACTICE_LINK_CLASS =
  "mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#98302d]/25 bg-[#98302d]/5 px-4 py-1.5 text-xs font-semibold text-[#98302d] transition-colors hover:bg-[#98302d] hover:text-white";

export default function RelativePronounsPage() {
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
              Relative Pronouns &amp; Adverbs —{" "}
              <span className="italic text-[#98302d]">Complete Guide</span>
            </h1>
          </div>

          <a
            href={CANVA_RELATIVE_CLAUSES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-semibold text-[#141414] hover:border-[#98302d]"
          >
            Open Canva deck (58 pages) ↗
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
                      setSlideIndex(
                        (i) => (i - 1 + SLIDE_GALLERY.length) % SLIDE_GALLERY.length
                      )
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
                    alt={`Relative Clauses slide ${currentSlide.page}`}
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

            {/* Clauses & Overview */}
            <section id="overview" className="scroll-mt-6 space-y-4">
              <h2 className={`${lora.className} text-2xl sm:text-3xl font-semibold`}>
                Clauses &amp; Overview
              </h2>
              <p className="text-sm leading-relaxed text-[#525252]">
                A <strong>clause</strong> has both a subject and a predicate (verb). A{" "}
                <strong>phrase</strong> lacks a finite verb acting on a subject. Relative
                clauses are <strong>adjective clauses</strong> (a type of dependent clause)
                that modify a noun or pronoun.
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-black/10 bg-[#fbf7f0] p-4 text-sm">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#98302d]">
                    Independent Clause
                  </p>
                  <p className="mt-1 text-xs text-[#525252]">
                    Can stand alone as a complete sentence.
                  </p>
                  <p className="mt-2 font-medium">The singer performed an amazing song.</p>
                </div>
                <div className="rounded-xl border border-black/10 bg-[#fbf7f0] p-4 text-sm">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#98302d]">
                    Dependent Clause (Adjective / Relative)
                  </p>
                  <p className="mt-1 text-xs text-[#525252]">
                    Cannot stand alone; modifies a noun/pronoun.
                  </p>
                  <p className="mt-2 font-medium">
                    ...who has a beautiful voice...
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-black/10 bg-white p-4 text-xs text-[#525252]">
                <strong className="text-[#141414]">Other dependent clause types:</strong>{" "}
                Noun clauses and adverb clauses (shown in the deck&apos;s clause tree).
              </div>
            </section>

            {/* Relative Words */}
            <section
              id="relative-words"
              className="scroll-mt-6 space-y-4 border-t border-black/10 pt-8"
            >
              <h2 className={`${lora.className} text-2xl font-semibold`}>
                Relative Pronouns &amp; Relative Adverbs
              </h2>
              <div className="overflow-x-auto rounded-xl border border-black/10">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#fbf7f0] text-xs uppercase tracking-wider text-[#525252]">
                    <tr>
                      <th className="px-4 py-3">Word</th>
                      <th className="px-4 py-3">Type</th>
                      <th className="px-4 py-3">Usage</th>
                      <th className="px-4 py-3">Example</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10">
                    {RELATIVE_WORDS.map((row) => (
                      <tr key={row.word}>
                        <td className="px-4 py-2.5 font-semibold text-[#98302d] whitespace-nowrap">
                          {row.word}
                        </td>
                        <td className="px-4 py-2.5 text-xs text-[#525252] whitespace-nowrap">
                          {row.category}
                        </td>
                        <td className="px-4 py-2.5 text-xs text-[#262626]">{row.usage}</td>
                        <td className="px-4 py-2.5 text-xs text-[#525252]">{row.example}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Link href="/grammar/relative-clauses/relative-words" className={PRACTICE_LINK_CLASS}>
                Practice now →
              </Link>
            </section>

            {/* Defining vs Non-defining */}
            <section
              id="defining-non-defining"
              className="scroll-mt-6 space-y-4 border-t border-black/10 pt-8"
            >
              <h2 className={`${lora.className} text-2xl font-semibold`}>
                Defining vs. Non-defining Clauses
              </h2>
              <div className="overflow-x-auto rounded-xl border border-black/10">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#fbf7f0] text-xs uppercase tracking-wider text-[#525252]">
                    <tr>
                      <th className="px-4 py-3">Feature</th>
                      <th className="px-4 py-3">Defining</th>
                      <th className="px-4 py-3">Non-defining</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10 text-xs">
                    <tr>
                      <td className="px-4 py-2.5 font-semibold">Information</td>
                      <td className="px-4 py-2.5">Essential (identifies the noun)</td>
                      <td className="px-4 py-2.5">Extra (noun is already clear)</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold">Commas</td>
                      <td className="px-4 py-2.5">No commas</td>
                      <td className="px-4 py-2.5">Set off with commas</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold">Use &ldquo;that&rdquo;</td>
                      <td className="px-4 py-2.5 text-[#1f6f54] font-semibold">Yes</td>
                      <td className="px-4 py-2.5 text-[#98302d] font-semibold">No</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold">Omit object pronoun</td>
                      <td className="px-4 py-2.5 text-[#1f6f54] font-semibold">Yes</td>
                      <td className="px-4 py-2.5 text-[#98302d] font-semibold">No</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 text-xs">
                <div className="rounded-xl border border-black/10 bg-[#fbf7f0] p-3.5">
                  <span className="font-bold text-[#98302d]">Defining:</span> My brother who
                  lives in Japan is a doctor. (2+ brothers)
                </div>
                <div className="rounded-xl border border-black/10 bg-[#fbf7f0] p-3.5">
                  <span className="font-bold text-[#98302d]">Non-defining:</span> My brother,
                  who lives in Japan, is a doctor. (1 brother)
                </div>
              </div>
              <Link href="/grammar/relative-clauses/defining-non-defining" className={PRACTICE_LINK_CLASS}>
                Practice now (30 questions) →
              </Link>
            </section>

            {/* Sentence Combination */}
            <section
              id="combine-sentences"
              className="scroll-mt-6 space-y-3 border-t border-black/10 pt-8"
            >
              <h2 className={`${lora.className} text-2xl font-semibold`}>
                Sentence Combination (4 Steps)
              </h2>
              <ol className="list-decimal space-y-1 pl-5 text-sm text-[#262626]">
                <li>Find the common noun.</li>
                <li>Identify its function: Subject, Object, Possession, Place, or Time.</li>
                <li>Choose the relative word (who, whom, which, that, whose, where, when, why).</li>
                <li>Combine: Noun + Relative Clause (add commas if non-defining).</li>
              </ol>
              <Link href="/grammar/relative-clauses/combine" className={PRACTICE_LINK_CLASS}>
                Practice  now (15 questions) →
              </Link>
            </section>

            {/* Omission & Prepositions */}
            <section
              id="omission-prepositions"
              className="scroll-mt-6 space-y-6 border-t border-black/10 pt-8"
            >
              <h2 className={`${lora.className} text-2xl font-semibold`}>
                Omission &amp; Prepositions
              </h2>

              <div id="omission" className="scroll-mt-6 space-y-1.5">
                <h3 className={`${lora.className} text-lg font-semibold`}>
                  Omission of Relative Pronouns
                </h3>
                <p className="text-sm text-[#525252]">
                  Omit <strong>who, whom, which, or that</strong> when it functions as the{" "}
                  <strong>object</strong> of a defining relative clause.
                </p>
                <p className="text-xs font-medium text-[#141414]">
                  The book (that) I bought is interesting. · Subject pronouns cannot be omitted.
                </p>
                <Link href="/grammar/relative-clauses/omission" className={PRACTICE_LINK_CLASS}>
                  Practice now (30 questions) →
                </Link>
              </div>

              <div id="prep-whom-which" className="scroll-mt-6 space-y-1.5">
                <h3 className={`${lora.className} text-lg font-semibold`}>
                  Preposition + Whom / Which
                </h3>
                <p className="text-sm font-semibold text-[#98302d]">
                  Formula: Noun + preposition + whom/which + S + V
                </p>
                <p className="text-xs text-[#525252]">
                  This is the company for which I work. · I spoke to the professor to whom I sent
                  the draft.
                </p>
                <Link
                  href="/grammar/relative-clauses/prepositions"
                  className={PRACTICE_LINK_CLASS}
                >
                  Practice now (15 questions)→
                </Link>
              </div>
            </section>

            {/* Reduced Relative Clauses */}
            <section
              id="reduced-clauses"
              className="scroll-mt-6 space-y-6 border-t border-black/10 pt-8"
            >
              <h2 className={`${lora.className} text-2xl font-semibold`}>
                Reduced Relative Clauses
              </h2>

              <div id="reduced-participles" className="scroll-mt-6 space-y-2.5">
                <h3 className={`${lora.className} text-lg font-semibold`}>
                  A. Participle Phrases
                </h3>
                <div className="overflow-x-auto rounded-xl border border-black/10">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#fbf7f0] uppercase tracking-wider text-[#525252]">
                      <tr>
                        <th className="px-3 py-2.5">Type</th>
                        <th className="px-3 py-2.5">Form</th>
                        <th className="px-3 py-2.5">Before → After</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/10">
                      {REDUCED_PARTICIPLES.map((r) => (
                        <tr key={r.group}>
                          <td className="px-3 py-2.5 font-semibold whitespace-nowrap">
                            {r.group}
                          </td>
                          <td className="px-3 py-2.5 font-semibold text-[#98302d] whitespace-nowrap">
                            {r.form}
                          </td>
                          <td className="px-3 py-2.5">
                            <div className="text-[#525252]">{r.before}</div>
                            <div className="font-medium text-[#141414]">→ {r.after}</div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <Link
                  href="/grammar/relative-clauses/reduced-participles"
                  className={PRACTICE_LINK_CLASS}
                >
                  Practice now (20 questions)→
                </Link>                
              </div>

              <div id="reduced-infinitives" className="scroll-mt-6 space-y-2.5">
                <h3 className={`${lora.className} text-lg font-semibold`}>
                  B. Infinitive Phrases
                </h3>
                <div className="overflow-x-auto rounded-xl border border-black/10">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#fbf7f0] uppercase tracking-wider text-[#525252]">
                      <tr>
                        <th className="px-3 py-2.5">Type</th>
                        <th className="px-3 py-2.5">Form</th>
                        <th className="px-3 py-2.5">Before → After</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/10">
                      {REDUCED_INFINITIVES.map((r) => (
                        <tr key={r.group}>
                          <td className="px-3 py-2.5 font-semibold whitespace-nowrap">
                            {r.group}
                          </td>
                          <td className="px-3 py-2.5 font-semibold text-[#98302d] whitespace-nowrap">
                            {r.form}
                          </td>
                          <td className="px-3 py-2.5">
                            <div className="text-[#525252]">{r.before}</div>
                            <div className="font-medium text-[#141414]">→ {r.after}</div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <Link
                  href="/grammar/relative-clauses/reduced-infinitives"
                  className={PRACTICE_LINK_CLASS}
                >
                  Practice now (20 questions)→
                </Link>                
              </div>

              <div id="reduced-other" className="scroll-mt-6 space-y-2.5">
                <h3 className={`${lora.className} text-lg font-semibold`}>
                  C. Other Phrases
                </h3>
                <div className="overflow-x-auto rounded-xl border border-black/10">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#fbf7f0] uppercase tracking-wider text-[#525252]">
                      <tr>
                        <th className="px-3 py-2.5">Type</th>
                        <th className="px-3 py-2.5">Form</th>
                        <th className="px-3 py-2.5">Before → After</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/10">
                      {REDUCED_OTHER.map((r) => (
                        <tr key={r.group}>
                          <td className="px-3 py-2.5 font-semibold whitespace-nowrap">
                            {r.group}
                          </td>
                          <td className="px-3 py-2.5 font-semibold text-[#98302d] whitespace-nowrap">
                            {r.form}
                          </td>
                          <td className="px-3 py-2.5">
                            <div className="text-[#525252]">{r.before}</div>
                            <div className="font-medium text-[#141414]">→ {r.after}</div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <Link href="/grammar/relative-clauses/reduced-other" className={PRACTICE_LINK_CLASS}>
                  Practice now (20 questions)→
                </Link>
              </div>
            </section>

            {/* Summary Sheet */}
            <section
              id="summary-sheet"
              className="scroll-mt-6 space-y-2 border-t border-black/10 pt-8"
            >
              <h2 className={`${lora.className} text-2xl font-semibold`}>Summary Sheet</h2>
              <ol className="list-decimal space-y-1 pl-5 text-sm text-[#262626]">
                <li>Clauses: Independent vs. Dependent (Noun, Adjective/Relative, Adverb)</li>
                <li>Relative words: who, whom, whose, which, that · where, when, why</li>
                <li>Defining (no commas, that OK, omit object) vs. Non-defining (commas, no that)</li>
                <li>Omission (object only) &amp; Preposition + whom/which</li>
                <li>Reduced clauses: Participles (V-ing, V3/ed, having + V3, being + V3), Infinitives, Adjective/Prep/Noun phrases</li>
              </ol>
            </section>

            {/* Mixed Relative Clauses Test */}
            <section
              id="mixed-test"
              className="scroll-mt-6 space-y-3 border-t border-black/10 pt-8"
            >
              <h2 className={`${lora.className} text-2xl font-semibold`}>
                Practice &amp; Mixed Review
              </h2>
              <p className="text-sm text-[#525252]">
                Choose up to 10 consecutive questions from the 60-question pool and start a timed test when you are ready.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <Link
                  href="/grammar/relative-clauses/mixed"
                  className="rounded-full bg-[#98302d] px-5 py-2 text-xs font-semibold text-white hover:bg-[#7d2624]"
                >
                  Go to Mixed Test →
                </Link>
              </div>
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