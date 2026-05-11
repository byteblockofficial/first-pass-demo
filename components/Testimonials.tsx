const testimonials = [
  { quote: "Passed first time after just 22 hours of lessons. The patient, structured approach made all the difference.", author: "A.J.", location: "Stockport" },
  { quote: "I'd failed twice elsewhere before coming here. Passed with just 3 minors. Genuinely life-changing.", author: "K.M.", location: "Hazel Grove" },
  { quote: "The free assessment lesson showed me exactly what I needed to work on. Efficient, friendly, professional.", author: "T.R.", location: "Cheadle" },
];

export default function Testimonials() {
  return (
    <section className="py-16 bg-[var(--color-surface)]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-[var(--color-primary)] mb-8">What students say</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <blockquote key={t.author} className="bg-white border-l-4 border-[var(--color-secondary)] p-6 rounded-lg shadow-sm">
              <p className="text-[var(--color-text)] leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
              <footer className="text-sm font-semibold text-[var(--color-text-muted)]">{t.author} · {t.location}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
