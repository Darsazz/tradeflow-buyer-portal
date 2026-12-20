
import { FileText, PackageCheck, Clock3, CreditCard } from 'lucide-react'
import { order, formatMoney } from '../data/order'

type Props = {
  isPaid: boolean
}

export default function OrderSummary({ isPaid }: Props) {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <div className="bg-white border border-slate-200 rounded-2xl p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-500">Номер заявки</span>
          <FileText size={19} className="text-blue-600" />
        </div>
        <p className="text-2xl font-bold text-slate-800 mt-3">#{order.number}</p>
        <p className="text-xs text-slate-400 mt-1">Покупательская заявка</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-500">Подбор товаров</span>
          <PackageCheck size={19} className="text-emerald-600" />
        </div>
        <p className="text-2xl font-bold text-slate-800 mt-3">
          {order.processedCount} из {order.totalCount}
        </p>
        <div className="h-1.5 bg-slate-100 rounded-full mt-3 overflow-hidden">
          <div
            className="h-full bg-emerald-500 rounded-full"
            style={{ width: `${order.processedCount / order.totalCount * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-500">Предварительная сумма</span>
          <Clock3 size={19} className="text-amber-500" />
        </div>
        <p className="text-2xl font-bold text-slate-800 mt-3">
          {formatMoney(order.totalKopecks)}
        </p>
        <p className="text-xs text-amber-600 mt-1">1 позиция ещё без цены</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-500">Статус оплаты</span>
          <CreditCard size={19} className={isPaid ? 'text-emerald-600' : 'text-slate-500'} />
        </div>
        <p className={`text-xl font-bold mt-3 ${isPaid ? 'text-emerald-600' : 'text-amber-600'}`}>
          {isPaid ? 'Оплачено' : 'Не оплачено'}
        </p>
        <p className="text-xs text-slate-400 mt-1">Отдельно от статуса подбора</p>
      </div>
    </section>
  )
}
