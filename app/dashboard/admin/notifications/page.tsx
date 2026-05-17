"use client"

import { Header } from "@/components/dashboard/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bell, AlertCircle, CheckCircle, Users } from "lucide-react"

const notifications = [
  { icon: AlertCircle, color: "text-red-500", bg: "bg-red-100 dark:bg-red-900/30", title: "High urgency report flagged", desc: "Patient Michael Chen — Lipid Panel requires urgent doctor review.", time: "1 hour ago" },
  { icon: Users, color: "text-sky-500", bg: "bg-sky-100 dark:bg-sky-900/30", title: "New doctor registration", desc: "Dr. Fatima Zahra is pending license verification.", time: "4 hours ago" },
  { icon: CheckCircle, color: "text-green-500", bg: "bg-green-100 dark:bg-green-900/30", title: "AI system healthy", desc: "All 3 service checks passed. OpenAI API responding normally.", time: "6 hours ago" },
]

export default function AdminNotifications() {
  return (
    <>
      <Header title="Notifications" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Bell className="h-5 w-5 text-sky-500" /> System Notifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {notifications.map((n, i) => (
                <div key={i} className="flex items-start gap-4 p-4 border rounded-lg">
                  <div className={`${n.bg} p-2 rounded-full`}>
                    <n.icon className={`h-5 w-5 ${n.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{n.title}</p>
                    <p className="text-sm text-muted-foreground">{n.desc}</p>
                    <p className="text-xs text-muted-foreground mt-1">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </>
  )
}
