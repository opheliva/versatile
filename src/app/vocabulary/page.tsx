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

type VocabSubTopic = {
  slug: string;
  label: string;
};

type VocabTopic = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  href: string;
  thumbnailSrc: string;
  category: VocabCategory;
  subTopics?: VocabSubTopic[];
  canvaUrl?: string;
};

function makeSubTopics(baseHref: string, slugs: string[]): VocabSubTopic[] {
  return slugs.map((slug) => ({
    slug: `${baseHref}/${slug}`,
    label: slug,
  }));
}

const VOCAB_TOPICS: VocabTopic[] = [
  {
    id: "cooking-ingredients",
    index: "01",
    title: "Cooking Ingredients",
    subtitle: "Produce, grains, proteins, herbs, and spices for everyday recipes.",
    href: "/vocabulary/cooking-ingredients",
    thumbnailSrc: "/thumbnail/cooking-ingredients.png",
    category: "Vocabulary",
    canvaUrl: "https://canva.link/nnev8jg0x2k3101",
    subTopics: makeSubTopics("/vocabulary/cooking-ingredients", [
      "fruits",
      "vegetables",
      "grains-and-cereals",
      "legumes",
      "herbs",
      "meat-and-poultry",
      "seafood",
      "seasoning-and-spices",
    ]),
  },
  {
    id: "food",
    index: "02",
    title: "Food",
    subtitle: "Cooking techniques, baked goods, drinks, partitives, and taste adjectives.",
    href: "/vocabulary/food",
    thumbnailSrc: "/thumbnail/food.png",
    category: "Vocabulary",
    canvaUrl: "https://canva.link/kjfzdada4y3rmid",
    subTopics: makeSubTopics("/vocabulary/food", [
      "cooking-methods",
      "bakery-and-bread",
      "drinks-and-baverages",
      "food-partitives",
      "food-adj",
    ]),
  },
  {
    id: "family",
    index: "03",
    title: "Family",
    subtitle: "Kinship terms, generations, and household relationships.",
    href: "/vocabulary/family",
    thumbnailSrc: "/thumbnail/family.png",
    category: "Vocabulary",
    canvaUrl: "https://canva.link/edr5b0prk6xiflh",
  },
  {
    id: "feelings-and-emotions",
    index: "04",
    title: "Feelings and Emotions",
    subtitle: "Nuanced moods, reactions, and emotional intensity.",
    href: "/vocabulary/feelings-and-emotions",
    thumbnailSrc: "/thumbnail/feelings-and-emotions.png",
    category: "Vocabulary",
    canvaUrl: "https://canva.link/ffmbhw1dpc18lej",
  },
  {
    id: "home",
    index: "05",
    title: "Home",
    subtitle: "Rooms, furniture, appliances, and outdoor spaces.",
    href: "/vocabulary/home",
    thumbnailSrc: "/thumbnail/home.png",
    category: "Vocabulary",
    canvaUrl: "https://canva.link/4353zs4kup9pmd2",
    subTopics: makeSubTopics("/vocabulary/home", [
      "types-of-room",
      "living-room",
      "kitchen",
      "bedroom",
      "bathroom",
      "garden",
    ]),
  },
  {
    id: "body-postures",
    index: "06",
    title: "Body Postures",
    subtitle: "Stances, movements, and physical positions.",
    href: "/vocabulary/body-postures",
    thumbnailSrc: "/thumbnail/body-postures.png",
    category: "Vocabulary",
    canvaUrl: "https://canva.link/62ujsa021qucuh0",
  },
  {
    id: "facial-expressions",
    index: "07",
    title: "Facial Expressions",
    subtitle: "Micro-expressions, glances, and non-verbal cues.",
    href: "/vocabulary/facial-expressions",
    thumbnailSrc: "/thumbnail/facial-expressions.png",
    category: "Vocabulary",
    canvaUrl: "https://canva.link/62ujsa021qucuh0",
  },
  {
    id: "colors",
    index: "08",
    title: "Colors",
    subtitle: "Shades, tones, and descriptive color pairings.",
    href: "/vocabulary/colors",
    thumbnailSrc: "/thumbnail/colors.png",
    category: "Vocabulary",
    canvaUrl: "https://canva.link/uuh9j0znpqrnokh",
  },
  {
    id: "shapes",
    index: "09",
    title: "Shapes",
    subtitle: "Geometric forms, contours, and spatial descriptions.",
    href: "/vocabulary/shapes",
    thumbnailSrc: "/thumbnail/shapes.png",
    category: "Vocabulary",
    canvaUrl: "https://canva.link/uuh9j0znpqrnokh",
  },
  {
    id: "idioms",
    index: "10",
    title: "Idioms",
    subtitle: "Figurative expressions, natural imagery, and conversational usage.",
    href: "/vocabulary/idioms",
    thumbnailSrc: "/thumbnail/idioms.png",
    category: "Idioms",
    canvaUrl: "https://canva.link/ujiero5c11wi24h",
  },
  {
    id: "animals",
    index: "11",
    title: "Animals",
    subtitle: "Pets, farm animals, and birds vocabulary.",
    href: "/vocabulary/animals",
    thumbnailSrc: "/thumbnail/pets-and-farmanimals.png",
    category: "Vocabulary",
    canvaUrl: "https://canva.link/27iv3ojimx4dxm4",
    subTopics: makeSubTopics("/vocabulary/animals", [
      "pets-and-farmanimals",
      "birds",
    ]),
  },
  {
    id: "functional-expressions",
    index: "12",
    title: "What is lexical chunks?",
    subtitle: "Core concepts of lexical chunks and practical functional expressions.",
    href: "/vocabulary/functional-expressions",
    thumbnailSrc: "/thumbnail/what-is-lexical-chunks.png",
    category: "Functional Expressions",
    canvaUrl: "https://canva.link/w1sti9wdc8vop3z",
  },
];

const FILTER_MODES: FilterMode[] = [
  "All Vocabulary",
  "Collocations",
  "Phrasal Verbs",
  "Idioms",
  "Functional Expressions",
];

export default function VocabularyHomePage() {
  const [filter, setFilter] = useState<FilterMode>("All Vocabulary");
  const [query, setQuery] = useState("");
  const [brokenThumbs, setBrokenThumbs] = useState<Record<string, boolean>>({});
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VOCAB_TOPICS.filter((topic) => {
      const matchesFilter =
        filter === "All Vocabulary" || topic.category === filter;
      const matchesSubTopic = topic.subTopics?.some((sub) =>
        sub.label.toLowerCase().includes(q)
      );
      const matchesQuery =
        !q ||
        topic.title.toLowerCase().includes(q) ||
        topic.subtitle.toLowerCase().includes(q) ||
        topic.href.toLowerCase().includes(q) ||
        Boolean(matchesSubTopic);
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  const toggleSubTopics = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      className={`${plusJakartaSans.className} min-h-screen flex flex-col bg-[#fbf7f0] text-[#141414] antialiased`}
    >
      <main className="mx-auto w-full max-w-7xl flex-1 px-5 sm:px-8 py-12 sm:py-16">
        <div className="flex flex-col gap-6 border-b border-black/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#525252]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#98302d]" />
              <span>Vocabulary Curriculum</span>
            </div>
            <h1
              className={`${lora.className} text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-[#141414]`}
            >
              Structured <span className="italic text-[#98302d]">Vocabulary</span> Decks
            </h1>
            <p className="max-w-xl text-sm sm:text-base text-[#525252]">
              Browse topical decks, sub-lessons, idioms, and functional expressions, or
              open your Canva slide deck.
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

            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topic or sub-lesson..."
              aria-label="Search vocabulary topic"
              className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm text-[#141414] placeholder:text-[#78716C] focus:border-[#98302d] focus:outline-none sm:w-72 self-start lg:self-end"
            />
          </div>
        </div>

        <section className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTopics.map((topic) => {
            const isBroken = brokenThumbs[topic.id];
            const hasSubTopics = Boolean(topic.subTopics?.length);
            const isExpanded = Boolean(expandedCards[topic.id]);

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
                        {hasSubTopics
                          ? `${topic.subTopics!.length} sub-lessons`
                          : "Single deck"}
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

                    {hasSubTopics && (
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => toggleSubTopics(topic.id)}
                          className="text-xs font-semibold text-[#98302d] hover:underline"
                        >
                          {isExpanded ? "Hide sub-lessons ↑" : "View sub-lessons ↓"}
                        </button>

                        {isExpanded && (
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {topic.subTopics!.map((sub) => (
                              <Link
                                key={sub.slug}
                                href={sub.slug}
                                className="rounded-full border border-black/10 bg-[#fbf7f0] px-2.5 py-1 text-[11px] font-medium text-[#262626] hover:border-[#98302d]/50 hover:text-[#98302d]"
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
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

                  {topic.canvaUrl && (
                    <a
                      href={topic.canvaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-[#525252] underline-offset-4 hover:text-[#141414] hover:underline"
                    >
                      Canva deck
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </section>

        {filteredTopics.length === 0 && (
          <div className="mt-12 rounded-2xl border border-dashed border-black/15 bg-white p-10 text-center text-sm text-[#525252]">
            No vocabulary modules match &ldquo;{query}&rdquo; in {filter}.
          </div>
        )}
      </main>
    </div>
  );
}