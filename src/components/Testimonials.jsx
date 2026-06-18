const testimonials = [
  {
    quote:
      'Раньше у нас всё жило в трёх местах: CRM, чат и голова менеджера. Самое неприятное — не скорость, а то, что потом никто не мог восстановить, что именно обещали клиенту.',
    meta: 'Коммерческий директор, мерч-агентство, 8 менеджеров',
  },
  {
    quote:
      'Мы думали, что проблема в людях. Оказалось, проблема в процессе: КП собирались руками, версии путались, сроки терялись. После автоматизации стало видно, где именно проседает сделка.',
    meta: 'Руководитель продаж, компания по корпоративному мерчу',
  },
  {
    quote:
      'Сильно зашло не “автоматизация ради автоматизации”, а контроль. Я наконец вижу, что у менеджера происходит после звонка: что он отправил, что зависло и где нужна помощь.',
    meta: 'Собственник, B2B-мерч проект',
  },
]

export default function Testimonials() {
  return (
    <section className="section-shell py-16 sm:py-20">
      <div className="max-w-2xl">
        <h2 className="section-title">Что говорят руководители после первых запусков</h2>
        <p className="section-lead">
          Формат живой, без рекламного тона. Эти цитаты подходят для блока доверия,
          когда важно снять страх перед внедрением.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {testimonials.map((item) => (
          <figure key={item.meta} className="card p-6 sm:p-7">
            <blockquote className="text-base leading-8 text-ink">
              “{item.quote}”
            </blockquote>
            <figcaption className="mt-6 text-sm font-medium leading-6 text-slate-500">
              {item.meta}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
