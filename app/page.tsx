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
        <section className="mx-auto max-w-7xl px-6 pb-10 pt-28 md:px-10 md:pb-12 md:pt-32">
          <div className="flex items-center justify-between border-t border-zinc-900 pt-4">
            <span className="text-xs font-semibold uppercase tracking-widest">
              Portfolio
            </span>
            <span className="text-xs uppercase tracking-widest text-zinc-400">
              Web / Graphic / Movie
            </span>
          </div>

          <div className="mt-10 flex flex-col gap-6 md:mt-12 md:flex-row md:items-end md:justify-between">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-sm text-zinc-500"
              >
                Designer
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="mt-2 text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold leading-tight tracking-tight"
              >
                Kanae Tokitou
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="md:max-w-xs"
            >
              <p className="text-sm leading-7 text-zinc-500">
                Web・グラフィック・販促物・映像の制作をしてきました。これまでの制作物の一部をまとめています。
              </p>
              <a
                href="#works"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-zinc-950 underline-offset-4 hover:underline"
              >
                作品を見る
                <ArrowDown size={16} />
              </a>
            </motion.div>
          </div>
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
                        src={work.thumbVideo ?? work.video}
                        poster={work.poster}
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

        {/* ── Skills ── */}
        <section id="skills" className="mx-auto max-w-7xl px-6 py-28 md:px-10">
          <SectionTitle label="Skills" title="スキル・使用ツール" />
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
