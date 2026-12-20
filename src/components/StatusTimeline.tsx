
import { Check, PackageSearch, FileText, Truck, ClipboardCheck } from 'lucide-react'

const stages = [
  {
    title: 'Заявка получена',
    description: 'Заявка зарегистрирована в системе',
    status: 'done',
    icon: ClipboardCheck,
  },
  {
    title: 'Подбор товаров',
    description: 'Подобрано 9 из 10 позиций',
    status: 'current',
    icon: PackageSearch,
  },
  {
    title: 'Коммерческое предложение',
    description: 'После завершения подбора',
    status: 'future',
    icon: FileText,
  },
  {
    title: 'Подготовка к отгрузке',
    description: 'После согласования и оплаты',
    status: 'future',
    icon: Truck,
  },
]

export default function StatusTimeline() {
  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-7">
        <div>
          <h2 className="font-semibold text-slate-800">Этапы обработки заявки</h2>
          <p className="text-xs text-slate-400 mt-1">
            Текущий этап и дальнейший процесс
          </p>
        </div>
        <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-3 py-2 rounded-lg">
          Подбор товаров
        </span>
      </div>

      <div className="relative">
        <div className="absolute left-[17px] top-8 bottom-8 w-px bg-slate-200" />

        <div className="space-y-7">
          {stages.map((stage) => {
            const Icon = stage.icon
            const done = stage.status === 'done'
            const current = stage.status === 'current'

            return (
              <div key={stage.title} className="relative flex gap-4 items-start">
                <div
                  className={`relative z-10 w-9 h-9 shrink-0 rounded-full flex items-center justify-center ${
                    done
                      ? 'bg-emerald-100 text-emerald-700'
                      : current
                        ? 'bg-blue-600 text-white ring-4 ring-blue-50'
                        : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {done ? <Check size={18} /> : <Icon size={17} />}
                </div>

                <div className="pt-0.5">
                  <p className={`text-sm font-semibold ${
                    stage.status === 'future' ? 'text-slate-400' : 'text-slate-800'
                  }`}>
                    {stage.title}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    {stage.description}
                  </p>
                  {current && (
                    <span className="inline-block mt-2 text-[11px] font-medium text-blue-700">
                      Текущий этап
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-7 p-4 bg-blue-50/70 rounded-xl border border-blue-100">
        <p className="text-xs font-semibold text-blue-900">Следующее действие</p>
        <p className="text-xs text-blue-800 mt-1">
          Завершить подбор последней товарной позиции. После этого можно будет
          перейти к согласованию предложения.
        </p>
      </div>
    </section>
  )
}
