"use client"

import { useState } from "react"
import { Header } from "@/components/dashboard/header"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send, Activity, User, AlertCircle } from "lucide-react"

export default function SymptomChecker() {
  const [messages, setMessages] = useState([
    { role: "ai", content: "Hello! I'm your AI health assistant. Can you tell me what symptoms you're experiencing today?" }
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [summary, setSummary] = useState<any>(null)

  const handleSend = () => {
    if (!input.trim()) return

    const newMessages = [...messages, { role: "user", content: input }]
    setMessages(newMessages)
    setInput("")
    setLoading(true)

    // Simulate AI response
    setTimeout(() => {
      let response = ""
      let newSummary = summary

      if (newMessages.length === 2) {
        response = "I understand. How long have you been experiencing this?"
      } else if (newMessages.length === 4) {
        response = "Got it. Are you experiencing any other symptoms like fever, fatigue, or nausea?"
      } else {
        response = "Thank you for the information. I've compiled a preliminary assessment. Remember, this is not a diagnosis. Please consult a doctor."
        newSummary = {
          recommendation: "Schedule a non-urgent appointment with a General Practitioner.",
          urgency: "low",
          possibleCauses: ["Common Cold", "Seasonal Allergies"]
        }
      }

      setMessages([...newMessages, { role: "ai", content: response }])
      if (newSummary) setSummary(newSummary)
      setLoading(false)
    }, 1000)
  }

  return (
    <>
      <Header title="Symptom Checker" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <div className="grid gap-6 md:grid-cols-3 h-[calc(100vh-140px)]">
          <Card className="md:col-span-2 flex flex-col h-full">
            <CardHeader className="border-b">
              <CardTitle className="flex items-center">
                <Activity className="h-5 w-5 mr-2 text-sky-500" />
                Conversational Triage
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-auto p-4 space-y-4">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-slate-200 dark:bg-slate-800' : 'bg-sky-100 dark:bg-sky-900'}`}>
                      {msg.role === 'user' ? <User className="h-4 w-4" /> : <Activity className="h-4 w-4 text-sky-500" />}
                    </div>
                    <div className={`p-3 rounded-lg ${msg.role === 'user' ? 'bg-sky-500 text-white rounded-tr-none' : 'bg-slate-100 dark:bg-slate-800 rounded-tl-none'}`}>
                      {msg.content}
                    </div>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="flex gap-3 max-w-[80%]">
                    <div className="h-8 w-8 rounded-full bg-sky-100 dark:bg-sky-900 flex items-center justify-center shrink-0">
                      <Activity className="h-4 w-4 text-sky-500 animate-pulse" />
                    </div>
                    <div className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800 rounded-tl-none flex gap-1 items-center">
                      <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" />
                      <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "0.2s" }} />
                      <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "0.4s" }} />
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
            <CardFooter className="p-4 border-t">
              <form 
                className="flex w-full gap-2"
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              >
                <Input 
                  placeholder="Type your symptoms here..." 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={loading || summary !== null}
                  className="flex-1"
                />
                <Button type="submit" disabled={loading || !input.trim() || summary !== null} className="bg-sky-500 hover:bg-sky-600">
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </CardFooter>
          </Card>

          <Card className="h-full flex flex-col">
            <CardHeader>
              <CardTitle>Real-Time Assessment</CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              {!summary ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 space-y-4">
                  <Activity className="h-12 w-12 text-slate-200 dark:text-slate-800" />
                  <p>Answer the AI's questions to generate an assessment.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900 rounded-lg">
                    <div className="flex items-center gap-2 text-red-800 dark:text-red-200 font-semibold mb-2">
                      <AlertCircle className="h-4 w-4" /> Not a Diagnosis
                    </div>
                    <p className="text-xs text-red-700 dark:text-red-300">This tool provides general information and triage based on your inputs. It is not medical advice.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-sm text-slate-500 uppercase tracking-wider mb-2">Recommendation</h4>
                    <p className="font-medium">{summary.recommendation}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-sm text-slate-500 uppercase tracking-wider mb-2">Possible Matches</h4>
                    <div className="flex flex-wrap gap-2">
                      {summary.possibleCauses.map((c: string) => (
                        <span key={c} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-md text-sm">{c}</span>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full mt-4">Find a Doctor</Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  )
}
