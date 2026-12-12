export default function PageHero({ kicker, title, children }) {
  return (
    <header className="border-b border-plum/15 bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        {kicker ? <p className="text-xs uppercase tracking-[0.28em] text-lilac">{kicker}</p> : null}
        <h1 className="mt-3 max-w-4xl font-display text-6xl leading-[0.86] text-plum md:text-8xl">{title}</h1>
        {children ? <div className="mt-6 max-w-2xl text-lg leading-relaxed">{children}</div> : null}
      </div>
    </header>
  );
}
