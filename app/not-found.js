import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-20">
      <p className="text-xs uppercase tracking-[0.28em]">404</p>
      <h1 className="mt-3 font-display text-7xl leading-none text-plum">This page is not on the bill.</h1>
      <Link href="/" className="mt-8 inline-flex bg-plum px-5 py-3 text-xs uppercase tracking-[0.18em] text-paper">
        Back home
      </Link>
    </div>
  );
}
