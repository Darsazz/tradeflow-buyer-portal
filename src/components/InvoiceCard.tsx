
import { FileText, Download, ShieldCheck, CreditCard } from 'lucide-react'
import { order, formatMoney } from '../data/order'

type Props = {
  isPaid: boolean
  onTogglePayment: () => void
}

export default function InvoiceCard({ isPaid, onTogglePayment }: Props) {
  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-slate-800">Счёт на оплату</h2>
          <p className="text-xs text-slate-400 mt-1">
            Документ по заявке №{order.number}
          </p>
        </div>
        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
          <FileText size={20} />
        </div>
      </div>

      <div className="mt-5 p-4 rounded-xl border border-slate-100 bg-slate-50 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center">
          <FileText size={20} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-slate-700 truncate">
            {order.invoice.filename}
          </p>
          <p className="text-[11px] text-slate-400">Учебный PDF-документ</p>
        </div>
        <span className="text-[10px] font-bold text-red-600">PDF</span>
      </div>

      <div className="flex justify-between items-center mt-5">
        <span className="text-xs text-slate-500">Сумма счёта</span>
        <span className="text-lg font-bold text-slate-800">
          {formatMoney(order.totalKopecks)}
        </span>
      </div>

      <div className={`mt-4 flex items-center gap-2 rounded-lg px-3 py-2.5 ${
        isPaid
          ? 'text-emerald-700 bg-emerald-50'
          : 'text-amber-700 bg-amber-50'
      }`}>
        <CreditCard size={16} />
        <span className="text-xs font-medium">
          {isPaid ? 'Оплачено' : 'Ожидает оплаты'}
        </span>
      </div>

      <a
        href={order.invoice.url}
        download={order.invoice.filename}
        className="mt-4 w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-3 text-sm font-semibold transition"
      >
        <Download size={17} />
        Скачать счёт PDF
      </a>

      <button
        onClick={onTogglePayment}
        className="mt-3 w-full rounded-xl border border-slate-200 py-3 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition"
      >
        {isPaid ? 'Вернуть статус «Не оплачено»' : 'Симулировать оплату (демо)'}
      </button>

      <div className="mt-4 flex items-start gap-2 text-[10px] text-slate-400 leading-4">
        <ShieldCheck size={14} className="shrink-0 mt-0.5" />
        Демонстрационное изменение статуса. Реальный платёж не выполняется.
        Учебный документ не предназначен для реальных платежей.
      </div>
    </section>
  )
}
