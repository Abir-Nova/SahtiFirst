"use client"

import { Bell, Search, UserCircle } from "lucide-react"
import { Input } from "@/components/ui/input"

export function Header({ title }: { title: string }) {
  return (
    <header className="flex h-14 items-center gap-4 border-b bg-slate-50/40 px-6 dark:bg-slate-900/40 lg:h-[60px]">
      <div className="w-full flex-1">
        <h1 className="text-lg font-semibold md:text-xl">{title}</h1>
      </div>
      <div className="flex items-center gap-4">
        <form className="hidden sm:block">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500 dark:text-slate-400" />
            <Input
              type="search"
              placeholder="Search..."
              className="w-full bg-white shadow-none appearance-none pl-8 md:w-2/3 lg:w-1/3 dark:bg-slate-950"
            />
          </div>
        </form>
        <button className="rounded-full bg-white dark:bg-slate-950 p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50 relative">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500" />
        </button>
        <button className="rounded-full border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 p-0.5">
          <UserCircle className="h-7 w-7 text-slate-500 dark:text-slate-400" />
        </button>
      </div>
    </header>
  )
}
