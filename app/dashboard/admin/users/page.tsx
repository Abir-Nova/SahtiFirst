"use client"

import { useState } from "react"
import { Header } from "@/components/dashboard/header"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, MoreVertical } from "lucide-react"

export default function UserManagement() {
  const [users] = useState([
    { id: "usr_001", name: "Sarah Jenkins", email: "sarah@example.com", role: "patient", status: "active", joinDate: "2026-01-10" },
    { id: "usr_002", name: "Dr. Alan Grant", email: "alan@hospital.org", role: "doctor", status: "active", joinDate: "2026-02-15" },
    { id: "usr_003", name: "System Admin", email: "admin@sahtifirst.ai", role: "admin", status: "active", joinDate: "2025-12-01" },
    { id: "usr_004", name: "Michael Chen", email: "michael@example.com", role: "patient", status: "suspended", joinDate: "2026-03-20" },
  ])

  return (
    <>
      <Header title="User Management" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <div className="flex justify-between items-center mb-6">
          <div className="relative w-72">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
            <Input placeholder="Search users..." className="pl-8 bg-white dark:bg-slate-950" />
          </div>
          <Button>Add User</Button>
        </div>

        <div className="rounded-xl border bg-white dark:bg-slate-950 overflow-hidden shadow-sm">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Join Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell className="capitalize">{user.role}</TableCell>
                  <TableCell>
                    <Badge variant={user.status === "active" ? "success" : "destructive"}>
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{user.joinDate}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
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
