"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Upload,
  FileText,
  ActivitySquare,
  MapPin,
  Bell,
  User,
  Users,
  CheckSquare,
  BarChart,
  Settings,
  LogOut,
  ShieldAlert
} from "lucide-react"

export function Sidebar({ role }: { role: "patient" | "doctor" | "admin" }) {
  const pathname = usePathname()

  const links = {
    patient: [
      { name: "Overview", href: "/dashboard/patient", icon: LayoutDashboard },
      { name: "Upload Report", href: "/dashboard/patient/upload", icon: Upload },
      { name: "My Reports", href: "/dashboard/patient/reports", icon: FileText },
      { name: "Symptom Checker", href: "/dashboard/patient/symptoms", icon: ActivitySquare },
      { name: "Nearby Specialists", href: "/dashboard/patient/specialists", icon: MapPin },
      { name: "Notifications", href: "/dashboard/patient/notifications", icon: Bell },
      { name: "Profile", href: "/dashboard/patient/profile", icon: User },
    ],
    doctor: [
      { name: "Overview", href: "/dashboard/doctor", icon: LayoutDashboard },
      { name: "Patient Queue", href: "/dashboard/doctor/queue", icon: Users },
      { name: "Review Analyses", href: "/dashboard/doctor/reviews", icon: CheckSquare },
      { name: "My Patients", href: "/dashboard/doctor/patients", icon: FileText },
      { name: "Analytics", href: "/dashboard/doctor/analytics", icon: BarChart },
      { name: "Notifications", href: "/dashboard/doctor/notifications", icon: Bell },
      { name: "Profile", href: "/dashboard/doctor/profile", icon: User },
    ],
    admin: [
      { name: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
      { name: "User Management", href: "/dashboard/admin/users", icon: Users },
      { name: "Doctor Management", href: "/dashboard/admin/doctors", icon: StethoscopeIcon },
      { name: "All Reports", href: "/dashboard/admin/reports", icon: FileText },
      { name: "AI Performance", href: "/dashboard/admin/analytics", icon: BarChart },
      { name: "System Settings", href: "/dashboard/admin/settings", icon: Settings },
      { name: "Notifications", href: "/dashboard/admin/notifications", icon: Bell },
    ]
  }

  const roleLinks = links[role]

  return (
    <div className="flex h-screen w-64 flex-col border-r bg-slate-50/40 dark:bg-slate-900/40">
      <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <ActivitySquare className="h-6 w-6 text-sky-500" />
          <span className="text-slate-900 dark:text-white">SahtiFirst</span>
        </Link>
      </div>
      <div className="flex-1 overflow-auto py-2">
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4 gap-1">
          {roleLinks.map((link) => {
            const Icon = link.icon
            const isActive = pathname === link.href || (pathname.startsWith(link.href) && link.href !== `/dashboard/${role}`)

            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-slate-500 transition-all hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50",
                  isActive ? "bg-slate-200/50 text-slate-900 dark:bg-slate-800 dark:text-slate-50" : ""
                )}
              >
                <Icon className="h-4 w-4" />
                {link.name}
              </Link>
            )
          })}
        </nav>
      </div>
      <div className="mt-auto p-4">
        <Link
          href="/"
          onClick={() => document.cookie = "demo_role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"}
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-500 transition-all hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50"
        >
          <LogOut className="h-4 w-4" />
          Log out
        </Link>
      </div>
    </div>
  )
}

function StethoscopeIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
      <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" />
      <circle cx="20" cy="10" r="2" />
    </svg>
  )
}
