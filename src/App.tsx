
import { useState } from 'react'
import { Building2, Mail, MapPin, Info } from 'lucide-react'

import Sidebar from './components/Sidebar'
import Header from './components/Header'
import StatusTimeline from './components/StatusTimeline'
import OrderSummary from './components/OrderSummary'
import ProductTable from './components/ProductTable'
import InvoiceCard from './components/InvoiceCard'

import { order } from './data/order'

export default function App() {
  const [activePage, setActivePage] = useState('Мои заявки')
  const [isPaid, setIsPaid] = useState(false)
  return (
    <div className="min-h-screen bg-[#f6f8fb] flex">
      <div className="hidden lg:block shrink-0">
        <Sidebar activePage={activePage} onNavigate={setActivePage} />
      </div>

      <div className="flex-1 min-w-0">
        <Header title={activePage} />

        <main className="max-w-[1600px] mx-auto p-4 sm:p-6 lg:p-8 space-y-6">

          {/* Заголовок заявки */}
          <section className="flex flex-wrap justify-between items-end gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                <span>Мои заявки</span>
                <span>/</span>
                <span className="text-slate-600">Заявка #{order.number}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Заявка #{order.number}
              </h1>

              <p className="text-sm text-slate-500 mt-2">
                Информация о подборе товаров и обработке заказа
              </p>
            </div>

            <span className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 border border-blue-100 rounded-lg px-3 py-2 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              В обработке
            </span>
          </section>

          {/* Сводка */}
          <OrderSummary isPaid={isPaid} />

          {/* Основной контент */}
          <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,0.85fr)] gap-6 items-start">

            <div className="space-y-6">
              <StatusTimeline />

              {/* Реквизиты покупателя */}
              <section className="bg-white border border-slate-200 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
                    <Building2 size={20} />
                  </div>
                  <div>
                    <h2 className="font-semibold text-slate-800">
                      Реквизиты покупателя
                    </h2>
                    <p className="text-xs text-slate-400 mt-1">
                      Данные плательщика по заявке
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <p className="text-[11px] text-slate-400 mb-1">
                      Наименование организации
                    </p>
                    <p className="text-sm font-semibold text-slate-700">
                      {order.payer.name}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-400 mb-1">ИНН</p>
                    <p className="text-sm font-medium text-slate-700">
                      {order.payer.inn}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-400 mb-1">КПП</p>
                    <p className="text-sm font-medium text-slate-700">
                      {order.payer.kpp}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-400 mb-1">Адрес</p>
                    <p className="text-sm text-slate-700 flex gap-2">
                      <MapPin size={15} className="shrink-0 text-slate-400 mt-0.5" />
                      {order.payer.address}
                    </p>
                  </div>

                  <div className="sm:col-span-2">
                    <p className="text-[11px] text-slate-400 mb-1">Электронная почта</p>
                    <p className="text-sm text-slate-700 flex items-center gap-2">
                      <Mail size={15} className="text-slate-400" />
                      {order.payer.email}
                    </p>
                  </div>
                </div>

                <div className="mt-5 p-3 rounded-lg bg-amber-50 border border-amber-100 flex gap-2">
                  <Info size={16} className="text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-800 leading-5">
                    Используются вымышленные учебные реквизиты.
                    Они не предназначены для реальных платежей.
                  </p>
                </div>
              </section>
            </div>

            {/* Правая колонка */}
            <div className="space-y-6">
              <InvoiceCard
                isPaid={isPaid}
                onTogglePayment={() => setIsPaid((prev) => !prev)}
              />

              <section className="bg-[#111c32] rounded-2xl p-5 text-white">
                <p className="text-xs text-slate-400">Текущая задача</p>
                <h3 className="font-semibold mt-2">
                  Завершение подбора товаров
                </h3>
                <p className="text-xs text-slate-400 mt-2 leading-5">
                  Одна позиция ещё ожидает предложения поставщика.
                  После подбора можно будет перейти к согласованию.
                </p>

                <div className="mt-5 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Готовность подбора</span>
                  <span className="font-semibold">90%</span>
                </div>

                <div className="h-1.5 rounded-full bg-white/10 mt-2 overflow-hidden">
                  <div className="h-full w-[90%] bg-blue-500 rounded-full" />
                </div>
              </section>
            </div>
          </div>

          {/* Таблица товаров */}
          <ProductTable />

          <footer className="py-3 flex flex-wrap justify-between gap-2 text-[11px] text-slate-400">
            <span>TradeFlow · Кабинет покупателя</span>
            <span>Демонстрационная версия интерфейса</span>
          </footer>
        </main>
      </div>
    </div>
  )
}
