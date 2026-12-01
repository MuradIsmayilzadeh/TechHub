"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart, FREE_DELIVERY_FROM } from "../lib/cart";

function Qty({ item }) {
  const { setQty } = useCart();
  return (
    <div className="inline-flex items-center rounded-full border border-white/10">
      <button type="button" aria-label="Azalt" onClick={() => setQty(item.id, item.qty - 1)} className="grid h-9 w-9 place-items-center rounded-full text-lg text-zinc-300 hover:text-white">−</button>
      <span className="w-6 text-center font-semibold">{item.qty}</span>
      <button type="button" aria-label="Artır" onClick={() => setQty(item.id, item.qty + 1)} disabled={item.qty >= 10} className="grid h-9 w-9 place-items-center rounded-full text-lg text-zinc-300 hover:text-white disabled:opacity-30">+</button>
    </div>
  );
}

export default function CartPage() {
  const { items, ready, remove, clear, count, subtotal, delivery, total } = useCart();
  const [order, setOrder] = useState(null);

  if (!ready) return <div className="mx-auto max-w-6xl px-4 py-20 text-zinc-400">Yüklənir…</div>;

  if (order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20">
        <div className="rounded-3xl border border-orange-500/40 bg-orange-500/10 p-10 text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-orange-500 text-3xl text-white shadow-lg shadow-orange-500/40">✓</div>
          <h1 className="mt-6 text-3xl font-bold">Sifariş qəbul edildi!</h1>
          <p className="mt-3 text-zinc-300">Sifariş nömrəniz: <b className="font-mono text-white">{order.number}</b></p>
          <p className="mt-1 text-zinc-400">{order.count} məhsul · {order.total} ₼. Operatorumuz qısa zamanda {order.phone} nömrəsi ilə əlaqə saxlayacaq.</p>
          <Link href="/" className="btn-primary mt-8">Alış-verişə davam et</Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-full border border-white/10 bg-zinc-900 text-3xl">🛒</div>
        <h1 className="mt-6 text-3xl font-bold">Səbətiniz boşdur</h1>
        <p className="mt-2 text-zinc-400">Bəyəndiyiniz məhsulları səbətə əlavə edin.</p>
        <Link href="/#products" className="btn-primary mt-8">Məhsullara bax</Link>
      </div>
    );
  }

  const left = FREE_DELIVERY_FROM - subtotal;

  const submit = (e) => {
    e.preventDefault();
    const phone = new FormData(e.target).get("phone");
    setOrder({ number: `TH-${Date.now().toString().slice(-6)}`, count, total, phone });
    clear();
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-3xl font-bold">Səbət <span className="text-zinc-500">({count})</span></h1>
        <button type="button" onClick={() => window.confirm("Səbət təmizlənsin?") && clear()} className="text-sm text-zinc-400 hover:text-red-400">Səbəti təmizlə</button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.id} className="flex gap-4 rounded-2xl border border-white/10 bg-zinc-900 p-4">
              <Link href={`/product/${item.id}`} className="shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={item.name} className="h-24 w-24 rounded-xl object-cover" />
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <Link href={`/product/${item.id}`} className="font-semibold hover:text-orange-400">{item.name}</Link>
                  <button type="button" onClick={() => remove(item.id)} aria-label={`${item.name} — sil`} className="text-zinc-500 hover:text-red-400">✕</button>
                </div>
                <span className="text-sm text-zinc-400">{item.price} ₼</span>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <Qty item={item} />
                  <span className="text-lg font-bold">{item.price * item.qty} ₼</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="h-fit space-y-4 lg:sticky lg:top-24">
          <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
            <h2 className="text-lg font-semibold">Sifariş xülasəsi</h2>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between text-zinc-400"><span>Məhsullar ({count})</span><span>{subtotal} ₼</span></div>
              <div className="flex justify-between text-zinc-400"><span>Çatdırılma</span><span>{delivery ? `${delivery} ₼` : "Pulsuz"}</span></div>
              <div className="flex justify-between border-t border-white/10 pt-3 text-lg font-bold"><span>Cəmi</span><span>{total} ₼</span></div>
            </div>
            {left > 0 && (
              <div className="mt-4">
                <p className="text-xs text-zinc-400">Pulsuz çatdırılmaya <b className="text-orange-400">{left} ₼</b> qaldı</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full bg-orange-500" style={{ width: `${(subtotal / FREE_DELIVERY_FROM) * 100}%` }} /></div>
              </div>
            )}
          </div>

          <form onSubmit={submit} className="space-y-3 rounded-2xl border border-white/10 bg-zinc-900 p-6">
            <h2 className="text-lg font-semibold">Çatdırılma məlumatları</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <input className="field" name="first" placeholder="Ad" required />
              <input className="field" name="last" placeholder="Soyad" required />
            </div>
            <input className="field" name="phone" type="tel" placeholder="Telefon (+994 ...)" pattern="[+0-9 ()-]{7,}" required />
            <input className="field" name="address" placeholder="Ünvan" required />
            <select className="field" name="payment" defaultValue="cash">
              <option value="cash">Qapıda nağd ödəniş</option>
              <option value="card">Qapıda kartla ödəniş</option>
              <option value="installment">Hissə-hissə ödəniş</option>
            </select>
            <button type="submit" className="btn-primary w-full">Sifarişi təsdiqlə · {total} ₼</button>
          </form>
        </div>
      </div>
    </div>
  );
}
