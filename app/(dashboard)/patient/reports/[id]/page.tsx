"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/dashboard/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertCircle, FileText, Activity, ShieldCheck, Download, ChevronLeft } from "lucide-react"
import Link from "next/link"
import { getMockAnalyses } from "@/lib/datasets"

export default function ReportDetails({ params }: { params: { id: string } }) {
  const [analysis, setAnalysis] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      // Simulate API call using mock data
      const analyses = await getMockAnalyses()
      // Mock lookup
      const found = analyses.find(a => a.report_id === params.id) || analyses[0]
      setAnalysis(found)
      setLoading(false)
    }
    loadData()
  }, [params.id])

  if (loading) return <div className="p-8 text-center">Loading analysis...</div>

  return (
    <>
      <Header title="Report Analysis" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <div className="mb-6 flex justify-between items-center">
          <Link href="/dashboard/patient" className="text-slate-500 hover:text-slate-900 flex items-center text-sm font-medium">
            <ChevronLeft className="h-4 w-4 mr-1" /> Back to Dashboard
          </Link>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" /> Download PDF
          </Button>
        </div>

        {/* Global Warnings */}
        <div className="space-y-4 mb-6">
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900 p-4 rounded-lg flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
            <div className="text-red-800 dark:text-red-200 text-sm font-medium">
              ⚠️ This is not a medical diagnosis. Please consult a licensed healthcare professional.
            </div>
          </div>
          
          {analysis.status === 'pending' && (
            <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-900 p-4 rounded-lg flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
              <div className="text-amber-800 dark:text-amber-200 text-sm font-medium">
                ⏳ Waiting for doctor approval. This analysis is currently awaiting validation by a licensed doctor.
              </div>
            </div>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-2xl mb-2">AI Summary</CardTitle>
                    <CardDescription>Simplified explanation of your report.</CardDescription>
                  </div>
                  <Badge variant={analysis.urgency === 'high' ? 'destructive' : analysis.urgency === 'medium' ? 'warning' : 'success'} className="uppercase">
                    {analysis.urgency} Urgency
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
                  {analysis.summary}
                </p>
                {analysis.urgency_reason && (
                  <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-900 rounded-lg text-sm text-slate-600 dark:text-slate-400">
                    <strong>Reason for urgency:</strong> {analysis.urgency_reason}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Key Findings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white flex items-center mb-2">
                      <AlertCircle className="h-4 w-4 mr-2 text-red-500" /> Possible Concerns
                    </h4>
                    <ul className="list-disc pl-6 space-y-1 text-slate-700 dark:text-slate-300">
                      {analysis.concerns.map((c: string, i: number) => <li key={i}>{c}</li>)}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white flex items-center mb-2">
                      <Activity className="h-4 w-4 mr-2 text-sky-500" /> Recommendations
                    </h4>
                    <ul className="list-disc pl-6 space-y-1 text-slate-700 dark:text-slate-300">
                      {analysis.recommendations.map((r: string, i: number) => <li key={i}>{r}</li>)}
                    </ul>
                  </div>

                  {analysis.lifestyle_suggestions && (
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white flex items-center mb-2">
                        <ShieldCheck className="h-4 w-4 mr-2 text-green-500" /> Lifestyle Suggestions
                      </h4>
                      <ul className="list-disc pl-6 space-y-1 text-slate-700 dark:text-slate-300">
                        {analysis.lifestyle_suggestions.map((l: string, i: number) => <li key={i}>{l}</li>)}
                      </ul>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>AI Confidence</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Confidence Score</span>
                  <span className="text-sm font-bold">{analysis.confidence_score}%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5">
                  <div 
                    className={`h-2.5 rounded-full ${analysis.confidence_score > 85 ? 'bg-green-500' : 'bg-amber-500'}`} 
                    style={{ width: `${analysis.confidence_score}%` }}
                  ></div>
                </div>
                <p className="text-xs text-muted-foreground mt-4">
                  Based on how well the AI model understood the document contents against its medical knowledge base.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Next Steps</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-sky-50 dark:bg-sky-900/20 rounded-lg border border-sky-100 dark:border-sky-900">
                  <p className="text-sm font-medium text-sky-900 dark:text-sky-200">Recommended Specialist</p>
                  <p className="text-lg font-bold text-sky-700 dark:text-sky-300">{analysis.specialist_recommended}</p>
                </div>
                <Link href="/dashboard/patient/specialists" className="block">
                  <Button className="w-full">Find Nearby Specialists</Button>
                </Link>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Original Document</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3 p-3 border rounded-lg">
                  <FileText className="h-8 w-8 text-slate-400" />
                  <div>
                    <p className="text-sm font-medium">Lab_Results_May2026.pdf</p>
                    <p className="text-xs text-muted-foreground">1.2 MB</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </>
  )
}
