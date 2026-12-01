"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import ProductCard from "./components/ProductCard";
import { sampleProducts } from "./lib/sample-products";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Hamısı");

  useEffect(() => {
    // Static builds (GitHub Pages) have no API: show the built-in catalogue.
    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "1") {
      setProducts(sampleProducts);
      setLoading(false);
      return;
    }
    fetch("/api/posts")
      .then((r) => (r.ok ? r.json() : { products: [] }))
      .then((d) => setProducts(d.products || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => ["Hamısı", ...new Set(products.map((p) => p.category).filter(Boolean))], [products]);
  const visible = products.filter(
    (p) => (category === "Hamısı" || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <section className="border-b border-white/10">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:py-24 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="label">Yeni kolleksiya · 2026</p>
            <h1 className="mt-6 text-5xl font-light leading-[1.02] tracking-tight sm:text-7xl">
              Texnologiya,<br /><span className="font-serif italic text-orange-400">diqqətlə seçilmiş.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg font-light text-zinc-400">Telefon, noutbuk, qulaqlıq və aksesuarlar. Rəsmi zəmanət və 300 ₼-dan yuxarı sifarişlərə pulsuz çatdırılma.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#products" className="btn-primary">Kolleksiyaya bax</a>
              <Link href="/contact" className="btn-ghost">Məsləhət al</Link>
            </div>
          </div>
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=1400&q=80" alt="AirPods Pro 2" className="aspect-[4/5] w-full object-cover sm:aspect-[5/4]" />
            <p className="mt-3 text-xs uppercase tracking-[0.25em] text-zinc-500">AirPods Pro 2 — 549 ₼</p>
          </div>
        </div>
        <div className="mx-auto grid max-w-6xl grid-cols-3 border-t border-white/10 px-4 text-sm text-zinc-400">
          {[["24 saat", "Bakıda çatdırılma"], ["12 ay", "Rəsmi zəmanət"], ["0%", "Hissə-hissə ödəniş"]].map(([v, l], i) => (
            <div key={l} className={`py-8 ${i ? "border-l border-white/10 pl-6" : ""}`}>
              <strong className="block font-serif text-3xl font-normal text-white">{v}</strong>
              <span className="mt-1 block text-xs uppercase tracking-[0.2em]">{l}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="products" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-24">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="label">Kataloq</p>
            <h2 className="mt-4 text-4xl font-light tracking-tight">Məhsullar</h2>
          </div>
          <input className="field sm:max-w-xs" placeholder="Məhsul axtar..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} onClick={() => setCategory(c)} className={`border-b px-1 py-2 text-xs uppercase tracking-[0.18em] transition mr-5 ${category === c ? "border-orange-400 text-white" : "border-transparent text-zinc-500 hover:text-zinc-200"}`}>
              {c}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => <div key={i} className="h-80 animate-pulse rounded-2xl bg-zinc-900" />)}
          </div>
        ) : visible.length === 0 ? (
          <p className="rounded-2xl border border-white/10 p-10 text-center text-zinc-400">Heç bir məhsul tapılmadı.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((product) => <ProductCard key={product._id} product={product} />)}
          </div>
        )}
      </section>
    </>
  );
}
