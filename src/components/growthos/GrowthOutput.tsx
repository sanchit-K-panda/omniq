"use client";

import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, Circle, Copy, Sparkles } from "lucide-react";
import { useState } from "react";

import { fadeUp, stagger } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { GrowthOutput as GrowthOutputType } from "@/lib/types";

type GrowthOutputProps = {
  output: GrowthOutputType | null;
  loading: boolean;
};

export function GrowthOutput({ output, loading }: GrowthOutputProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: false });
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  const copyCta = async (value: string) => {
    await navigator.clipboard.writeText(value);
    setCopiedItem(value);
    window.setTimeout(() => {
      setCopiedItem((current) => (current === value ? null : current));
    }, 1600);
  };

  if (loading) {
    return (
      <div>
        <div className="skeleton mb-4 h-[80px] rounded-[12px]" />
        <div className="skeleton mb-4 h-[160px] rounded-[12px]" />
        <div className="skeleton h-[120px] rounded-[12px]" />
      </div>
    );
  }

  if (!output) {
    return (
      <div className="flex h-[400px] flex-col items-center justify-center gap-3 rounded-[12px] border border-[color:var(--b1)] bg-[color:var(--bg-2)]">
        <Sparkles className="h-6 w-6 text-[color:var(--t3)]" />
        <p className="text-[14px] text-[color:var(--t3)]">Your playbook will appear here.</p>
      </div>
    );
  }

  return (
    <motion.div
      variants={stagger(0.08)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="space-y-8"
    >
      <motion.section variants={fadeUp}>
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.15em] text-[color:var(--gold)]">
          Market Thesis
        </p>
        <div className="border-l-2 border-[color:var(--gold)] pl-4">
          <p className="text-[15px] font-light italic leading-[1.75] text-[color:var(--t2)] sm:text-[16px]">
            {output.marketThesis}
          </p>
        </div>
      </motion.section>

      <motion.section variants={fadeUp} className="w-full overflow-hidden">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-[color:var(--gold)]">
              Reel Ideas
            </p>
            <span className="rounded-full border border-[color:var(--b1)] px-2 py-0.5 text-[11px] text-[color:var(--t2)]">
              {output.reelIdeas.length} ideas
            </span>
          </div>
 
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              className="inline-flex h-8 w-8 items-center justify-center text-[color:var(--t3)] transition-colors duration-200 hover:text-[color:var(--t1)]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              className="inline-flex h-8 w-8 items-center justify-center text-[color:var(--t3)] transition-colors duration-200 hover:text-[color:var(--t1)]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
 
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-4">
            {output.reelIdeas.map((idea) => (
              <article
                key={`${idea.title}-${idea.hook}`}
                className="w-[calc(100vw-64px)] shrink-0 rounded-[12px] border border-[color:var(--b1)] bg-[color:var(--bg-2)] p-[18px] transition-colors duration-200 hover:border-[color:var(--b2)] sm:w-[320px] sm:flex-[0_0_320px]"
              >
                <h3 className="mb-3 text-[14px] font-medium text-[color:var(--t1)]">{idea.title}</h3>

                <p className="text-[9px] uppercase tracking-[0.12em] text-[color:var(--gold)]">Hook</p>
                <p className="mt-1 text-[14px] text-[color:var(--t1)]">{idea.hook}</p>

                <div className="my-3 h-px w-full bg-[color:var(--b1)]" />

                <p className="text-[9px] uppercase tracking-[0.12em] text-[color:var(--gold)]">Visual</p>
                <p className="mt-1 text-[14px] text-[color:var(--t1)]">{idea.visual}</p>

                <div className="my-3 h-px w-full bg-[color:var(--b1)]" />

                <p className="text-[9px] uppercase tracking-[0.12em] text-[color:var(--gold)]">Caption</p>
                <p className="mt-1 text-[14px] text-[color:var(--t1)]">{idea.caption}</p>
              </article>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section variants={fadeUp}>
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.15em] text-[color:var(--gold)]">CTAs</p>
        <div className="flex flex-wrap gap-2">
          {output.ctas.map((cta) => {
            const copied = copiedItem === cta;

            return (
              <button
                key={cta}
                type="button"
                onClick={() => {
                  void copyCta(cta);
                }}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] transition-all duration-200 [transition-timing-function:var(--ease)]",
                  copied
                    ? "border-[rgba(34,197,94,0.4)] text-[#22c55e]"
                    : "border-[color:var(--b1)] text-[color:var(--t1)] hover:border-[color:var(--b2)]",
                )}
              >
                <span>{cta}</span>
                {copied ? (
                  <Check className="h-3 w-3 text-[#22c55e]" />
                ) : (
                  <Copy className="h-3 w-3 text-[color:var(--t3)]" />
                )}
              </button>
            );
          })}
        </div>
      </motion.section>

      <motion.section variants={fadeUp}>
        <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.15em] text-[color:var(--gold)]">
          Roadmap
        </p>

        <div>
          {output.roadmap.map((week, index) => (
            <div key={`${week.week}-${week.title}`} className="mb-6 grid grid-cols-[40px_1fr] gap-4">
              <div className="flex flex-col items-center">
                <span className="font-[var(--display)] text-[12px] font-semibold text-[color:var(--gold)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mt-2 h-full w-px bg-[color:var(--b1)]" />
              </div>

              <div>
                <p className="mb-2 text-[15px] font-medium text-[color:var(--t1)]">{week.title}</p>
                <div className="space-y-2">
                  {week.actions.map((action) => (
                    <p key={action} className="flex items-start gap-2 text-[14px] text-[color:var(--t2)]">
                      <Circle className="mt-[5px] h-2 w-2 fill-[color:var(--gold)] text-[color:var(--gold)]" />
                      <span>{action}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section variants={fadeUp}>
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.15em] text-[color:var(--gold)]">
          Trend Insights
        </p>

        <div>
          {output.trendInsights.map((insight, index) => (
            <div key={insight} className="flex gap-4 border-b border-[color:var(--b1)] py-4 last:border-b-0">
              <span className="min-w-[24px] font-[var(--display)] text-[13px] font-semibold text-[color:var(--t3)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-[15px] text-[color:var(--t1)]">{insight}</p>
            </div>
          ))}
        </div>
      </motion.section>
    </motion.div>
  );
}
