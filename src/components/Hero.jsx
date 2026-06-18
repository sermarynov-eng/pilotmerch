export default function Hero() {
  return (
    <section className="section-shell pt-8 sm:pt-12 lg:pt-16">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            Платформа для мерч-продаж
          </div>

          <h1 className="mt-6 max-w-xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            КП и сделки не тонут в ручном хаосе
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Платформа собирает звонки, КП, товары и задачи в один поток: менеджер
            продаёт, а не ищет данные в Excel, WhatsApp и голове у коллег.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#contact" className="btn-accent">
              Посмотреть, как это работает
            </a>
            <p className="text-sm leading-6 text-slate-500">
              Без тяжёлого внедрения и лишних слоёв интерфейса.
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-6 top-8 h-24 w-24 rounded-full bg-accent/10 blur-2xl" />
          <div className="absolute -right-6 bottom-8 h-24 w-24 rounded-full bg-trust/10 blur-2xl" />

          <div className="card overflow-hidden p-6 sm:p-8">
            <div className="rounded-2xl bg-slate-50 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">Сегодня</p>
                  <p className="mt-1 text-lg font-semibold text-ink">Поток сделок</p>
                </div>
                <span className="pill">AI + CRM</span>
              </div>

              <div className="mt-6 grid gap-3">
                {[
                  ['Звонок →', 'вытащены бюджет и сроки'],
                  ['КП →', 'собрано из контекста'],
                  ['Задача →', 'назначен следующий шаг'],
                ].map(([title, text]) => (
                  <div key={title} className="rounded-2xl border border-slate-200 bg-white p-4">
                    <p className="text-sm font-semibold text-ink">{title}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                ['40–80 ч', 'экономии в месяц'],
                ['10–20%', 'лидов не теряется'],
                ['3–7%', 'маржи сохраняется'],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl border border-slate-200 p-4">
                  <div className="text-lg font-semibold text-ink">{value}</div>
                  <div className="mt-1 text-xs leading-5 text-slate-500">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
