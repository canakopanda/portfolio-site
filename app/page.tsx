"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Image as LucideImage } from "lucide-react";
import Navigation from "@/components/Navigation";
import { works } from "@/data/works";

const skillGroups = [
  { category: "Web", items: ["Banner", "LP", "SNS"] },
  { category: "Print", items: ["Graphic Design", "DTP", "Poster", "Flyer"] },
  { category: "Tool", items: ["Photoshop", "Illustrator", "After Effects", "Premiere", "Firefly"] },
  { category: "Other", items: ["Slack", "Notion", "ChatGPT", "Claude"] },
];

const careers = [
  {
    year: "2018 — 2025",
    company: "EC支援事業会社",
    role: "In-house Web Designer",
  },
  {
    year: "2010 — 2018",
    company: "映像、広告代理店",
    role: "Web / Graphic Designer　/ video creator",
  },
  {
    year: "2007 — 2009",
    company: "焼酎通信販売会社",
    role: "Graphic Designer",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Portfolio() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen overflow-x-hidden">
        {/* ── Hero ── */}
        <section className="mx-auto grid max-w-7xl px-6 pb-16 pt-28 md:px-10 lg:min-h-[80vh] lg:grid-cols-[1fr_1.15fr] lg:gap-12 lg:items-center">
          <div className="flex flex-col justify-between lg:min-h-[68vh]">
            <div className="flex items-center justify-between border-t border-zinc-900 pt-4">
              <span className="text-xs font-semibold uppercase tracking-widest">
                Kanae Tokitou
              </span>
              <span className="text-xs uppercase tracking-widest text-zinc-400">
                Designer Portfolio
              </span>
            </div>

            <div className="py-12 lg:py-0">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-6 inline-flex items-center gap-2 rounded-full bg-lime-400 px-4 py-2 text-xs font-bold uppercase tracking-widest"
              >
                Designer
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="text-[clamp(3.5rem,9vw,7rem)] font-semibold leading-[0.9] tracking-tight"
              >
                Clear,
                <br />
                <span className="text-zinc-300">Useful,</span>
                <br />
                Beautiful.
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="max-w-xs pb-4 text-sm leading-7 text-zinc-500"
            >
              分かりやすさと美しさの両立を大切に、Web・グラフィック・販促物まで幅広く制作してきました。
            </motion.p>
            <motion.a
              href="#works"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-lime-400 hover:text-zinc-950"
            >
              作品を見る
              <ArrowDown size={16} />
            </motion.a>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
          >
            <div className="rounded-[2rem] bg-white p-8 shadow-sm md:p-12">
              <div className="mb-8 flex items-start justify-between">
                <div>
                  <p className="text-xs uppercase tracking-widest text-zinc-400">
                    Designer
                  </p>
                  <p className="mt-1 font-semibold">Kanae Tokitou</p>
                </div>
              </div>

              <p className="mb-8 text-2xl font-semibold leading-relaxed md:text-[1.75rem]">
                情報を整理し、迷わず理解できるデザインへ。
              </p>

              <div className="grid grid-cols-3 gap-4 border-t border-zinc-100 pt-8">
                {(
                  [
                    ["01", "Visual", "印象に残る見た目づくり"],
                    ["02", "Design", "目的に沿った情報設計"],
                    ["03", "Direction", "制作を進める調整力"],
                  ] as [string, string, string][]
                ).map(([num, title, text]) => (
                  <div key={num}>
                    <p className="text-3xl font-semibold text-lime-500">{num}</p>
                    <p className="mt-3 text-sm font-bold">{title}</p>
                    <p className="mt-2 text-xs leading-5 text-zinc-400">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* ── Works ── */}
        <section id="works" className="mx-auto max-w-7xl scroll-mt-20 px-6 pb-28 pt-8 md:px-10">
          <SectionTitle label="Works" title="制作実績" />
          <div className="grid gap-5 md:grid-cols-12">
            {works.map((work, i) => (
              <motion.div
                key={work.slug}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.07 }}
                className={i % 4 === 0 || i % 4 === 3 ? "md:col-span-7" : "md:col-span-5"}
              >
                <Link
                  href={`/works/${work.slug}`}
                  className="group flex h-full flex-col"
                >
                  {/* 作品画像 */}
                  <div
                    className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-zinc-200 md:aspect-auto md:h-[28rem]"
                    style={!work.images?.[0] && !work.video ? { backgroundColor: work.tagColor + "14" } : {}}
                  >
                    {work.video ? (
                      <video
                        src={work.video}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        autoPlay
                        muted
                        loop
                        playsInline
                      />
                    ) : work.images?.[0] ? (
                      <Image
                        src={work.images[0]}
                        alt={work.title}
                        fill
                        sizes="(min-width: 768px) 60vw, 100vw"
                        loading={i < 2 ? "eager" : "lazy"}
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <>
                        <span
                          className="absolute inset-0 flex items-center justify-center select-none text-[7rem] font-black leading-none"
                          style={{ color: work.tagColor + "28" }}
                        >
                          {work.num}
                        </span>
                        <div className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1.5 text-xs font-semibold text-zinc-400 backdrop-blur-sm">
                          <LucideImage size={11} />
                          作品画像
                        </div>
                      </>
                    )}

                    {/* タグ */}
                    <span
                      className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-widest backdrop-blur-sm"
                      style={{ color: work.tagColor }}
                    >
                      {work.tag}
                    </span>

                    {/* ホバー時の矢印 */}
                    <span className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-zinc-950 opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100 md:translate-y-2 md:group-hover:translate-y-0">
                      <ArrowUpRight size={20} />
                    </span>
                  </div>

                  {/* キャプション */}
                  <div className="flex items-start gap-4 px-1 pt-5">
                    <span className="pt-2 font-mono text-xs text-zinc-400">
                      {work.num}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
                          {work.title}
                        </h3>
                        <ArrowUpRight
                          size={18}
                          className="shrink-0 text-zinc-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-950"
                        />
                      </div>
                      <p className="mt-2 text-sm leading-7 text-zinc-500">
                        {work.desc.trim()}
                      </p>
                      <p className="mt-3 text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
                        {work.meta}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Philosophy ── */}
        <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
          <SectionTitle label="Philosophy" title="伝わる形に、整える。" />
          <div className="grid gap-5 md:grid-cols-3">
            {(
              [
                [
                  "01",
                  "見やすくする",
                  "情報の優先順位を整理し、自然に目線が流れるレイアウトを設計します。",
                ],
                [
                  "02",
                  "らしさをつくる",
                  "色・余白・写真・文字のトーンを整え、ブランドやサービスの印象を伝えます。",
                ],
                [
                  "03",
                  "使いやすくする",
                  "見る人・使う人の行動を考え、目的に届きやすいデザインへ落とし込みます。",
                ],
              ] as [string, string, string][]
            ).map(([num, title, text], i) => (
              <motion.div
                key={num}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.08 }}
                className="rounded-[2rem] bg-white p-8 shadow-sm"
              >
                <p className="text-5xl font-semibold text-lime-400">{num}</p>
                <h3 className="mt-10 text-xl font-bold">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-zinc-500">{text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Skills ── */}
        <section id="skills" className="mx-auto max-w-7xl px-6 py-28 md:px-10">
          <SectionTitle label="Skills" title="制作を支えるスキル" />
          <div className="rounded-[2rem] bg-zinc-950 p-8 md:p-12">
            <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
              {skillGroups.map((group) => (
                <div key={group.category}>
                  <p className="mb-5 text-xs font-bold uppercase tracking-widest text-lime-400">
                    {group.category}
                  </p>
                  <ul className="flex flex-col gap-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="text-sm font-medium text-zinc-300"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="mx-auto max-w-7xl border-t border-zinc-200 px-6 py-8 md:px-10">
          <div className="flex items-center justify-between">
            <p className="text-xs text-zinc-400">
              © 2026 Kanae Tokitou. All rights reserved.
            </p>
            <p className="text-xs text-zinc-400">Designer Portfolio</p>
          </div>
        </footer>
      </main>
    </>
  );
}

function SectionTitle({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-10 flex items-end justify-between gap-6 border-t border-zinc-200 pt-6">
      <p className="text-xs font-bold uppercase tracking-[0.35em] text-zinc-400">
        {label}
      </p>
      <h2 className="max-w-xl text-right text-3xl font-semibold tracking-tight md:text-4xl">
        {title}
      </h2>
    </div>
  );
}
