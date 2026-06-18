const items = [
  {
    value: '2–4 часа',
    label: 'в день на одного менеджера уходит на КП, поиск деталей и перенос данных.',
  },
  {
    value: '10–20%',
    label: 'лидов теряются между звонком, почтой, мессенджерами и ручным переносом.',
  },
  {
    value: '3–7%',
    label: 'маржи съедают ошибки в тиражах, технологии нанесения и сроках.',
  },
]

export default function Trust() {
  return (
    <section className="section-shell py-16 sm:py-20">
      <div className="card bg-trust p-6 text-white sm:p-8 lg:p-10">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Без системы мерч-отдел платит временем и маржой
          </h2>
          <p className="mt-4 text-white/80">
            Это не абстрактные потери. Это часы ручной сборки, забытые обещания
            и переделки, которые возникают из-за разрозненного процесса.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {items.map((item) => (
            <div key={item.value} className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur">
              <div className="text-3xl font-bold tracking-tight">{item.value}</div>
              <p className="mt-3 text-sm leading-6 text-white/85">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
