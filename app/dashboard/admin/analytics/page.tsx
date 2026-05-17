"use client"

import { Header } from "@/components/dashboard/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

const approvalData = [
  { name: "Approved As-Is", value: 65 },
  { name: "Edited & Approved", value: 25 },
  { name: "Rejected", value: 10 },
]

const COLORS = ['#0EA5E9', '#F59E0B', '#EF4444']

const performanceOverTime = [
  { name: 'Jan', accuracy: 82, reports: 120 },
  { name: 'Feb', accuracy: 85, reports: 150 },
  { name: 'Mar', accuracy: 89, reports: 200 },
  { name: 'Apr', accuracy: 91, reports: 280 },
  { name: 'May', accuracy: 94, reports: 350 },
]

const confidenceDistribution = [
  { range: '90-100%', count: 450 },
  { range: '80-89%', count: 220 },
  { range: '70-79%', count: 85 },
  { range: '<70%', count: 25 },
]

export default function AIAnalytics() {
  return (
    <>
      <Header title="AI Performance Analytics" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <div className="flex justify-between items-center mb-6">
          <p className="text-muted-foreground">Monitor the accuracy and reliability of the SahtiFirst engine.</p>
          <Button variant="outline"><Download className="h-4 w-4 mr-2" /> Export CSV Report</Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2 mb-6">
          <Card>
            <CardHeader>
              <CardTitle>Doctor Approval Rate</CardTitle>
              <CardDescription>How often doctors agree with the AI analysis</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px] flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={approvalData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                  >
                    {approvalData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>AI Confidence Distribution</CardTitle>
              <CardDescription>Histogram of confidence scores on recent reports</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={confidenceDistribution} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="range" />
                  <YAxis />
                  <Tooltip cursor={{ fill: 'transparent' }} />
                  <Bar dataKey="count" fill="#0EA5E9" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Model Accuracy Trend</CardTitle>
            <CardDescription>AI accuracy over time based on doctor corrections</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceOverTime} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="accuracy" stroke="#0EA5E9" strokeWidth={2} name="Accuracy (%)" />
                <Line yAxisId="right" type="monotone" dataKey="reports" stroke="#94A3B8" strokeWidth={2} name="Total Reports Analyzed" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </main>
    </>
  )
}
