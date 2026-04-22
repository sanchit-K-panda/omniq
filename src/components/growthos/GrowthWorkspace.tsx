"use client";

import { motion } from "framer-motion";
import { useState } from "react";

import { GrowthForm } from "@/components/growthos/GrowthForm";
import { GrowthOutput } from "@/components/growthos/GrowthOutput";
import { fadeUp, stagger } from "@/lib/motion";
import type { GrowthInputSchema } from "@/lib/schemas/growth";
import type { GrowthOutput as GrowthOutputType } from "@/lib/types";

export function GrowthWorkspace() {
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState<GrowthOutputType | null>(null);

  const handleGenerate = async (values: GrowthInputSchema) => {
    setLoading(true);

    try {
      const response = await fetch("/api/growthos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error("GrowthOS request failed.");
      }

      const data = (await response.json()) as GrowthOutputType;
      setOutput(data);
    } catch {
      setOutput({
        marketThesis:
          "Your audience is actively searching for niche expertise this year, but most players still publish generic content. Precision messaging and city-context proof will outperform broad visibility campaigns.",
        reelIdeas: [
          {
            title: "Authority Hook Format",
            hook: "The biggest mistake brands in your niche make this quarter.",
            visual: "Fast-paced split-screen: mistake vs corrected strategy.",
            caption: "Use this 3-part framework to convert passive viewers into qualified inquiries.",
          },
          {
            title: "Myth vs Reality",
            hook: "What everyone says about growth in your market is wrong.",
            visual: "On-screen myth text shattered into practical checkpoints.",
            caption: "Replace vague awareness tactics with measurable demand triggers.",
          },
          {
            title: "Case Breakdown",
            hook: "How one local player doubled inbound conversations.",
            visual: "Timeline walkthrough with before/after metrics.",
            caption: "The win came from sequencing offer clarity, social proof, and urgency.",
          },
          {
            title: "Contrarian POV",
            hook: "Why posting more is not your growth strategy.",
            visual: "Minimal talking-head with tactical overlays.",
            caption: "Distribution quality beats content volume when targeting premium buyers.",
          },
          {
            title: "Framework Reveal",
            hook: "Steal this 30-day content-to-sales structure.",
            visual: "Whiteboard style framework reveal with weekly phases.",
            caption: "A simple weekly system that compounds authority and qualified leads.",
          },
        ],
        ctas: [
          "Comment PLAYBOOK and I will send the full strategy grid",
          "DM START to get your 30-day rollout sequence",
          "Reply GROWTH for a niche-specific audit prompt",
        ],
        roadmap: [
          {
            week: 1,
            title: "Signal Positioning",
            actions: [
              "Define two audience pain clusters",
              "Publish positioning reel + authority thread",
              "Launch lead magnet linked in bio",
            ],
          },
          {
            week: 2,
            title: "Demand Loops",
            actions: [
              "Run hook testing on three content angles",
              "Collect FAQ objections from comments",
              "Turn objections into micro-content series",
            ],
          },
          {
            week: 3,
            title: "Conversion Stack",
            actions: [
              "Add trust proof snippets in every CTA",
              "Start weekly offer-focused live session",
              "Retarget profile visitors with case assets",
            ],
          },
          {
            week: 4,
            title: "Scale and Refine",
            actions: [
              "Review top-performing hooks",
              "Double down on best conversion path",
              "Prepare next-month campaign calendar",
            ],
          },
        ],
        trendInsights: [
          "Short-form with immediate practical proof outperforms aspirational branding in premium segments.",
          "Local trust signals and market-specific examples are becoming the strongest conversion multipliers.",
          "Multi-touch CTA journeys are replacing single-click funnels for higher-ticket customer segments.",
        ],
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full overflow-x-hidden bg-[color:var(--bg-0)] px-4 pb-20 pt-16 sm:px-6 sm:pt-20">
      <motion.div
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="mx-auto w-full max-w-[1080px]"
      >
        <motion.div variants={fadeUp} className="mb-12 text-center sm:mb-16">
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.15em] text-[color:var(--gold)]">
            GrowthOS
          </p>
          <h1 className="mx-auto max-w-2xl font-[var(--display)] text-[32px] font-semibold leading-tight tracking-[-0.025em] text-[color:var(--t1)] sm:text-[52px]">
            Your 30-day growth playbook, generated in seconds.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[15px] font-light text-[color:var(--t2)] sm:text-[16px]">
            Precision growth strategy tailored to your market, goals, and platform.
          </p>
        </motion.div>
 
        <div className="grid grid-cols-1 items-start gap-8 lg:gap-12 lg:grid-cols-[400px_1fr]">
          <div className="w-full min-w-0 lg:sticky lg:top-20">
            <GrowthForm loading={loading} onSubmit={handleGenerate} />
          </div>
          <div className="w-full min-w-0 overflow-hidden">
            <GrowthOutput loading={loading} output={output} />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
