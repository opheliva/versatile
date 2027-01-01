"use client";
import Image from "next/image";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { lora, plusJakartaSans } from "@/lib/fonts";

const features = [
  {
    index: "01",
    title: "Grammar",
    desc: "Structured rules from basics to advanced, built for real comprehension.",
    href: "/grammar",
  },
  {
    index: "02",
    title: "Vocabulary",
    desc: "Curated words and expressions learned through clear visual context.",
    href: "/vocabulary",
  },
  {
    index: "03",
    title: "Mindmap",
    desc: "See the entire system at a glance and connect every concept.",
    href: "/mindmap",
  },
  {
    index: "04",
    title: "My Dictionary",
    desc: "Save your words and export clean, printable study sheets.",
    href: "/mydictionary",
  },
];

export default function HomePage() {
  const { isLoaded, isSignedIn } = useUser();

  const getProtectedHref = (target: string) =>
    isLoaded && isSignedIn ? target : "/sign-in";

  return (
    <div
      className={`${plusJakartaSans.className} min-h-screen flex flex-col bg-[#fbf7f0] text-[#141414] antialiased`}
    >
      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-10 pb-14 sm:pt-14 sm:pb-20">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              {/* Left Copy */}
              <div className="relative z-10 lg:col-span-5 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#525252]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#98302d]" />
                  <span>A Personal English Learning System</span>
                </div>

                <h1
                  className={`${lora.className} text-5xl sm:text-6xl font-medium tracking-[-0.025em] leading-[1.06] text-[#141414]`}
                >
                  Better than you
                  <br />
                  were <span className="italic text-[#98302d]">yesterday.</span>
                </h1>

                <p className="max-w-md text-[15px] sm:text-base leading-relaxed text-[#525252]">
                  Learn English with a quiet, structured system — grammar, vocabulary,
                  and mindmaps organized in one place.
                </p>

                <div className="pt-2">
                  <Link
                    href={getProtectedHref("/mindmap")}
                    className="inline-flex items-center gap-2 rounded-full bg-[#98302d] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#7d2624] active:scale-[0.98]"
                  >
                    <span>Start Learning</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>

              {/* Right Visual: horizon.png với Fade Edges + Soft Shadow + Opacity 0.9 */}
              <div className="relative lg:col-span-7">
                <div
                  className="relative aspect-[16/9] w-full sm:aspect-[16/8.5] lg:scale-[1.06] lg:origin-right"
                  style={{
                    WebkitMaskImage:
                      "radial-gradient(ellipse 88% 88% at 62% 52%, #000 58%, transparent 100%)",
                    maskImage:
                      "radial-gradient(ellipse 88% 88% at 62% 52%, #000 58%, transparent 100%)",
                    filter: "drop-shadow(0 18px 34px rgba(152, 48, 45, 0.10))",
                  }}
                >
                  <Image
                    src="/horizon.png"
                    alt="1% Better horizon illustration"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover object-right opacity-90"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Grid (4 ô được bọc điều kiện đăng nhập) */}
        <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-20">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((item) => (
              <Link
                key={item.title}
                href={getProtectedHref(item.href)}
                className="group flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#98302d]/40 hover:shadow-[0_12px_30px_-15px_rgba(152,48,45,0.18)]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.16em] text-[#98302d]">
                      {item.index}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 text-sm text-[#141414] transition-all group-hover:border-[#98302d] group-hover:bg-[#98302d] group-hover:text-white"
                    >
                      →
                    </span>
                  </div>

                  <div>
                    <h2 className={`${lora.className} text-xl font-semibold text-[#141414]`}>
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

{/* Minimal Footer */}
      <footer className="border-t border-black/10 bg-[#fbf7f0]">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-3 px-5 sm:px-8 py-6 text-sm text-[#525252]">
          <p>© 2025 1% Better. Built with ❤️ by Vy Phuong Trieu</p>
          <div className="flex items-center gap-5">
            <a
              href="mailto:zhaoweipv@gmail.com"
              className="inline-flex items-center gap-2 font-medium text-[#141414] transition-colors hover:text-[#98302d]"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-10 6L2 7" />
              </svg>
              <span>Contact</span>
            </a>
            <Link
              href="/about"
              className="font-medium text-[#141414] transition-colors hover:text-[#98302d]"
            >
              About me
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}