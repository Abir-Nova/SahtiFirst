"use client"

import { Header } from "@/components/dashboard/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText } from "lucide-react"

const reports = [
  { id: "report_001", patient: "Sarah Johnson", type: "CBC", date: "May 16, 2026", urgency: "medium", status: "pending" },
  { id: "report_002", patient: "Michael Chen", type: "Lipid Panel & A1C", date: "May 15, 2026", urgency: "high", status: "approved" },
  { id: "report_003", patient: "Amina Traoré", type: "Thyroid Panel", date: "May 14, 2026", urgency: "low", status: "approved" },
  { id: "report_004", patient: "Carlos Rivera", type: "Metabolic Panel", date: "May 13, 2026", urgency: "medium", status: "approved" },
]

export default function AdminReports() {
  return (
    <>
      <Header title="All Reports" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5 text-sky-500" /> All Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {reports.map((r) => (
                <div key={r.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
                  <div>
                    <p className="font-semibold">{r.patient}</p>
                    <p className="text-sm text-muted-foreground">{r.type} · {r.date}</p>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant={r.urgency === "high" ? "destructive" : r.urgency === "medium" ? "warning" : "secondary"}>
                      {r.urgency} urgency
                    </Badge>
                    <Badge variant={r.status === "pending" ? "warning" : "success"}>{r.status}</Badge>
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
