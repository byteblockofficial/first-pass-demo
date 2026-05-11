const lessons = [
  { name: "Manual lessons", desc: "Learn in a dual-controlled manual car at your pace, with structured lesson plans from the start." },
  { name: "Automatic lessons", desc: "Automatic gearbox — ideal if you want to focus purely on road skills without changing gears." },
  { name: "Intensive courses", desc: "Pass in as little as 1–2 weeks with a structured daily programme. Pass Plus ready." },
  { name: "Theory test prep", desc: "Hazard perception and theory support to ensure you pass every element first time." },
  { name: "Pass Plus", desc: "Post-test advanced driving on motorways, in poor visibility, and at night. Reduces insurance." },
  { name: "Motorway driving", desc: "Supervised motorway sessions for new drivers — build confidence at speed and on slip roads." },
];

export default function Lessons() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-[var(--color-primary)] mb-2">Driving lessons &amp; courses</h2>
        <p className="text-[var(--color-text-muted)] mb-8">All courses include a free initial assessment lesson.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {lessons.map((s) => (
            <div key={s.name} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg p-6">
              <h3 className="font-semibold text-[var(--color-primary)] mb-2">{s.name}</h3>
              <p className="text-sm text-[var(--color-text-muted)]">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
