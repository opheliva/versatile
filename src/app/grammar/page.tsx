"use client";

import { useMemo, useState } from "react";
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

type GrammarTopic = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  href: string;
  thumbnailSrc: string;
  slidesLabel: string;
  status: "Ready" | "Coming soon";
  canvaUrl: string;
};

const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: "12-tenses",
    index: "01",
    title: "12 Tenses in English",
    subtitle: "Timeline, aspects, signal words, and comparative practice drills.",
    href: "/grammar/12-tenses",
    thumbnailSrc: "/thumbnail/12-tenses.png",
    slidesLabel: "122 slides",
    status: "Ready",
    canvaUrl: "https://canva.link/4uwhgrdsuwumjiy",
  },
  {
    id: "adj-order",
    index: "02",
    title: "Adjective Order",
    subtitle: "Modifier sequence, color intensity, and pattern descriptions.",
    href: "/grammar/adj-order",
    thumbnailSrc: "/thumbnail/adj-order.png",
    slidesLabel: "37 slides",
    status: "Ready",
    canvaUrl: "https://canva.link/uuh9j0znpqrnokh",
  },
  {
    id: "reported-speech",
    index: "03",
    title: "Reported Speech",
    subtitle: "Direct to indirect shifts, tense backshift, and reporting verbs.",
    href: "/grammar/reported-speech",
    thumbnailSrc: "/thumbnail/reported-speech.png",
    slidesLabel: "35 slides",
    status: "Ready",
    canvaUrl: "https://canva.link/130kxubwhs8uqxy",
  },
  {
    id: "relative-pronouns",
    index: "04",
    title: "Relative Pronouns and Relative Adverbs",
    subtitle: "Defining and non-defining clauses, antecedents, and omission rules.",
    href: "/grammar/relative-pronouns",
    thumbnailSrc: "/thumbnail/relative-pronouns.png",
    slidesLabel: "58 slides",
    status: "Ready",
    canvaUrl: "https://canva.link/msnz2nspgo7znlg",
  },
  {
    id: "passive-voice",
    index: "05",
    title: "Active Voice & Passive Voice",
    subtitle: "Agent vs. receiver focus across tenses and formal structures.",
    href: "/grammar/passive-voice",
    thumbnailSrc: "/thumbnail/passive-voice.png",
    slidesLabel: "44 slides",
    status: "Ready",
    canvaUrl: "https://canva.link/yv3m6ypop7f3tpx",
  },
  {
    id: "conditionals",
    index: "06",
    title: "Conditionals",
    subtitle: "Zero, first, second, third, and mixed hypothetical framing.",
    href: "/grammar/conditionals",
    thumbnailSrc: "/thumbnail/conditionals.png",
    slidesLabel: "9 slides",
    status: "Coming soon",
    canvaUrl: "https://canva.link/o4h0yof3n1wkvm1",
  },
  {
    id: "wish",
    index: "07",
    title: "Wish",
    subtitle: "Present regrets, past counterfactuals, and subtle tone shifts.",
    href: "/grammar/wish",
    thumbnailSrc: "/thumbnail/wish.png",
    slidesLabel: "Draft deck",
    status: "Coming soon",
    canvaUrl: "https://canva.link/c9xsj2zkmtxc8uq",
  },
];

type FilterMode = "All" | "Ready" | "Coming soon";

export default function GrammarHomePage() {
  const [filter, setFilter] = useState<FilterMode>("All");
  const [query, setQuery] = useState("");
  const [brokenThumbs, setBrokenThumbs] = useState<Record<string, boolean>>({});

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GRAMMAR_TOPICS.filter((topic) => {
      const matchesFilter = filter === "All" || topic.status === filter;
      const matchesQuery =
        !q ||
        topic.title.toLowerCase().includes(q) ||
        topic.subtitle.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  return (
    <div
      className={`${plusJakartaSans.className} min-h-screen flex flex-col bg-[#fbf7f0] text-[#141414] antialiased`}
    >
      <main className="mx-auto w-full max-w-7xl flex-1 px-5 sm:px-8 py-12 sm:py-16">
        <div className="flex flex-col gap-6 border-b border-black/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#525252]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#98302d]" />
              <span>Grammar Curriculum</span>
            </div>
            <h1
              className={`${lora.className} text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-[#141414]`}
            >
              Structured <span className="italic text-[#98302d]">Grammar</span> Decks
            </h1>
            <p className="max-w-xl text-sm sm:text-base text-[#525252]">
              Choose a core module to inspect formulas, review key rules, or open your
              Canva slide deck.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="inline-flex rounded-full border border-black/10 bg-white p-1">
              {(["All", "Ready", "Coming soon"] as FilterMode[]).map((mode) => {
                const active = filter === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setFilter(mode)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "bg-[#98302d] text-white"
                        : "text-[#525252] hover:text-[#141414]"
                    }`}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>

            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search grammar topic..."
              aria-label="Search grammar topic"
              className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm text-[#141414] placeholder:text-[#78716C] focus:border-[#98302d] focus:outline-none sm:w-60"
            />
          </div>
        </div>

        <section className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTopics.map((topic) => {
            const isComingSoon = topic.status === "Coming soon";
            const isBroken = brokenThumbs[topic.id];

            return (
              <article
                key={topic.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-black/10 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#98302d]/40 hover:shadow-[0_14px_32px_-18px_rgba(152,48,45,0.22)]"
              >
                <div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-black/5 bg-[#f3efe9]">
                    {!isBroken ? (
                      <Image
                        src={topic.thumbnailSrc}
                        alt={`${topic.title} first slide thumbnail`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        onError={() =>
                          setBrokenThumbs((prev) => ({ ...prev, [topic.id]: true }))
                        }
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center px-4 text-center text-xs font-medium text-[#525252]">
                        Missing public{topic.thumbnailSrc}
                      </div>
                    )}

                    <span className="absolute left-3 top-3 rounded-md bg-black/65 px-2 py-0.5 text-[11px] font-semibold tracking-[0.16em] text-white backdrop-blur-xs">
                      {topic.index}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          isComingSoon
                            ? "bg-black/5 text-[#525252]"
                            : "bg-[#98302d]/10 text-[#98302d]"
                        }`}
                      >
                        {topic.status}
                      </span>
                      <span className="text-xs font-medium text-[#78716C]">
                        {topic.slidesLabel}
                      </span>
                    </div>

                    <h2
                      className={`${lora.className} text-xl font-semibold leading-snug text-[#141414]`}
                    >
                      {topic.title}
                    </h2>

                    <p className="text-sm leading-relaxed text-[#525252]">
                      {topic.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-black/5 px-6 py-4">
                  <Link
                    href={topic.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#98302d] transition-colors hover:text-[#7d2624]"
                  >
                    <span>Open module</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </Link>

                  <a
                    href={topic.canvaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[#525252] underline-offset-4 hover:text-[#141414] hover:underline"
                  >
                    Canva deck
                  </a>
                </div>
              </article>
            );
          })}
        </section>

        {filteredTopics.length === 0 && (
          <div className="mt-12 rounded-2xl border border-dashed border-black/15 bg-white p-10 text-center text-sm text-[#525252]">
            No grammar modules match &ldquo;{query}&rdquo;.
          </div>
        )}
      </main>
    </div>
  );
}