"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/dashboard/header"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { UploadCloud, File, AlertCircle, Loader2 } from "lucide-react"
import { toast } from "sonner"

export default function UploadReport() {
  const [file, setFile] = useState<File | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const router = useRouter()

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0])
    }
  }

  const handleUpload = async () => {
    if (!file) return
    
    setIsUploading(true)
    
    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('patientId', 'pat_001') // Mock patient ID
      
      const res = await fetch('/api/ai/analyze', {
        method: 'POST',
        body: formData
      })
      
      const data = await res.json()
      
      if (res.ok) {
        toast.success("File uploaded and analyzed successfully!")
        // Store in mock state or local storage if needed, then redirect
        router.push('/dashboard/patient/reports/report_001') // Mock redirect to first report
      } else {
        toast.error(data.error || "Upload failed")
      }
    } catch (err) {
      toast.error("An error occurred during upload.")
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <>
      <Header title="Upload Medical Report" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8 flex items-center justify-center">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle>Upload Document</CardTitle>
            <CardDescription>
              Upload your lab results, imaging reports, or doctor's notes for instant AI analysis.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div
              className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors ${
                isDragging ? "border-sky-500 bg-sky-50 dark:bg-sky-900/10" : "border-slate-300 dark:border-slate-800"
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <UploadCloud className="mx-auto h-12 w-12 text-slate-400 mb-4" />
              <h3 className="text-lg font-medium">Drag & drop your file here</h3>
              <p className="text-sm text-slate-500 mt-2 mb-6">Supports PDF, JPG, PNG up to 10MB</p>
              <div className="relative">
                <input
                  type="file"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  onChange={(e) => e.target.files && setFile(e.target.files[0])}
                  accept=".pdf,.jpg,.jpeg,.png"
                />
                <Button variant="outline">Browse Files</Button>
              </div>
            </div>

            {file && (
              <div className="flex items-center gap-4 p-4 border rounded-lg bg-slate-50 dark:bg-slate-900">
                <File className="h-8 w-8 text-sky-500" />
                <div className="flex-1 overflow-hidden">
                  <p className="text-sm font-medium truncate">{file.name}</p>
                  <p className="text-xs text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setFile(null)}>Remove</Button>
              </div>
            )}

            <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/50 rounded-lg p-4 flex gap-3">
              <AlertCircle className="h-5 w-5 text-amber-500 shrink-0" />
              <div className="text-sm text-amber-800 dark:text-amber-200">
                <p className="font-semibold mb-1">Privacy Notice</p>
                <p>Your documents are securely encrypted. Only you and verified doctors can access them. AI analysis is performed in a HIPAA-compliant environment.</p>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end gap-4">
            <Button variant="outline" onClick={() => router.push('/dashboard/patient')}>Cancel</Button>
            <Button className="bg-sky-500 hover:bg-sky-600 w-32" disabled={!file || isUploading} onClick={handleUpload}>
              {isUploading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Analyze Report"}
            </Button>
          </CardFooter>
        </Card>
      </main>
    </>
  )
}
