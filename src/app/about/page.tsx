import Link from "next/link";
import { lora, plusJakartaSans } from "@/lib/fonts";

export default function AboutPage() {
  return (
    <div
      className={`${plusJakartaSans.className} min-h-screen bg-[#fbf7f0] text-[#141414] antialiased`}
    >
      <main className="mx-auto max-w-3xl px-5 py-12 sm:px-8 lg:py-16">
        <Link
          href="/"
          className="text-xs font-semibold uppercase tracking-[0.16em] text-[#98302d] hover:underline"
        >
          ← Back to Home
        </Link>

        <h1
          className={`${lora.className} mt-4 text-4xl sm:text-5xl font-medium tracking-[-0.02em]`}
        >
          About <span className="italic text-[#98302d]">me</span>
        </h1>

        <div className="mt-8 space-y-6 rounded-2xl border border-black/10 bg-white p-6 sm:p-8 text-[15px] leading-relaxed text-[#525252]">
          <p>
            Hi, I&apos;m Vy Phuong Trieu — the person behind{" "}
            <strong className="font-semibold text-[#141414]">1% Better</strong>.
            I built this space as a calm, structured corner to organize English
            grammar, vocabulary, and mindmaps without noise.
          </p>
          <p>
            Alongside teaching and studying, I enjoy turning abstract rules into
            clear visual notes, practicing a little every day, and building
            small tools that make self-study feel lighter.
          </p>
          <p>
            If you&apos;d like to say hi, share feedback, or talk about
            language learning, reach out anytime at{" "}
            <a
              href="mailto:zhaoweipv@gmail.com"
              className="font-medium text-[#98302d] underline underline-offset-4"
            >
              zhaoweipv@gmail.com
            </a>
            .
          </p>
        </div>
      </main>
    </div>
  );
}