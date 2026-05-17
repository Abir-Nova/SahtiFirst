"use client"

import { useState } from "react"
import { Header } from "@/components/dashboard/header"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Filter, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function PatientQueue() {
  const [queue] = useState([
    { id: "report_002", patient: "Michael Chen", type: "Lipid Panel & A1C", urgency: "high", status: "pending", date: "2026-05-15" },
    { id: "report_001", patient: "Sarah Jenkins", type: "Complete Blood Count", urgency: "medium", status: "pending", date: "2026-05-16" },
    { id: "report_003", patient: "Emily Davis", type: "Chest X-Ray", urgency: "low", status: "approved", date: "2026-05-17" },
  ])

  return (
    <>
      <Header title="Patient Queue" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <div className="flex justify-between items-center mb-6">
          <div className="relative w-72">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
            <Input placeholder="Search patients or reports..." className="pl-8 bg-white dark:bg-slate-950" />
          </div>
          <Button variant="outline"><Filter className="h-4 w-4 mr-2" /> Filter</Button>
        </div>

        <div className="rounded-xl border bg-white dark:bg-slate-950 overflow-hidden shadow-sm">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient Name</TableHead>
                <TableHead>Report Type</TableHead>
                <TableHead>Submission Date</TableHead>
                <TableHead>AI Urgency</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {queue.map((item) => (
                <TableRow key={item.id} className={item.urgency === 'high' && item.status === 'pending' ? 'bg-red-50/50 dark:bg-red-900/10' : ''}>
                  <TableCell className="font-medium">{item.patient}</TableCell>
                  <TableCell>{item.type}</TableCell>
                  <TableCell>{item.date}</TableCell>
                  <TableCell>
                    <Badge variant={item.urgency === 'high' ? 'destructive' : item.urgency === 'medium' ? 'warning' : 'outline'} className="uppercase">
                      {item.urgency}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={item.status === 'approved' ? 'success' : 'secondary'}>
                      {item.status === 'pending' ? 'Needs Review' : 'Approved'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {item.status === 'pending' ? (
                      <Link href={`/dashboard/doctor/reviews/${item.id}`}>
                        <Button size="sm" variant={item.urgency === 'high' ? 'destructive' : 'default'}>
                          Review <ArrowRight className="h-4 w-4 ml-1" />
                        </Button>
                      </Link>
                    ) : (
                      <Button size="sm" variant="outline">View Details</Button>
                    )}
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
