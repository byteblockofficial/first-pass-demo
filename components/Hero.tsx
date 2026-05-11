export default function Hero() {
  return (
    <section className="bg-[var(--color-primary)] text-white py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block bg-[var(--color-secondary)] text-white text-sm font-semibold px-3 py-1.5 rounded-full mb-6">94% first-time pass rate</span>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-4">Pass first time — Stockport&apos;s highest pass rate</h1>
          <p className="text-white/80 text-lg mb-8">DVSA Approved · Manual & automatic · Intensive courses available · Free assessment lesson</p>
          <div className="flex flex-wrap gap-4">
            <a href="tel:01610000007" className="inline-flex items-center gap-2 bg-[var(--color-secondary)] hover:bg-[var(--color-secondary-dark)] text-white font-bold px-6 py-3.5 rounded-md transition-colors">📞 Book your first lesson</a>
            <a href="/lessons" className="inline-flex items-center gap-2 border border-white/40 hover:border-white text-white font-semibold px-6 py-3.5 rounded-md transition-colors">View all lessons</a>
          </div>
          <div className="flex items-center gap-2 mt-8">
            <span className="text-[var(--color-secondary)] text-xl font-bold">4.9★</span>
            <span className="text-white/70 text-sm">from 47 Google reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
}
