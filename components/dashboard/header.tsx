"use client"

import { Bell, Search, UserCircle } from "lucide-react"
import { Input } from "@/components/ui/input"

export function Header({ title }: { title: string }) {
  return (
    <header className="flex h-14 items-center gap-4 border-b bg-white px-6 lg:h-[60px]">
      <div className="w-full flex-1">
        <h1 className="text-lg font-semibold text-slate-900 md:text-xl">{title}</h1>
      </div>
      <div className="flex items-center gap-4">
        <form className="hidden sm:block">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
            <Input
              type="search"
              placeholder="Search..."
              className="w-full bg-slate-50 border-slate-200 shadow-none appearance-none pl-8 md:w-2/3 lg:w-1/3"
            />
          </div>
        </form>
        <button className="rounded-full bg-slate-100 p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-200 relative transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500" />
        </button>
        <button className="rounded-full border border-slate-200 bg-slate-100 hover:bg-slate-200 p-0.5 transition-colors">
          <UserCircle className="h-7 w-7 text-slate-600" />
        </button>
      </div>
    </header>
  )
}
