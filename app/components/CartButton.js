"use client";
import Link from "next/link";
import { useCart } from "../lib/cart";

export function CartLink() {
  const { count } = useCart();
  return (
    <Link href="/cart" aria-label={`Səbət (${count})`} className="relative ml-1 grid h-10 w-10 place-items-center border border-white/10 text-zinc-200 transition hover:border-zinc-300 hover:text-white">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
      </svg>
      {count > 0 && (
        <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-orange-300 px-1 text-[10px] font-semibold text-zinc-950">{count}</span>
      )}
    </Link>
  );
}

export function AddToCart({ product, variant = "icon" }) {
  const { add } = useCart();
  if (variant === "full") {
    return <button type="button" onClick={() => add(product)} className="btn-primary">Səbətə at</button>;
  }
  return (
    <button type="button" onClick={() => add(product)} aria-label={`${product.name} — səbətə at`} className="grid h-10 w-10 place-items-center border border-zinc-500/60 text-zinc-100 transition hover:border-zinc-100 hover:bg-zinc-100 hover:text-zinc-950">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
    </button>
  );
}
