const cases = [
  {
    title: 'Входящие заявки',
    before: '25 заявок в неделю, КП делали по полчаса, часть лидов терялась в WhatsApp.',
    after: '25–30 КП в неделю собираются за 7–12 минут, а следующий шаг фиксируется сразу после звонка.',
    outcome: '+30–40% к скорости обработки и меньше «забытых» заявок.',
    calc: 'Типовой расчёт: для отдела из 3 менеджеров экономия до 45–60 часов в месяц.',
  },
  {
    title: 'Сложные согласования по мерчу',
    before: 'Макет, технология и тираж согласовывались в 4–6 переписках, потом всплывали правки.',
    after: 'У сделки есть версия КП, история изменений и зафиксированный контекст.',
    outcome: 'Меньше переделок, меньше путаницы по версиям, спокойнее производство.',
    calc: 'Типовой расчёт: минус 1–2 ошибочных цикла в месяц на менеджера.',
  },
  {
    title: 'Контроль отдела',
    before: 'Собственник смотрел только на «активность»: звонки есть, а выручка не растёт.',
    after: 'Видно, сколько КП отправлено, где зависли сделки, кто не сделал следующий шаг.',
    outcome: 'Управлять можно по цифрам, а не по ощущениям.',
    calc: 'Типовой расчёт: снижение потерь на просроченных follow-up до 15–25%.',
  },
]

export default function Cases() {
  return (
    <section className="section-shell py-16 sm:py-20">
      <div className="max-w-2xl">
        <h2 className="section-title">Типовые сценарии до и после</h2>
        <p className="section-lead">
          Формулировки опираются на реальные боли мерч-команд и на расчёты,
          которые удобно использовать на лендинге как ориентир.
        </p>
      </div>

      <div className="mt-10 grid gap-6">
        {cases.map((item, index) => (
          <article key={index} className="card p-6 sm:p-7">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <h3 className="text-2xl font-semibold tracking-tight text-ink">{item.title}</h3>

                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
                      Было
                    </p>
                    <p className="mt-2 text-base leading-7 text-ink">{item.before}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
                      Стало
                    </p>
                    <p className="mt-2 text-base leading-7 text-ink">{item.after}</p>
                  </div>
                </div>
              </div>

              <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Итог
                </p>
                <p className="mt-2 text-base leading-7 text-ink">{item.outcome}</p>
                <p className="mt-4 text-sm leading-6 text-slate-500">{item.calc}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
