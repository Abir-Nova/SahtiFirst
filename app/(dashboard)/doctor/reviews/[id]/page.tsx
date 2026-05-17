"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/dashboard/header"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle, XCircle, FileText, ChevronLeft, Save } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"
import { getMockAnalyses, getMockReports, getMockPatients } from "@/lib/datasets"

export default function ReviewAnalysis({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [editable, setEditable] = useState(false)
  
  // Edited state
  const [summary, setSummary] = useState("")
  const [recommendations, setRecommendations] = useState("")
  const [doctorNotes, setDoctorNotes] = useState("")

  useEffect(() => {
    async function loadData() {
      const analyses = await getMockAnalyses()
      const reports = await getMockReports()
      const patients = await getMockPatients()
      
      const analysisId = params.id.replace('report', 'analysis') // Simple mock mapping
      const analysis = analyses.find(a => a.report_id === params.id) || analyses[0]
      const report = reports.find(r => r.id === analysis.report_id) || reports[0]
      const patient = patients.find(p => p.id === analysis.patient_id) || patients[0]
      
      setData({ analysis, report, patient })
      setSummary(analysis.summary)
      setRecommendations(analysis.recommendations.join('\n'))
      setLoading(false)
    }
    loadData()
  }, [params.id])

  const handleApprove = () => {
    toast.success("Analysis Approved and sent to patient.")
    router.push('/dashboard/doctor')
  }

  const handleReject = () => {
    toast.error("Analysis Rejected. Patient will be notified.")
    router.push('/dashboard/doctor')
  }

  if (loading) return <div className="p-8 text-center">Loading case...</div>

  const { analysis, report, patient } = data

  return (
    <>
      <Header title="Review Patient Analysis" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <div className="mb-6">
          <Link href="/dashboard/doctor" className="text-slate-500 hover:text-slate-900 flex items-center text-sm font-medium w-fit">
            <ChevronLeft className="h-4 w-4 mr-1" /> Back to Queue
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Patient Profile & Original Report */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Patient Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Name</p>
                  <p className="font-semibold">{patient.name}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">DOB</p>
                    <p>{patient.dob}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Gender</p>
                    <p>{patient.gender}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Blood Type</p>
                    <p>{patient.blood_type}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Known Conditions</p>
                  <div className="flex gap-2 flex-wrap mt-1">
                    {patient.conditions.map((c: string) => (
                      <Badge key={c} variant="secondary">{c}</Badge>
                    ))}
                    {patient.conditions.length === 0 && <span className="text-sm">None</span>}
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Allergies</p>
                  <p className="text-sm text-red-500 font-medium">{patient.allergies.join(", ") || "None"}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Original Report Data</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-slate-100 dark:bg-slate-900 p-4 rounded-md font-mono text-sm overflow-auto max-h-[300px]">
                  {report.raw_text}
                </div>
                <Button className="w-full mt-4" variant="outline">View Full Document PDF</Button>
              </CardContent>
            </Card>
          </div>

          {/* AI Analysis & Doctor Review */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-start justify-between border-b pb-4">
                <div>
                  <CardTitle className="text-xl">AI Engine Output</CardTitle>
                  <CardDescription>Confidence Score: <span className="font-bold text-sky-500">{analysis.confidence_score}%</span></CardDescription>
                </div>
                <div className="flex gap-2">
                  <Badge variant={analysis.urgency === 'high' ? 'destructive' : 'warning'} className="uppercase">
                    {analysis.urgency} Urgency
                  </Badge>
                  <Button variant="outline" size="sm" onClick={() => setEditable(!editable)}>
                    {editable ? "Cancel Edit" : "Edit AI Output"}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div className="space-y-2">
                  <Label>Patient Summary (What the patient sees)</Label>
                  {editable ? (
                    <Textarea value={summary} onChange={(e: any) => setSummary(e.target.value)} />
                  ) : (
                    <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-md border text-sm">{summary}</div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label>Concerns</Label>
                  <ul className="list-disc pl-6 space-y-1 text-sm text-slate-700 dark:text-slate-300">
                    {analysis.concerns.map((c: string, i: number) => <li key={i}>{c}</li>)}
                  </ul>
                </div>

                <div className="space-y-2">
                  <Label>Recommendations (What the patient sees)</Label>
                  {editable ? (
                    <Textarea value={recommendations} onChange={(e: any) => setRecommendations(e.target.value)} rows={4} />
                  ) : (
                    <ul className="list-disc pl-6 space-y-1 text-sm text-slate-700 dark:text-slate-300">
                      {recommendations.split('\n').map((r: string, i: number) => <li key={i}>{r}</li>)}
                    </ul>
                  )}
                </div>

                <div className="space-y-2">
                  <Label>Urgency Reason (Internal)</Label>
                  <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-md border text-sm text-muted-foreground">{analysis.urgency_reason}</div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-sky-200 dark:border-sky-900/50">
              <CardHeader className="bg-sky-50 dark:bg-sky-900/10">
                <CardTitle>Doctor Action Panel</CardTitle>
                <CardDescription>Finalize your review for this analysis.</CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="notes">Medical Notes (Internal / Patient record)</Label>
                  <Textarea 
                    id="notes" 
                    placeholder="Add your clinical notes here..." 
                    value={doctorNotes}
                    onChange={(e: any) => setDoctorNotes(e.target.value)}
                  />
                </div>
              </CardContent>
              <CardFooter className="flex justify-end gap-3 bg-slate-50 dark:bg-slate-900/30 p-6 border-t mt-4">
                <Button variant="outline" className="text-red-600 hover:bg-red-50 hover:text-red-700 dark:border-red-900 dark:hover:bg-red-900/20" onClick={handleReject}>
                  <XCircle className="w-4 h-4 mr-2" /> Reject
                </Button>
                <Button className="bg-green-600 hover:bg-green-700 text-white" onClick={handleApprove}>
                  <CheckCircle className="w-4 h-4 mr-2" /> 
                  {editable ? "Save Edits & Approve" : "Approve Analysis"}
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </main>
    </>
  )
}
