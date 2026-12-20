
import {
  LayoutDashboard,
  ShoppingCart,
  FileText,
  Package,
  Users,
  Settings,
  HelpCircle,
  ChevronLeft,
  CircleUserRound,
} from 'lucide-react'

type SidebarProps = {
  activePage: string
  onNavigate: (page: string) => void
}

export default function Sidebar({ activePage, onNavigate }: SidebarProps) {
  const menu = [
    { title: 'Главная', icon: LayoutDashboard },
    { title: 'Мои заявки', icon: ShoppingCart },
    { title: 'Документы', icon: FileText },
    { title: 'Поставки', icon: Package },
    { title: 'Контрагенты', icon: Users },
  ]

  return (
    <aside className="w-[250px] min-h-screen bg-[#111c32] text-white flex flex-col shrink-0">
      <div className="h-[76px] px-6 flex items-center gap-3 border-b border-white/10">
        <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-lg">
          T
        </div>
        <div>
          <div className="font-bold text-lg tracking-tight">TradeFlow</div>
          <div className="text-[10px] text-slate-400 tracking-[2px] uppercase">
            Business portal
          </div>
        </div>
      </div>

      <div className="px-4 pt-7">
        <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-[1.5px] px-3 mb-3">
          Рабочее пространство
        </p>

        <nav className="space-y-1">
          {menu.map((item) => {
            const Icon = item.icon
            const active = activePage === item.title

            return (
              <button
                key={item.title}
                onClick={() => onNavigate(item.title)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm transition ${
                  active
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/30'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon size={18} strokeWidth={1.8} />
                <span>{item.title}</span>
                {item.title === 'Мои заявки' && (
                  <span className="ml-auto text-[11px] bg-white/10 px-2 py-0.5 rounded-md">
                    1
                  </span>
                )}
              </button>
            )
          })}
        </nav>
      </div>

      <div className="mt-auto px-4 pb-5">
        <div className="border-t border-white/10 pt-4 space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-3 text-sm text-slate-400 hover:text-white">
            <HelpCircle size={18} />
            Поддержка
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-3 text-sm text-slate-400 hover:text-white">
            <Settings size={18} />
            Настройки
          </button>
        </div>

        <div className="mt-4 p-3 rounded-xl bg-white/5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center">
            <CircleUserRound size={20} />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold truncate">Покупатель</p>
            <p className="text-[10px] text-slate-400">Демо-аккаунт</p>
          </div>
          <ChevronLeft size={16} className="ml-auto text-slate-500" />
        </div>
      </div>
    </aside>
  )
}
