"use client"

import { useState } from "react"
import { Header } from "@/components/dashboard/header"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Filter, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function MyReports() {
  const [reports] = useState([
    { id: "report_001", title: "Complete Blood Count", type: "Lab Result", urgency: "medium", status: "pending", date: "2026-05-16" },
    { id: "report_002", title: "Lipid Panel & A1C", type: "Lab Result", urgency: "high", status: "approved", date: "2026-05-15" },
    { id: "report_003", title: "Chest X-Ray", type: "Imaging", urgency: "low", status: "pending", date: "2026-05-17" },
  ])

  return (
    <>
      <Header title="My Reports & Analyses" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <div className="flex justify-between items-center mb-6">
          <div className="relative w-72">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
            <Input placeholder="Search your reports..." className="pl-8 bg-white dark:bg-slate-950" />
          </div>
          <Button variant="outline"><Filter className="h-4 w-4 mr-2" /> Filter</Button>
        </div>

        <div className="rounded-xl border bg-white dark:bg-slate-950 overflow-hidden shadow-sm">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Report Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Upload Date</TableHead>
                <TableHead>AI Urgency</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.title}</TableCell>
                  <TableCell>{item.type}</TableCell>
                  <TableCell>{item.date}</TableCell>
                  <TableCell>
                    <Badge variant={item.urgency === 'high' ? 'destructive' : item.urgency === 'medium' ? 'warning' : 'outline'} className="uppercase">
                      {item.urgency}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={item.status === 'approved' ? 'success' : 'secondary'}>
                      {item.status === 'pending' ? 'Pending Review' : 'Doctor Approved'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Link href={`/dashboard/patient/reports/${item.id}`}>
                      <Button size="sm" variant="outline">
                        View Analysis <ArrowRight className="h-4 w-4 ml-1" />
                      </Button>
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </main>
    </>
  )
}
