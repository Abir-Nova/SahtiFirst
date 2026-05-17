import Link from 'next/link'
import { ArrowRight, Activity, ShieldCheck, HeartPulse, Stethoscope, MapPin, Lock } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950">
      <header className="px-6 h-16 flex items-center border-b bg-white/50 dark:bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center justify-center gap-2">
          <Activity className="h-6 w-6 text-sky-500" />
          <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">SahtiFirst</span>
        </div>
        <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
          <Link className="text-sm font-medium hover:text-sky-500 transition-colors" href="#features">Features</Link>
          <Link className="text-sm font-medium hover:text-sky-500 transition-colors" href="#how-it-works">How it Works</Link>
          <div className="flex items-center gap-2 ml-4">
            <Link className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white" href="/login">Log in</Link>
            <Link className="text-sm font-medium bg-sky-500 text-white px-4 py-2 rounded-full hover:bg-sky-600 transition-colors" href="/signup">Get Started</Link>
          </div>
        </nav>
      </header>

      <main className="flex-1">
        <section className="w-full py-24 md:py-32 lg:py-40 xl:py-48 overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-sky-100 via-white to-sky-50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 -z-10" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sky-200/40 via-transparent to-transparent dark:from-sky-900/20 -z-10" />

          <div className="container px-4 md:px-6 max-w-6xl mx-auto">
            <div className="flex flex-col items-center space-y-8 text-center">
              <div className="space-y-4 max-w-3xl">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400">
                  Upload your medical reports and receive <span className="text-sky-500">AI-powered</span> health insights with doctor validation.
                </h1>
                <p className="mx-auto max-w-[700px] text-slate-500 md:text-xl dark:text-slate-400">
                  Instant triage, comprehensive analysis, and seamless connection to verified healthcare professionals. Your health, simplified.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  className="inline-flex h-12 items-center justify-center rounded-full bg-sky-500 px-8 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-sky-600 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sky-700 disabled:pointer-events-none disabled:opacity-50"
                  href="/signup"
                >
                  Start your Free Analysis <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  className="inline-flex h-12 items-center justify-center rounded-full border border-slate-200 bg-white px-8 py-2 text-sm font-medium shadow-sm transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-800 dark:hover:text-slate-50"
                  href="/login"
                >
                  Doctor Portal
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-20 md:py-32 bg-white dark:bg-slate-950">
          <div className="container px-4 md:px-6 max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">Intelligent Healthcare Platform</h2>
              <p className="mt-4 text-slate-500 md:text-lg">Everything you need to understand your health data.</p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { icon: HeartPulse, title: "AI Analysis", desc: "Instantly parse lab results and medical notes into plain English." },
                { icon: Stethoscope, title: "Doctor Review", desc: "Every AI insight is reviewed and validated by a licensed professional." },
                { icon: ShieldCheck, title: "Secure Records", desc: "Your data is encrypted and securely stored with HIPAA-compliant standards." },
                { icon: Activity, title: "Instant Triage", desc: "Understand the urgency of your symptoms immediately." },
                { icon: MapPin, title: "Nearby Specialists", desc: "Find top-rated, verified specialists in your area." },
                { icon: Lock, title: "Privacy First", desc: "You control who sees your data. Share only what you want." }
              ].map((feature, i) => (
                <div key={i} className="flex flex-col items-center text-center p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-12 w-12 rounded-full bg-sky-100 dark:bg-sky-900/30 flex items-center justify-center mb-4 text-sky-500">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="w-full py-6 border-t px-4 md:px-6 flex flex-col sm:flex-row items-center justify-between bg-white dark:bg-slate-950">
        <p className="text-xs text-slate-500 dark:text-slate-400">© 2026 SahtiFirst. All rights reserved. This is a hackathon project.</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">⚠️ Not a medical diagnosis. Consult a professional.</p>
      </footer>
    </div>
  )
}
