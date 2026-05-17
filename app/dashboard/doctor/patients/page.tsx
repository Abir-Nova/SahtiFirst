"use client"

import { Header } from "@/components/dashboard/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users } from "lucide-react"

const patients = [
  { id: "pat_001", name: "Sarah Johnson", age: 35, lastReport: "May 16, 2026", status: "Pending Review" },
  { id: "pat_002", name: "Michael Chen", age: 52, lastReport: "May 15, 2026", status: "Approved" },
  { id: "pat_003", name: "Amina Traoré", age: 28, lastReport: "May 14, 2026", status: "Approved" },
  { id: "pat_004", name: "Carlos Rivera", age: 61, lastReport: "May 13, 2026", status: "Approved" },
]

export default function DoctorPatients() {
  return (
    <>
      <Header title="My Patients" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Users className="h-5 w-5 text-sky-500" /> Assigned Patients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {patients.map((p) => (
                <div key={p.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
                  <div>
                    <p className="font-semibold">{p.name}</p>
                    <p className="text-sm text-muted-foreground">Age {p.age} · Last report: {p.lastReport}</p>
                  </div>
                  <Badge variant={p.status === "Pending Review" ? "warning" : "success"}>{p.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </>
  )
}
