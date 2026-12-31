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

type VocabCategory =
  | "Vocabulary"
  | "Collocations"
  | "Phrasal Verbs"
  | "Idioms"
  | "Functional Expressions";

type FilterMode = "All Vocabulary" | VocabCategory;

type FoodSubTopic = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  href: string;
  thumbnailSrc: string;
  category: VocabCategory;
  canvaUrl: string;
};

const CANVA_FOOD_URL = "https://canva.link/kjfzdada4y3rmid";

const FOOD_SUB_TOPICS: FoodSubTopic[] = [
  {
    id: "cooking-methods",
    index: "2.1",
    title: "Cooking Methods",
    subtitle: "Boiling, steaming, roasting, braising, searing, and heat techniques.",
    href: "/vocabulary/food/cooking-methods",
    thumbnailSrc: "/thumbnail/cooking-methods.png",
    category: "Vocabulary",
    canvaUrl: CANVA_FOOD_URL,
  },
  {
    id: "bakery-and-bread",
    index: "2.2",
    title: "Bakery and Bread",
    subtitle: "Sourdough, pastries, loaves, crusts, and patisserie essentials.",
    href: "/vocabulary/food/bakery-and-bread",
    thumbnailSrc: "/thumbnail/bakery-and-bread.png",
    category: "Vocabulary",
    canvaUrl: CANVA_FOOD_URL,
  },
  {
    id: "drinks-and-baverages",
    index: "2.3",
    title: "Drinks and Beverages",
    subtitle: "Coffee, tea, infusions, juices, and everyday cafe orders.",
    href: "/vocabulary/food/drinks-and-baverages",
    thumbnailSrc: "/thumbnail/drinks-and-baverages.png",
    category: "Vocabulary",
    canvaUrl: CANVA_FOOD_URL,
  },
  {
    id: "food-partitives",
    index: "2.4",
    title: "Food Partitives",
    subtitle: "A loaf of, a slice of, a clove of, a pinch of, and quantity nouns.",
    href: "/vocabulary/food/food-partitives",
    thumbnailSrc: "/thumbnail/food-partitives.png",
    category: "Vocabulary",
    canvaUrl: CANVA_FOOD_URL,
  },
  {
    id: "food-adj",
    index: "2.5",
    title: "Food Adjectives",
    subtitle: "Crispy, savory, tangy, tender, bland, and sensory descriptions.",
    href: "/vocabulary/food/food-adj",
    thumbnailSrc: "/thumbnail/food-adj.png",
    category: "Vocabulary",
    canvaUrl: CANVA_FOOD_URL,
  },
];

const FILTER_MODES: FilterMode[] = [
  "All Vocabulary",
  "Collocations",
  "Phrasal Verbs",
  "Idioms",
  "Functional Expressions",
];

export default function FoodPage() {
  const [filter, setFilter] = useState<FilterMode>("All Vocabulary");
  const [query, setQuery] = useState("");
  const [brokenThumbs, setBrokenThumbs] = useState<Record<string, boolean>>({});

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FOOD_SUB_TOPICS.filter((topic) => {
      const matchesFilter =
        filter === "All Vocabulary" || topic.category === filter;
      const matchesQuery =
        !q ||
        topic.title.toLowerCase().includes(q) ||
        topic.subtitle.toLowerCase().includes(q) ||
        topic.href.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  return (
    <div
      className={`${plusJakartaSans.className} min-h-screen flex flex-col bg-[#fbf7f0] text-[#141414] antialiased`}
    >
      <main className="mx-auto w-full max-w-7xl flex-1 px-5 sm:px-8 py-12 sm:py-16">
        <div className="mb-6">
          <Link
            href="/vocabulary"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-[#98302d] hover:underline"
          >
            ← All Vocabulary
          </Link>
        </div>

        <div className="flex flex-col gap-6 border-b border-black/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#525252]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#98302d]" />
              <span>02 · Food</span>
            </div>
            <h1
              className={`${lora.className} text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-[#141414]`}
            >
              Food <span className="italic text-[#98302d]">Sub-Lessons</span> Decks
            </h1>
            <p className="max-w-xl text-sm sm:text-base text-[#525252]">
              Explore cooking methods, bakery items, beverages, partitives, and taste
              adjectives, or jump straight into the Canva deck.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap rounded-2xl sm:rounded-full border border-black/10 bg-white p-1">
              {FILTER_MODES.map((mode) => {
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

            <div className="flex flex-wrap items-center gap-3 lg:justify-end">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sub-lesson..."
                aria-label="Search food sub-lesson"
                className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm text-[#141414] placeholder:text-[#78716C] focus:border-[#98302d] focus:outline-none sm:w-64"
              />
              <a
                href={CANVA_FOOD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-semibold text-[#141414] hover:border-[#98302d]"
              >
                Canva deck ↗
              </a>
            </div>
          </div>
        </div>

        <section className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTopics.map((topic) => {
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
                        alt={`${topic.title} thumbnail`}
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
                      <span className="rounded-full bg-[#98302d]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#98302d]">
                        {topic.category}
                      </span>
                      <span className="text-xs font-medium text-[#78716C]">
                        Sub-lesson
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
                    <span>Open sub-lesson</span>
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
            No food sub-lessons match &ldquo;{query}&rdquo; in {filter}.
          </div>
        )}
      </main>
    </div>
  );
}