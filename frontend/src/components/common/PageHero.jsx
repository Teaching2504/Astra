export default function PageHero({ title, text, children }) {
  return (
    <section className="relative overflow-hidden bg-navy py-16 text-[#dfe4ff] lg:py-20 dark:bg-[#08103a]">
      <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border-[40px] border-yellow/25" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-6 left-[12%] h-2 w-2 rounded-full bg-yellow shadow-[0_0_14px_#ffca00]" aria-hidden="true" />
      <div className="pointer-events-none absolute right-[30%] top-10 h-1.5 w-1.5 rounded-full bg-white/80" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1280px] px-6">
        <h1 className="text-[clamp(26px,3.6vw,44px)] font-bold !text-white">{title}</h1>
        {text && <p className="mt-3 max-w-2xl">{text}</p>}
        {children}
      </div>
    </section>
  );
}
