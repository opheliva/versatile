"use client";

import { useEffect, useMemo, useState } from "react";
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

const TOC_ITEMS: TocItem[] = [
  { id: "present-tenses", label: "Present Tenses", level: 0 },
  { id: "present-simple", label: "1. Present Simple", level: 0 },
  { id: "ps-usage", label: "Cách dùng", level: 1 },
  { id: "ps-signals", label: "Dấu hiệu nhận biết", level: 1 },
  { id: "present-continuous", label: "2. Present Continuous", level: 0 },
  { id: "pc-usage", label: "Cách dùng", level: 1 },
  { id: "pc-signals", label: "Dấu hiệu nhận biết", level: 1 },
  { id: "present-perfect", label: "3. Present Perfect", level: 0 },
  { id: "pp-usage", label: "Cách dùng", level: 1 },
  { id: "pp-signals", label: "Dấu hiệu nhận biết", level: 1 },
  { id: "present-perfect-continuous", label: "4. Present Perfect Continuous", level: 0 },
  { id: "ppc-usage", label: "Cách dùng", level: 1 },
  { id: "ppc-signals", label: "Dấu hiệu nhận biết", level: 1 },
  { id: "exercises", label: "Bài tập Fill in the gaps", level: 0 },
];

type GapExercise = {
  id: string;
  number: number;
  tense: "Present Simple" | "Present Continuous" | "Present Perfect" | "Present Perfect Continuous";
  before: string;
  hint: string;
  after: string;
  acceptedAnswers: string[];
  answerDisplay: string;
  note: string;
};

const PRESENT_EXERCISES: GapExercise[] = [
  {
    id: "ps-1",
    number: 1,
    tense: "Present Simple",
    before: "She",
    hint: "go",
    after: "to school every day.",
    acceptedAnswers: ["goes"],
    answerDisplay: "goes",
    note: "Thói quen lặp lại ('every day') + chủ ngữ số ít 'She' → thêm -es.",
  },
  {
    id: "ps-2",
    number: 2,
    tense: "Present Simple",
    before: "My brother",
    hint: "not/like",
    after: "coffee.",
    acceptedAnswers: ["does not like", "doesn't like"],
    answerDisplay: "doesn't like / does not like",
    note: "Phủ định Present Simple với 'My brother' → doesn't + V-inf.",
  },
  {
    id: "pc-3",
    number: 3,
    tense: "Present Continuous",
    before: "Look! The dog",
    hint: "sleep",
    after: "on the sofa.",
    acceptedAnswers: ["is sleeping", "'s sleeping"],
    answerDisplay: "is sleeping / 's sleeping",
    note: "Hành động đang diễn ra ngay lúc nói ('Look!') → is/am/are + V-ing.",
  },
  {
    id: "pc-4",
    number: 4,
    tense: "Present Continuous",
    before: "They",
    hint: "not/watch",
    after: "TV right now.",
    acceptedAnswers: ["are not watching", "aren't watching", "'re not watching"],
    answerDisplay: "aren't watching / are not watching",
    note: "Phủ định với 'They' + 'right now' → aren't + V-ing.",
  },
  {
    id: "pp-5",
    number: 5,
    tense: "Present Perfect",
    before: "I",
    hint: "finish",
    after: "my homework already.",
    acceptedAnswers: ["have finished", "'ve finished"],
    answerDisplay: "have finished / 've finished",
    note: "Hành động đã hoàn tất có liên quan hiện tại ('already') → have/has + V3/ed.",
  },
  {
    id: "pp-6",
    number: 6,
    tense: "Present Perfect",
    before: "He",
    hint: "not/call",
    after: "me yet.",
    acceptedAnswers: ["has not called", "hasn't called", "'s not called"],
    answerDisplay: "hasn't called / has not called",
    note: "Câu phủ định với 'yet' ở cuối câu → hasn't + V3/ed.",
  },
  {
    id: "ppc-7",
    number: 7,
    tense: "Present Perfect Continuous",
    before: "We",
    hint: "wait",
    after: "for the bus for 30 minutes.",
    acceptedAnswers: ["have been waiting", "'ve been waiting"],
    answerDisplay: "have been waiting / 've been waiting",
    note: "Nhấn mạnh khoảng thời gian kéo dài tới hiện tại ('for 30 minutes') → have/has been + V-ing.",
  },
  {
    id: "ppc-8",
    number: 8,
    tense: "Present Perfect Continuous",
    before: "It",
    hint: "rain",
    after: "all morning.",
    acceptedAnswers: ["has been raining", "'s been raining"],
    answerDisplay: "has been raining / 's been raining",
    note: "Hành động liên tục suốt buổi sáng ('all morning') → has been + V-ing.",
  },
];

function normalizeAnswer(value: string): string {
  return value
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export default function TwelveTensesPage() {
  const [activeId, setActiveId] = useState<string>("present-tenses");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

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

  const filledCount = useMemo(
    () =>
      PRESENT_EXERCISES.filter((ex) => (answers[ex.id] ?? "").trim().length > 0).length,
    [answers]
  );

  const allFilled = filledCount === PRESENT_EXERCISES.length;

  const results = useMemo(() => {
    const map: Record<string, boolean> = {};
    for (const ex of PRESENT_EXERCISES) {
      const userNorm = normalizeAnswer(answers[ex.id] ?? "");
      const ok = ex.acceptedAnswers.some((ans) => normalizeAnswer(ans) === userNorm);
      map[ex.id] = ok;
    }
    return map;
  }, [answers]);

  const score = useMemo(
    () => PRESENT_EXERCISES.reduce((acc, ex) => acc + (results[ex.id] ? 1 : 0), 0),
    [results]
  );

  const handleJump = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allFilled) {
      setErrorMsg(
        `Bạn mới điền ${filledCount}/${PRESENT_EXERCISES.length} câu. Vui lòng điền đủ tất cả ô trước khi Submit.`
      );
      return;
    }
    setErrorMsg(null);
    setSubmitted(true);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setErrorMsg(null);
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
              12 Tenses in English — <span className="italic text-[#98302d]">Present Tenses</span>
            </h1>
          </div>
          <a
            href="https://canva.link/4uwhgrdsuwumjiy"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-semibold text-[#141414] hover:border-[#98302d]"
          >
            Mở slide Canva (122 trang) ↗
          </a>
        </div>

        {/* 2-column layout: Summary left + Scrollable content right */}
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
            {/* Present Tenses overview */}
            <section id="present-tenses" className="scroll-mt-6 space-y-3">
              <h2 className={`${lora.className} text-2xl sm:text-3xl font-semibold`}>
                Present Tenses
              </h2>
              <p className="text-sm leading-relaxed text-[#525252]">
                Nhóm thì hiện tại gồm 4 thì: Present Simple, Present Continuous, Present
                Perfect và Present Perfect Continuous. Bấm vào từng mục ở thanh Summary bên
                trái để nhảy nhanh tới phần cần ôn.
              </p>
            </section>

            {/* 1. Present Simple */}
            <section id="present-simple" className="scroll-mt-6 space-y-5 border-t border-black/10 pt-8">
              <h2 className={`${lora.className} text-2xl font-semibold text-[#141414]`}>
                1. Present Simple
              </h2>

              <div id="ps-usage" className="scroll-mt-6 space-y-2">
                <h2 className="text-lg font-bold text-[#98302d]">Cách dùng</h2>
                <ol className="list-decimal space-y-1.5 pl-5 text-sm text-[#262626]">
                  <li>Diễn tả những hiện tượng, quy luật chung khó có thể thay đổi.</li>
                  <li>Diễn tả những thói quen, sở thích hoặc quan điểm.</li>
                  <li>Diễn tả những hành động cảm nhận bằng giác quan trong thời điểm nói.</li>
                  <li>Diễn tả lịch trình đã được định sẵn.</li>
                </ol>
              </div>

              <div id="ps-signals" className="scroll-mt-6 space-y-2">
                <h3 className="text-base font-semibold text-[#141414]">
                  Dấu hiệu nhận biết
                </h3>
                <p className="text-sm leading-relaxed text-[#525252]">
                  Thường có các trạng từ chỉ tần suất trong câu như:{" "}
                  <span className="font-medium text-[#141414]">
                    Often, Always, Usually, Frequently, Seldom, Rarely, Never, Hardly ever,
                    Constantly, Sometimes, Occasionally, Every day/night/week
                  </span>
                  .
                </p>
              </div>
            </section>

            {/* 2. Present Continuous */}
            <section id="present-continuous" className="scroll-mt-6 space-y-5 border-t border-black/10 pt-8">
              <h2 className={`${lora.className} text-2xl font-semibold text-[#141414]`}>
                2. Present Continuous
              </h2>

              <div id="pc-usage" className="scroll-mt-6 space-y-2">
                <h2 className="text-lg font-bold text-[#98302d]">Cách dùng</h2>
                <ol className="list-decimal space-y-1.5 pl-5 text-sm text-[#262626]">
                  <li>Diễn tả hành động đang xảy ra ngay tại thời điểm nói.</li>
                  <li>Diễn tả tình huống tạm thời không nhất thiết diễn ra ngay lúc nói.</li>
                  <li>Diễn tả kế hoạch/lịch trình đã sắp xếp trước trong tương lai gần.</li>
                  <li>Diễn tả sự phàn nàn (thường đi với always/constantly).</li>
                </ol>
              </div>

              <div id="pc-signals" className="scroll-mt-6 space-y-2">
                <h3 className="text-base font-semibold text-[#141414]">
                  Dấu hiệu nhận biết
                </h3>
                <p className="text-sm leading-relaxed text-[#525252]">
                  now, right now, at the moment, currently, today, tonight, this week, Look!,
                  Listen!
                </p>
              </div>
            </section>

            {/* 3. Present Perfect */}
            <section id="present-perfect" className="scroll-mt-6 space-y-5 border-t border-black/10 pt-8">
              <h2 className={`${lora.className} text-2xl font-semibold text-[#141414]`}>
                3. Present Perfect
              </h2>

              <div id="pp-usage" className="scroll-mt-6 space-y-2">
                <h2 className="text-lg font-bold text-[#98302d]">Cách dùng</h2>
                <ol className="list-decimal space-y-1.5 pl-5 text-sm text-[#262626]">
                  <li>Hành động bắt đầu trong quá khứ và còn kéo dài tới hiện tại.</li>
                  <li>Hành động đã xảy ra nhưng kết quả/dấu ấn còn ở hiện tại.</li>
                  <li>Trải nghiệm, kinh nghiệm sống hoặc số lần lặp lại.</li>
                  <li>Sự việc vừa mới xảy ra.</li>
                </ol>
              </div>

              <div id="pp-signals" className="scroll-mt-6 space-y-2">
                <h3 className="text-base font-semibold text-[#141414]">
                  Dấu hiệu nhận biết
                </h3>
                <p className="text-sm leading-relaxed text-[#525252]">
                  already, just, ever, never, yet, so far, recently, lately, since + mốc thời
                  gian, for + khoảng thời gian.
                </p>
              </div>
            </section>

            {/* 4. Present Perfect Continuous */}
            <section id="present-perfect-continuous" className="scroll-mt-6 space-y-5 border-t border-black/10 pt-8">
              <h2 className={`${lora.className} text-2xl font-semibold text-[#141414]`}>
                4. Present Perfect Continuous
              </h2>

              <div id="ppc-usage" className="scroll-mt-6 space-y-2">
                <h2 className="text-lg font-bold text-[#98302d]">Cách dùng</h2>
                <ol className="list-decimal space-y-1.5 pl-5 text-sm text-[#262626]">
                  <li>Nhấn mạnh tính liên tục và độ dài của hành động kéo dài tới hiện tại.</li>
                  <li>Giải thích nguyên nhân/tình trạng hiện tại dựa trên quá trình vừa diễn ra.</li>
                </ol>
              </div>

              <div id="ppc-signals" className="scroll-mt-6 space-y-2">
                <h3 className="text-base font-semibold text-[#141414]">
                  Dấu hiệu nhận biết
                </h3>
                <p className="text-sm leading-relaxed text-[#525252]">
                  all day, all morning, how long, lately, recently, since, for.
                </p>
              </div>
            </section>

            {/* Fill in the gaps exercises */}
            <section id="exercises" className="scroll-mt-6 space-y-6 border-t border-black/10 pt-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className={`${lora.className} text-2xl font-semibold`}>
                    Bài tập Fill in the gaps (Present Tenses)
                  </h2>
                  <p className="text-xs text-[#525252] mt-1">
                    Đã điền {filledCount}/{PRESENT_EXERCISES.length} câu — Chấp nhận dạng
                    viết tắt &amp; đầy đủ.
                  </p>
                </div>

                {submitted && (
                  <div className="rounded-full bg-[#98302d] px-4 py-1.5 text-sm font-semibold text-white">
                    Điểm: {score} / {PRESENT_EXERCISES.length}
                  </div>
                )}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {PRESENT_EXERCISES.map((ex) => {
                  const val = answers[ex.id] ?? "";
                  const isCorrect = submitted && results[ex.id];
                  const isWrong = submitted && !results[ex.id];

                  return (
                    <div
                      key={ex.id}
                      className={`rounded-xl border p-4 transition-colors ${
                        isCorrect
                          ? "border-emerald-600/40 bg-emerald-50/50"
                          : isWrong
                            ? "border-rose-600/40 bg-rose-50/50"
                            : "border-black/10 bg-[#fbf7f0]/60"
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2 text-sm leading-8">
                        <span className="font-semibold text-[#98302d]">{ex.number}.</span>
                        <span>{ex.before}</span>
                        <input
                          type="text"
                          value={val}
                          onChange={(e) => {
                            setAnswers((prev) => ({ ...prev, [ex.id]: e.target.value }));
                            if (submitted) setSubmitted(false);
                          }}
                          placeholder={`(${ex.hint})`}
                          aria-label={`Câu ${ex.number}`}
                          className={`w-44 rounded-lg border bg-white px-3 py-1 text-sm font-medium focus:outline-none ${
                            isCorrect
                              ? "border-emerald-600 text-emerald-900"
                              : isWrong
                                ? "border-rose-600 text-rose-900"
                                : "border-black/20 focus:border-[#98302d]"
                          }`}
                        />
                        <span>{ex.after}</span>
                        <span className="ml-auto rounded-full bg-black/5 px-2.5 py-0.5 text-[11px] font-medium text-[#525252]">
                          {ex.tense}
                        </span>
                      </div>

                      {submitted && (
                        <div className="mt-2.5 border-t border-black/10 pt-2 text-xs text-[#262626]">
                          <span
                            className={`font-semibold ${
                              isCorrect ? "text-emerald-700" : "text-rose-700"
                            }`}
                          >
                            {isCorrect ? "Đúng" : "Chưa đúng"}
                          </span>{" "}
                          — Đáp án: <span className="font-semibold">{ex.answerDisplay}</span>.{" "}
                          <span className="text-[#525252]">{ex.note}</span>
                        </div>
                      )}
                    </div>
                  );
                })}

                {errorMsg && (
                  <p className="text-sm font-medium text-rose-700">{errorMsg}</p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={!allFilled}
                    className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-colors ${
                      allFilled
                        ? "bg-[#98302d] text-white hover:bg-[#7d2624]"
                        : "cursor-not-allowed bg-black/15 text-black/45"
                    }`}
                  >
                    Submit ({filledCount}/{PRESENT_EXERCISES.length})
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#525252] hover:text-[#141414]"
                  >
                    Reset
                  </button>
                </div>
              </form>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}