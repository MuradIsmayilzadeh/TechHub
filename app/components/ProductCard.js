import Link from "next/link";
import { AddToCart } from "./CartButton";

export default function ProductCard({ product }) {
  return (
    <div className="group flex flex-col">
      <Link href={`/product/${product._id}`} className="relative block aspect-[4/5] overflow-hidden bg-zinc-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
        {product.category && (
          <span className="absolute left-4 top-4 bg-zinc-950/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-200">{product.category}</span>
        )}
      </Link>
      <div className="flex flex-1 flex-col border-b border-white/10 pb-5 pt-5">
        <Link href={`/product/${product._id}`} className="text-lg font-medium text-zinc-100 transition hover:text-orange-300">{product.name}</Link>
        <p className="mt-1 line-clamp-2 flex-1 text-sm font-light text-zinc-500">{product.description}</p>
        <div className="mt-5 flex items-center justify-between">
          <span className="font-serif text-2xl text-zinc-100">{product.price} ₼</span>
          <div className="flex items-center gap-4">
            <Link href={`/buy/${product._id}`} className="text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-400 transition hover:text-zinc-100">Al</Link>
            <AddToCart product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
