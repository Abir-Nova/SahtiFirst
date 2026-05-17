"use client"

import { Header } from "@/components/dashboard/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bell, AlertCircle, CheckCircle, Users } from "lucide-react"

const notifications = [
  { icon: AlertCircle, color: "text-red-500", bg: "bg-red-100 dark:bg-red-900/30", title: "High urgency case assigned", desc: "Patient Michael Chen — Lipid Panel & A1C requires immediate review.", time: "30 minutes ago" },
  { icon: Users, color: "text-sky-500", bg: "bg-sky-100 dark:bg-sky-900/30", title: "New patient assigned", desc: "Carlos Rivera has been added to your patient list.", time: "3 hours ago" },
  { icon: CheckCircle, color: "text-green-500", bg: "bg-green-100 dark:bg-green-900/30", title: "Review submitted", desc: "Your approval for pat_004 CBC was recorded successfully.", time: "1 day ago" },
]

export default function DoctorNotifications() {
  return (
    <>
      <Header title="Notifications" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Bell className="h-5 w-5 text-sky-500" /> Recent Notifications</CardTitle>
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
