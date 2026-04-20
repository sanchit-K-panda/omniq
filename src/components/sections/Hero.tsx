"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import { fadeIn, fadeUp, stagger } from "@/lib/motion";

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center bg-[color:var(--bg-0)] px-6 pt-20 text-center">
      <motion.div
        variants={stagger(0.09)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="mx-auto flex w-full max-w-[860px] flex-col items-center"
      >
        <motion.span
          variants={fadeUp}
          className="inline-flex rounded-full border border-[color:var(--b1)] px-3 py-1 text-[12px] font-medium uppercase tracking-[0.12em] text-[color:var(--t3)]"
        >
          Ārambha - AI Platform
        </motion.span>

        <motion.h1
          variants={fadeUp}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 max-w-[720px] font-[var(--display)] text-[42px] font-semibold leading-[1.05] tracking-[-0.03em] text-[color:var(--t1)] sm:text-[56px] lg:text-[72px]"
        >
          The AI that answers <span className="text-[color:var(--gold)]">everything.</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-6 max-w-[480px] text-[18px] font-light leading-[1.65] text-[color:var(--t2)]"
        >
          Universal intelligence for questions, growth, and building online.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/arambha"
            className="inline-flex items-center rounded-[8px] bg-[color:var(--gold)] px-6 py-2.5 text-[14px] font-semibold text-black transition-all duration-200 [transition-timing-function:var(--ease)] hover:brightness-110"
          >
            Ask Ārambha →
          </Link>
          <Link
            href="/growthos"
            className="inline-flex items-center rounded-[8px] border border-[color:var(--b3)] px-6 py-2.5 text-[14px] font-normal text-[color:var(--t1)] transition-all duration-200 [transition-timing-function:var(--ease)] hover:bg-[color:var(--bg-3)]"
          >
            See GrowthOS
          </Link>
        </motion.div>

        <motion.p
          variants={fadeIn}
          transition={{ delay: 0.6, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 text-[13px] text-[color:var(--t3)]"
        >
          Trusted by 50+ businesses · 1,000+ queries answered
        </motion.p>
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[color:var(--b1)]" />
    </section>
  );
}
