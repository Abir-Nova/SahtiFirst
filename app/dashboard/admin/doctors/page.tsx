"use client"

import { useState } from "react"
import { Header } from "@/components/dashboard/header"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { CheckCircle, XCircle, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function DoctorManagement() {
  const [doctors, setDoctors] = useState([
    { id: "doc_001", name: "Dr. Alan Grant", specialty: "Cardiologist", license_no: "MED-12345", hospital: "City General", rating: 4.8, verified: true },
    { id: "doc_002", name: "Dr. Ellie Sattler", specialty: "Endocrinologist", license_no: "MED-67890", hospital: "Westside Clinic", rating: 4.9, verified: true },
    { id: "doc_003", name: "Dr. Ian Malcolm", specialty: "General Practitioner", license_no: "MED-11223", hospital: "Downtown Med", rating: 0, verified: false },
    { id: "doc_004", name: "Dr. Henry Wu", specialty: "Genetics", license_no: "MED-99887", hospital: "InGen Health", rating: 0, verified: false },
  ])

  const [activeTab, setActiveTab] = useState<"all" | "pending">("pending")

  const verifyDoctor = (id: string) => {
    setDoctors(doctors.map(d => d.id === id ? { ...d, verified: true } : d))
    toast.success("Doctor verified successfully.")
  }

  const rejectDoctor = (id: string) => {
    setDoctors(doctors.filter(d => d.id !== id))
    toast.error("Doctor application rejected.")
  }

  const filteredDoctors = doctors.filter(d => activeTab === "all" || !d.verified)

  return (
    <>
      <Header title="Doctor Verification & Management" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <div className="flex justify-between items-center mb-6">
          <div className="flex space-x-2">
            <Button variant={activeTab === "pending" ? "default" : "outline"} onClick={() => setActiveTab("pending")}>
              Pending Verification ({doctors.filter(d => !d.verified).length})
            </Button>
            <Button variant={activeTab === "all" ? "default" : "outline"} onClick={() => setActiveTab("all")}>
              All Doctors
            </Button>
          </div>
          <div className="relative w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
            <Input placeholder="Search doctors..." className="pl-8 bg-white dark:bg-slate-950" />
          </div>
        </div>

        <div className="rounded-xl border bg-white dark:bg-slate-950 overflow-hidden shadow-sm">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Doctor Name</TableHead>
                <TableHead>Specialty</TableHead>
                <TableHead>License No.</TableHead>
                <TableHead>Hospital</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDoctors.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                    No doctors found in this category.
                  </TableCell>
                </TableRow>
              ) : (
                filteredDoctors.map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell className="font-medium">{doc.name}</TableCell>
                    <TableCell>{doc.specialty}</TableCell>
                    <TableCell className="font-mono text-xs">{doc.license_no}</TableCell>
                    <TableCell>{doc.hospital}</TableCell>
                    <TableCell>
                      {doc.verified ? (
                        <Badge variant="success">Verified</Badge>
                      ) : (
                        <Badge variant="warning">Pending</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      {!doc.verified ? (
                        <div className="flex justify-end gap-2">
                          <Button size="sm" variant="outline" className="text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20" onClick={() => verifyDoctor(doc.id)}>
                            <CheckCircle className="h-4 w-4 mr-1" /> Approve
                          </Button>
                          <Button size="sm" variant="outline" className="text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20" onClick={() => rejectDoctor(doc.id)}>
                            <XCircle className="h-4 w-4 mr-1" /> Reject
                          </Button>
                        </div>
                      ) : (
                        <Button size="sm" variant="outline">View Profile</Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </main>
    </>
  )
}
