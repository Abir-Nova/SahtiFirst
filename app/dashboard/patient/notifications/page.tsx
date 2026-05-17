"use client"

import { Header } from "@/components/dashboard/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bell, CheckCircle, AlertCircle, Clock } from "lucide-react"

const notifications = [
  { icon: CheckCircle, color: "text-green-500", bg: "bg-green-100 dark:bg-green-900/30", title: "Doctor approved your analysis", desc: "Lipid Panel & A1C — Dr. Ahmed reviewed and approved.", time: "2 hours ago" },
  { icon: AlertCircle, color: "text-red-500", bg: "bg-red-100 dark:bg-red-900/30", title: "High urgency alert", desc: "Your recent Lipid Panel shows elevated LDL. Please consult a specialist.", time: "1 day ago" },
  { icon: Clock, color: "text-amber-500", bg: "bg-amber-100 dark:bg-amber-900/30", title: "Analysis pending review", desc: "CBC report uploaded — waiting for doctor validation.", time: "2 days ago" },
]

export default function PatientNotifications() {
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
