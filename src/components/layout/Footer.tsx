import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[color:var(--b1)] bg-[color:var(--bg-0)] px-6 py-12">
      <div className="mx-auto flex w-full max-w-[1080px] flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-[var(--display)] text-[14px] font-semibold text-[color:var(--t1)]">ĀRAMBHA</p>
          <p className="text-[12px] text-[color:var(--t3)]">The AI that answers everything.</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[12px] text-[color:var(--t3)]">
          <Link
            href="https://wa.me/917016918865?text=Hi%20Ārambha%2C%20I%20want%20to%20start."
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-200 hover:text-[color:var(--t1)]"
          >
            WhatsApp
          </Link>
          <span>·</span>
          <Link
            href="https://www.instagram.com/arambha4you/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-200 hover:text-[color:var(--t1)]"
          >
            Instagram
          </Link>
          <span>·</span>
          <Link
            href="mailto:arambha4you@gmail.com"
            className="transition-colors duration-200 hover:text-[color:var(--t1)]"
          >
            Email
          </Link>
          <span>·</span>
          <span>© 2025 Ārambha</span>
        </div>
      </div>
    </footer>
  );
}
