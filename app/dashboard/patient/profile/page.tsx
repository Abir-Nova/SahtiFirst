"use client"

import { Header } from "@/components/dashboard/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { User } from "lucide-react"

export default function PatientProfile() {
  return (
    <>
      <Header title="My Profile" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="flex items-center gap-4">
            <div className="h-20 w-20 rounded-full bg-sky-100 dark:bg-sky-900/30 flex items-center justify-center">
              <User className="h-10 w-10 text-sky-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Sarah Johnson</h2>
              <p className="text-muted-foreground">patient@sahtifirst.ai</p>
            </div>
          </div>
          <Card>
            <CardHeader><CardTitle>Personal Information</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>First Name</Label>
                  <Input defaultValue="Sarah" />
                </div>
                <div className="space-y-2">
                  <Label>Last Name</Label>
                  <Input defaultValue="Johnson" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input type="email" defaultValue="patient@sahtifirst.ai" />
              </div>
              <div className="space-y-2">
                <Label>Date of Birth</Label>
                <Input type="date" defaultValue="1990-05-12" />
              </div>
              <Button className="bg-sky-500 hover:bg-sky-600">Save Changes</Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  )
}
