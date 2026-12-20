
import { CheckCircle2, Clock3, PackageSearch } from 'lucide-react'
import { order, formatMoney } from '../data/order'

export default function ProductTable() {
  return (
    <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      <div className="p-6 flex flex-wrap justify-between items-center gap-3">
        <div>
          <h2 className="font-semibold text-slate-800">Состав заявки</h2>
          <p className="text-xs text-slate-400 mt-1">
            Товары, запрошенные покупателем, и предложения поставщика
          </p>
        </div>
        <span className="text-xs bg-emerald-50 text-emerald-700 px-3 py-2 rounded-lg font-medium">
          {order.processedCount} из {order.totalCount} подобрано
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1050px] text-left">
          <thead>
            <tr className="bg-slate-50 border-y border-slate-100 text-[11px] uppercase tracking-wide text-slate-400">
              <th className="px-5 py-4 font-semibold">№</th>
              <th className="px-5 py-4 font-semibold w-[280px]">Запрос покупателя</th>
              <th className="px-5 py-4 font-semibold w-[300px]">Предложение поставщика</th>
              <th className="px-5 py-4 font-semibold">Кол-во</th>
              <th className="px-5 py-4 font-semibold">Цена</th>
              <th className="px-5 py-4 font-semibold">Сумма</th>
              <th className="px-5 py-4 font-semibold">Отгрузка</th>
              <th className="px-5 py-4 font-semibold">Статус</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {order.items.map((item) => {
              const pending = item.status === 'pending'

              return (
                <tr
                  key={item.id}
                  className={pending ? 'bg-amber-50/40' : 'hover:bg-slate-50/70'}
                >
                  <td className="px-5 py-5 text-xs text-slate-400">
                    {String(item.id).padStart(2, '0')}
                  </td>

                  <td className="px-5 py-5">
                    <p className="text-xs font-medium text-slate-700 leading-5">
                      {item.clientName}
                    </p>
                  </td>

                  <td className="px-5 py-5">
                    {pending ? (
                      <div className="flex items-center gap-2 text-amber-700">
                        <PackageSearch size={16} />
                        <span className="text-xs font-medium">
                          Ожидает подбора
                        </span>
                      </div>
                    ) : (
                      <>
                        <p className="text-xs text-slate-700 leading-5">
                          {item.supplierName}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-1">
                          Артикул: {item.sku}
                        </p>
                      </>
                    )}
                  </td>

                  <td className="px-5 py-5 text-xs text-slate-600 whitespace-nowrap">
                    {item.quantity} {item.unit}
                  </td>

                  <td className="px-5 py-5 text-xs text-slate-600 whitespace-nowrap">
                    {item.unitPriceKopecks !== null
                      ? formatMoney(item.unitPriceKopecks)
                      : '—'}
                  </td>

                  <td className="px-5 py-5 text-xs font-semibold text-slate-700 whitespace-nowrap">
                    {item.lineTotalKopecks !== null
                      ? formatMoney(item.lineTotalKopecks)
                      : '—'}
                  </td>

                  <td className="px-5 py-5 text-xs text-slate-500">
                    {item.shippingEta ?? '—'}
                  </td>

                  <td className="px-5 py-5">
                    {pending ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 text-amber-800 px-2.5 py-1 text-[10px] font-semibold whitespace-nowrap">
                        <Clock3 size={12} />
                        Подбирается
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 text-emerald-700 px-2.5 py-1 text-[10px] font-semibold whitespace-nowrap">
                        <CheckCircle2 size={12} />
                        Подобран
                      </span>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="p-5 border-t border-slate-100 flex flex-wrap justify-between items-center gap-3">
        <p className="text-xs text-slate-400">
          Неподобранная позиция не включена в расчёт.
        </p>
        <div className="text-right">
          <p className="text-[11px] text-slate-400">Предварительная стоимость 9 позиций</p>
          <p className="text-xl font-bold text-slate-800">
            {formatMoney(order.totalKopecks)}
          </p>
        </div>
      </div>
    </section>
  )
}
