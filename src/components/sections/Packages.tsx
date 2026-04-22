"use client";


import { motion } from "framer-motion";
import { AtSign, Check, MessageCircle, X } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";

import { fadeUp, stagger } from "@/lib/motion";
import { cn } from "@/lib/utils";



const packages = [
  {
    title: "Launch",
    price: "9,999",
    included: [
      "Single page conversion layout",
      "Mobile-first structure",
      "Offer-focused copy blocks",
      "WhatsApp CTA integration",
    ],
    excluded: ["Automation workflows", "SEO content engine"],
    popular: false,
  },
  {
    title: "Scale",
    price: "16,999",
    included: [
      "Multi-page website architecture",
      "Lead magnet and capture flow",
      "Analytics event tracking",
      "Content-ready CMS setup",
      "Conversion block system",
    ],
    excluded: ["Ongoing campaign operations"],
    popular: true,
  },
  {
    title: "Dominance",
    price: "24,999",
    included: [
      "Premium narrative website",
      "Offer landing page suite",
      "Automation journey mapping",
      "Performance and UX tuning",
      "Launch handoff support",
      "Personalised SEO optimization",
    ],
    excluded: [],
    popular: false,
  },
];

export function Packages() {


  return (
    <section id="packages" className="bg-[color:var(--bg-1)] px-6 py-20">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={stagger(0.08)}
        className="mx-auto w-full max-w-[1080px]"
      >
        <motion.p variants={fadeUp} className="mb-3 text-[11px] font-medium uppercase tracking-[0.15em] text-[color:var(--gold)]">
          Website Packages
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="mb-4 max-w-xl font-[var(--display)] text-[40px] font-semibold tracking-[-0.02em] text-[color:var(--t1)]"
        >
          A website that works as hard as you do.
        </motion.h2>
        <motion.p variants={fadeUp} className="mb-12 max-w-lg text-[16px] font-light text-[color:var(--t2)]">
          Built for clarity, conversion, and long-term brand authority.
        </motion.p>



        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {packages.map((item) => (
            <motion.article
              key={item.title}
              variants={fadeUp}
              className={cn(
                "relative rounded-[16px] border border-[color:var(--b1)] bg-[color:var(--bg-2)] p-7 transition-colors duration-200 hover:border-[color:var(--b2)]",
                item.popular && "border-[color:var(--gold-border)]",
              )}
            >
              {item.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[color:var(--gold)] px-3 py-1 font-[var(--display)] text-[10px] font-semibold text-black">
                  MOST POPULAR
                </span>
              )}

              <p className="mb-2 text-[12px] font-medium uppercase tracking-[0.1em] text-[color:var(--t2)]">
                {item.title}
              </p>

              <p className="font-[var(--display)] text-[44px] font-semibold tracking-[-0.02em] text-[color:var(--t1)]">
                <span className="mr-1 text-[20px]">₹</span>
                {item.price}
                <span className="ml-1 text-[14px] font-light text-[color:var(--t3)]">/project</span>
              </p>

              <div className="my-5 h-px w-full bg-[color:var(--b1)]" />

              <ul className="flex flex-col gap-2.5">
                {item.included.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-[14px] text-[color:var(--t1)]">
                    <Check className="mt-0.5 h-[14px] w-[14px] text-[color:var(--gold)]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {item.excluded.length > 0 && (
                <ul className="mt-3 flex flex-col gap-2.5">
                  {item.excluded.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-[14px] text-[color:var(--t3)]">
                      <X className="mt-0.5 h-[14px] w-[14px] text-[color:var(--t3)]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="my-5 h-px w-full bg-[color:var(--b1)]" />

              <Link
                href={`https://wa.me/917016918865?text=${encodeURIComponent(`Hi Ārambha, I want the ${item.title} package.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[8px] border border-[rgba(37,211,102,0.25)] text-[14px] font-medium text-[rgba(37,211,102,0.9)] transition-all duration-200 hover:border-[rgba(37,211,102,0.4)] hover:bg-[rgba(37,211,102,0.06)]"
              >
                <MessageCircle className="h-[14px] w-[14px]" />
                WhatsApp
              </Link>

              <Link
                href="https://www.instagram.com/arambha4you/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex h-10 w-full items-center justify-center gap-2 rounded-[8px] border border-[rgba(214,41,118,0.25)] text-[14px] font-medium text-[rgba(214,41,118,0.9)] transition-all duration-200 hover:bg-[rgba(214,41,118,0.06)]"
              >
                <AtSign className="h-[14px] w-[14px]" />
                Instagram
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
