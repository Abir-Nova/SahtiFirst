"use client"

import { Header } from "@/components/dashboard/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Upload, AlertCircle, Clock } from "lucide-react"
import Link from "next/link"

export default function PatientOverview() {
  return (
    <>
      <Header title="Patient Dashboard" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Welcome back, Sarah</h2>
            <p className="text-muted-foreground">Here is an overview of your medical data and recent analyses.</p>
          </div>
          <Link href="/dashboard/patient/upload">
            <Button className="bg-sky-500 hover:bg-sky-600">
              <Upload className="h-4 w-4 mr-2" />
              Upload New Report
            </Button>
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Reports Uploaded</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Doctor Reviews</CardTitle>
              <Clock className="h-4 w-4 text-amber-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1</div>
            </CardContent>
          </Card>
          <Card className="border-red-200 dark:border-red-900/50 bg-red-50/50 dark:bg-red-900/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-red-600 dark:text-red-400">Urgency Alerts</CardTitle>
              <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600 dark:text-red-400">1 High</div>
              <p className="text-xs text-red-500 mt-1">Check recent Lipid Panel analysis</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your latest uploaded reports and AI analyses.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 border rounded-lg bg-slate-50 dark:bg-slate-900">
                  <div className="flex items-start gap-4">
                    <div className="bg-sky-100 dark:bg-sky-900/30 p-2 rounded-full mt-1">
                      <FileText className="h-5 w-5 text-sky-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Complete Blood Count (CBC)</h4>
                      <p className="text-sm text-muted-foreground">Uploaded May 16, 2026</p>
                      <div className="flex gap-2 mt-2">
                        <Badge variant="warning">AI Analysis Pending Doctor Review</Badge>
                        <Badge variant="outline">Medium Urgency</Badge>
                      </div>
                    </div>
                  </div>
                  <Link href="/dashboard/patient/reports/report_001">
                    <Button variant="outline" size="sm">View Analysis</Button>
                  </Link>
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 border border-red-200 dark:border-red-900/50 rounded-lg bg-red-50/30 dark:bg-red-900/10">
                  <div className="flex items-start gap-4">
                    <div className="bg-red-100 dark:bg-red-900/30 p-2 rounded-full mt-1">
                      <AlertCircle className="h-5 w-5 text-red-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-red-800 dark:text-red-200">Lipid Panel & A1C</h4>
                      <p className="text-sm text-red-600/80 dark:text-red-400/80">Uploaded May 15, 2026</p>
                      <div className="flex gap-2 mt-2">
                        <Badge variant="success">Doctor Approved</Badge>
                        <Badge variant="destructive">High Urgency</Badge>
                      </div>
                    </div>
                  </div>
                  <Link href="/dashboard/patient/reports/report_002">
                    <Button variant="destructive" size="sm">View Details</Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  )
}
