import Link from "next/link";
import Navbar from "./navbar";
import { CartProvider } from "../lib/cart";

export default function Layout({ children }) {
  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-white/10 py-10 text-sm text-zinc-500">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-3">
            <div>
              <p className="font-serif text-2xl text-white">Tech<span className="italic text-orange-300">Hub</span></p>
              <p className="mt-2">Orijinal texnologiya, rəsmi zəmanət və sürətli çatdırılma.</p>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-semibold text-zinc-300">Keçidlər</span>
              <Link href="/#products" className="hover:text-white">Məhsullar</Link>
              <Link href="/cart" className="hover:text-white">Səbət</Link>
              <Link href="/about" className="hover:text-white">Haqqımızda</Link>
              <Link href="/contact" className="hover:text-white">Əlaqə</Link>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-semibold text-zinc-300">Əlaqə</span>
              <span>+994 12 000 00 00</span>
              <span>info@techhub.az</span>
              <span>Bakı, Azərbaycan</span>
            </div>
          </div>
          <div className="mx-auto mt-8 max-w-6xl border-t border-white/5 px-4 pt-6">© {new Date().getFullYear()} TechHub. Bütün hüquqlar qorunur.</div>
        </footer>
      </div>
    </CartProvider>
  );
}
