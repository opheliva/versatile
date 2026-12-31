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

type IngredientSubTopic = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  href: string;
  thumbnailSrc: string;
  category: VocabCategory;
  canvaUrl: string;
};

const CANVA_COOKING_INGREDIENTS_URL = "https://canva.link/nnev8jg0x2k3101";

const COOKING_INGREDIENT_TOPICS: IngredientSubTopic[] = [
  {
    id: "fruits",
    index: "1.1",
    title: "Fruits",
    subtitle: "Citrus, berries, tropical produce, and culinary fruit pairings.",
    href: "/vocabulary/cooking-ingredients/fruits",
    thumbnailSrc: "/thumbnail/fruits.png",
    category: "Vocabulary",
    canvaUrl: CANVA_COOKING_INGREDIENTS_URL,
  },
  {
    id: "vegetables",
    index: "1.2",
    title: "Vegetables",
    subtitle: "Leafy greens, root crops, nightshades, and prep vocabulary.",
    href: "/vocabulary/cooking-ingredients/vegetables",
    thumbnailSrc: "/thumbnail/vegetables.png",
    category: "Vocabulary",
    canvaUrl: CANVA_COOKING_INGREDIENTS_URL,
  },
  {
    id: "grains-and-cereals",
    index: "1.3",
    title: "Grains and Cereals",
    subtitle: "Rice varieties, oats, wheat, barley, and whole-grain staples.",
    href: "/vocabulary/cooking-ingredients/grains-and-cereals",
    thumbnailSrc: "/thumbnail/grains-and-cereals.png",
    category: "Vocabulary",
    canvaUrl: CANVA_COOKING_INGREDIENTS_URL,
  },
  {
    id: "legumes",
    index: "1.4",
    title: "Legumes",
    subtitle: "Lentils, chickpeas, black beans, soybeans, and plant proteins.",
    href: "/vocabulary/cooking-ingredients/legumes",
    thumbnailSrc: "/thumbnail/legumes.png",
    category: "Vocabulary",
    canvaUrl: CANVA_COOKING_INGREDIENTS_URL,
  },
  {
    id: "herbs",
    index: "1.5",
    title: "Herbs",
    subtitle: "Fresh aromatics like basil, cilantro, thyme, rosemary, and mint.",
    href: "/vocabulary/cooking-ingredients/herbs",
    thumbnailSrc: "/thumbnail/herbs.png",
    category: "Vocabulary",
    canvaUrl: CANVA_COOKING_INGREDIENTS_URL,
  },
  {
    id: "meat-and-poultry",
    index: "1.6",
    title: "Meat and Poultry",
    subtitle: "Cuts of beef, pork, lamb, chicken, duck, and doneness terms.",
    href: "/vocabulary/cooking-ingredients/meat-and-poultry",
    thumbnailSrc: "/thumbnail/meat-and-poultry.png",
    category: "Vocabulary",
    canvaUrl: CANVA_COOKING_INGREDIENTS_URL,
  },
  {
    id: "seafood",
    index: "1.7",
    title: "Seafood",
    subtitle: "White fish, fatty fish, shellfish, mollusks, and freshness cues.",
    href: "/vocabulary/cooking-ingredients/seafood",
    thumbnailSrc: "/thumbnail/seafood.png",
    category: "Vocabulary",
    canvaUrl: CANVA_COOKING_INGREDIENTS_URL,
  },
  {
    id: "seasoning-and-spices",
    index: "1.8",
    title: "Seasoning and Spices",
    subtitle: "Whole spices, ground blends, salts, vinegars, and flavor profiles.",
    href: "/vocabulary/cooking-ingredients/seasoning-and-spices",
    thumbnailSrc: "/thumbnail/seasoning-and-spices.png",
    category: "Vocabulary",
    canvaUrl: CANVA_COOKING_INGREDIENTS_URL,
  },
];

const FILTER_MODES: FilterMode[] = [
  "All Vocabulary",
  "Collocations",
  "Phrasal Verbs",
  "Idioms",
  "Functional Expressions",
];

export default function CookingIngredientsPage() {
  const [filter, setFilter] = useState<FilterMode>("All Vocabulary");
  const [query, setQuery] = useState("");
  const [brokenThumbs, setBrokenThumbs] = useState<Record<string, boolean>>({});

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COOKING_INGREDIENT_TOPICS.filter((topic) => {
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
              <span>01 · Cooking Ingredients</span>
            </div>
            <h1
              className={`${lora.className} text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-[#141414]`}
            >
              Cooking <span className="italic text-[#98302d]">Ingredients</span> Decks
            </h1>
            <p className="max-w-xl text-sm sm:text-base text-[#525252]">
              Explore all 8 sub-lessons from fruits and vegetables to seafood and spices,
              or jump straight into the shared Canva deck.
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
                aria-label="Search cooking ingredient sub-lesson"
                className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm text-[#141414] placeholder:text-[#78716C] focus:border-[#98302d] focus:outline-none sm:w-64"
              />
              <a
                href={CANVA_COOKING_INGREDIENTS_URL}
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
            No cooking ingredient sub-lessons match &ldquo;{query}&rdquo; in {filter}.
          </div>
        )}
      </main>
    </div>
  );
}