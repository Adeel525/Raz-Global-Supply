export function PageHeader({ kicker, title, lede }: { kicker: string; title: string; lede: string }) {
  return (
    <section className="navy-grid bg-navy text-white">
      <div className="mx-auto max-w-[1440px] px-[7vw] py-20 md:py-28">
        <p className="hero-enter section-kicker text-[11px] font-bold tracking-[0.22em] text-gold uppercase">{kicker}</p>
        <h1 className="hero-enter hero-enter-1 mt-4 max-w-4xl font-heading text-4xl leading-[1.05] font-extrabold tracking-[-0.03em] md:text-6xl">{title}</h1>
        <p className="hero-enter hero-enter-2 mt-6 max-w-2xl text-sm leading-7 text-[#d3dce4] md:text-base">{lede}</p>
      </div>
    </section>
  )
}
