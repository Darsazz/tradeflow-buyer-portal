
import { Bell, Search, ChevronDown } from 'lucide-react'

type HeaderProps = {
  title: string
}

export default function Header({ title }: HeaderProps) {
  return (
    <header className="h-[76px] bg-white border-b border-slate-200/80 px-8 flex items-center justify-between sticky top-0 z-20">
      <div>
        <p className="text-xs text-slate-400 mb-1">Личный кабинет / {title}</p>
        <h1 className="text-lg font-semibold text-slate-800">{title}</h1>
      </div>

      <div className="flex items-center gap-5">
        <button className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-400 text-xs">
          <Search size={15} />
          Поиск
          <span className="ml-5 text-[10px] text-slate-400">⌘ K</span>
        </button>

        <button className="relative text-slate-500 hover:text-blue-600">
          <Bell size={19} />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-blue-500 border-2 border-white" />
        </button>

        <div className="hidden sm:flex items-center gap-2 border-l border-slate-200 pl-5">
          <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center text-xs font-bold">
            УП
          </div>
          <span className="text-xs font-medium text-slate-700">Учебный покупатель</span>
          <ChevronDown size={14} className="text-slate-400" />
        </div>
      </div>
    </header>
  )
}
