"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { fadeIn, fadeUp, stagger } from "@/lib/motion";
import { cn } from "@/lib/utils";

const links = [
  { label: "Ārambha AI", href: "/arambha" },
  { label: "GrowthOS", href: "/growthos" },
  { label: "Websites", href: "/#packages" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href.startsWith("/#")) {
      return pathname === "/";
    }
    return pathname === href;
  };

  return (
    <motion.nav
      variants={fadeIn}
      initial="hidden"
      animate="show"
      transition={{ delay: 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed left-0 top-0 z-50 w-full border-b border-transparent transition-all duration-300 [transition-timing-function:var(--ease)]",
        scrolled && "border-b-[color:var(--b1)] bg-[rgba(0,0,0,0.80)] backdrop-blur-[12px] [backdrop-filter:blur(12px)_saturate(180%)]",
      )}
    >
      <div className="mx-auto flex h-14 w-full max-w-[1080px] items-center justify-between px-6">
        <Link
          href="/"
          className="font-[var(--display)] text-[16px] font-semibold tracking-[-0.02em] text-[color:var(--t1)]"
        >
          ĀRAMBHA
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={cn(
                "text-[14px] font-normal text-[color:var(--t2)] transition-colors duration-200 [transition-timing-function:var(--ease)] hover:text-[color:var(--t1)]",
                isActive(link.href) && "text-[color:var(--t1)]",
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:block"
        >
          <Link
            href="/arambha"
            className="inline-flex items-center rounded-[8px] border border-[color:var(--b3)] px-4 py-1.5 text-[14px] font-medium text-[color:var(--t1)] transition-all duration-200 [transition-timing-function:var(--ease)] hover:border-[color:var(--gold-border)] hover:bg-[color:var(--gold-dim)]"
          >
            Get Started
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center text-[color:var(--t1)] md:hidden"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="fixed inset-0 top-14 z-40 bg-[color:var(--bg-1)] md:hidden"
          >
            <motion.div
              variants={stagger(0.09)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="flex h-full flex-col items-center justify-center gap-8 px-6"
            >
              {links.map((link, index) => (
                <motion.div
                  key={link.label}
                  variants={fadeUp}
                  transition={{
                    delay: index * 0.02,
                    duration: 0.55,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-[var(--display)] text-[34px] font-semibold tracking-[-0.02em] text-[color:var(--t1)] max-[375px]:text-[30px]"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                variants={fadeUp}
                transition={{ delay: 0.18, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  href="/arambha"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center rounded-[8px] border border-[color:var(--b3)] px-4 py-2 text-[14px] font-medium text-[color:var(--t1)] transition-all duration-200 [transition-timing-function:var(--ease)] hover:border-[color:var(--gold-border)] hover:bg-[color:var(--gold-dim)]"
                >
                  Get Started
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
