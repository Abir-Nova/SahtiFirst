"use client"

import { Header } from "@/components/dashboard/header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Settings } from "lucide-react"

export default function AdminSettings() {
  return (
    <>
      <Header title="System Settings" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <div className="max-w-2xl mx-auto space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Settings className="h-5 w-5 text-sky-500" /> Platform Configuration</CardTitle>
              <CardDescription>Manage system-wide settings.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Platform Name</Label>
                <Input defaultValue="SahtiFirst" />
              </div>
              <div className="space-y-2">
                <Label>Support Email</Label>
                <Input type="email" defaultValue="support@sahtifirst.ai" />
              </div>
              <div className="space-y-2">
                <Label>Max File Upload Size (MB)</Label>
                <Input type="number" defaultValue="10" />
              </div>
              <div className="space-y-2">
                <Label>AI Model</Label>
                <Input defaultValue="gpt-4o" />
              </div>
              <Button className="bg-sky-500 hover:bg-sky-600">Save Settings</Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  )
}
