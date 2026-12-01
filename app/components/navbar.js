import Link from "next/link";
import { CartLink } from "./CartButton";

const navLinks = [
  { text: "Məhsullar", href: "/#products" },
  { text: "Haqqımızda", href: "/about", hideSm: true },
  { text: "Əlaqə", href: "/contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="font-serif text-2xl tracking-wide text-white">
          Tech<span className="italic text-orange-300">Hub</span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={`px-3 py-2 text-[11px] uppercase tracking-[0.2em] text-zinc-400 transition hover:text-white ${link.hideSm ? "hidden sm:inline-block" : ""}`}>
              {link.text}
            </Link>
          ))}
          <CartLink />
        </nav>
      </div>
    </header>
  );
}
