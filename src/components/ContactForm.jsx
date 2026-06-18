export default function ContactForm() {
  return (
    <section id="contact" className="section-shell py-16 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
        <div>
          <h2 className="section-title">Получите демо или ранний доступ</h2>
          <p className="section-lead">
            Покажем, как платформа собирает звонки, КП и задачи в один процесс без
            лишней ручной работы. Если у вас мерч-продажи уже упираются в хаос, это
            займет меньше времени, чем один неудачный цикл согласований.
          </p>
        </div>

        <div className="card p-6 sm:p-7">
          <form className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Имя</label>
              <input
                type="text"
                placeholder="Как к вам обращаться"
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-accent"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Рабочая почта</label>
              <input
                type="email"
                placeholder="name@company.ru"
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-accent"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Комментарий</label>
              <textarea
                rows="4"
                placeholder="Что сейчас больше всего тормозит продажи?"
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-accent"
              />
            </div>
            <button type="submit" className="btn-accent w-full">
              Запросить демо
            </button>
            <p className="text-xs leading-5 text-slate-500">
              Нажимая кнопку, вы отправляете запрос на демонстрацию платформы.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
