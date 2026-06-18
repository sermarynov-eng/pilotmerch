const features = [
  {
    problem: 'КП собираются руками по 20–40 минут и каждый раз заново.',
    solution: 'Платформа подбирает товары и собирает КП из контекста звонка, бюджета, повода и отрасли.',
    result: 'КП уходит быстрее, менеджер делает больше касаний в день, а не сидит в шаблонах.',
  },
  {
    problem: 'Согласования живут в чатах, а следующий шаг часто забывают.',
    solution: 'Автозадачи, единая карточка сделки, таймлайн и контроль статусов.',
    result: 'Видно, где зависает сделка, кто не перезвонил и где теряются деньги.',
  },
  {
    problem: 'Ошибки в технологии нанесения, количестве и версии макета бьют по марже.',
    solution: 'Версионирование КП, snapshot-ы, фиксация деталей звонка и контекста заказа.',
    result: 'Меньше переделок, меньше «я не это имел в виду», меньше потерь на исправлениях.',
  },
]

export default function Features() {
  return (
    <section className="section-shell py-16 sm:py-20">
      <div className="max-w-2xl">
        <h2 className="section-title">Что платформа меняет в работе отдела</h2>
        <p className="section-lead">
          Каждый блок построен от боли к функции и дальше — к управленческому
          результату. Без «возможностей ради возможностей».
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {features.map((item, index) => (
          <article key={index} className="card p-6 sm:p-7">
            <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-accent/10 text-sm font-bold text-accent">
              0{index + 1}
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Проблема
                </p>
                <p className="mt-2 text-base leading-7 text-ink">{item.problem}</p>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Решение
                </p>
                <p className="mt-2 text-base leading-7 text-ink">{item.solution}</p>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Результат для руководителя
                </p>
                <p className="mt-2 text-base leading-7 text-ink">{item.result}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
