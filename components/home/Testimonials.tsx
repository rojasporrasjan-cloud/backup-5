function Stars() {
  return <span aria-hidden>⭐⭐⭐⭐⭐</span>;
}

export default function Testimonials() {
  const items = [
    { name: 'Ana G.', text: 'La asesoría fue increíble. Nuestro mini pig es súper dócil y limpio.' },
    { name: 'Luis R.', text: 'Nos guiaron en todo. Se nota el amor con que crían los cerditos.' },
    { name: 'María P.', text: 'Experiencia 10/10. Acompañamiento antes y después de adoptar.' },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="text-2xl md:text-3xl font-bold text-rose-950">Lo que dicen las familias</h2>
      <div className="mt-6 grid md:grid-cols-3 gap-6">
        {items.map((t) => (
          <figure key={t.name} className="rounded-xl border border-rose-200/60 bg-white/80 p-5 shadow-sm transition-shadow hover:shadow-lg">
            <div className="text-rose-700 text-sm"><Stars /></div>
            <blockquote className="mt-2 text-[#5b524c]">{t.text}</blockquote>
            <figcaption className="mt-3 text-sm font-semibold text-rose-950">— {t.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}