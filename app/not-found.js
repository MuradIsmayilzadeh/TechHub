import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-28 text-center">
      <p className="font-mono text-7xl font-bold text-orange-500/80">404</p>
      <h1 className="mt-4 text-3xl font-light">Səhifə tapılmadı</h1>
      <p className="mt-2 text-zinc-400">Axtardığınız səhifə silinib və ya heç vaxt mövcud olmayıb.</p>
      <Link href="/" className="btn-primary mt-8">Ana səhifəyə qayıt</Link>
    </div>
  );
}
