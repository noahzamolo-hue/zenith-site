const steps = [
  {
    title: 'Free walkthrough',
    detail:
      'We walk your site with you, note every room and surface, and ask how you want it cleaned. It takes about 30 minutes.',
  },
  {
    title: 'Written scope and fixed price',
    detail:
      'You get a written scope listing every task and how often it is done, with one fixed monthly price. No hourly surprises.',
  },
  {
    title: 'Same team, on your schedule',
    detail:
      'A dedicated team cleans on the days and times you choose, with a named supervisor you can call directly.',
  },
  {
    title: 'Photo checklist after every clean',
    detail:
      'Each visit ends with a photo checklist sent to you. If anything was missed, we come back within 24 hours to fix it at no charge.',
  },
]

export default function HowItWorks() {
  return (
    <section className="py-20" style={{ backgroundColor: '#0D1F3C' }}>
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <p className="text-xs font-bold tracking-[0.28em] uppercase mb-3" style={{ color: '#2A7FBC' }}>
          How it works
        </p>
        <h2
          className="text-2xl md:text-3xl font-bold text-white mb-10"
          style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
        >
          From walkthrough to first clean
        </h2>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="rounded-xl p-6"
              style={{ backgroundColor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <span
                className="inline-flex w-8 h-8 rounded-full items-center justify-center text-sm font-bold mb-4"
                style={{ backgroundColor: 'rgba(42,127,188,0.18)', color: '#2A7FBC' }}
              >
                {i + 1}
              </span>
              <p className="text-white text-sm font-bold mb-2">{step.title}</p>
              <p className="text-white/55 text-sm leading-relaxed">{step.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
