"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Activity } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'

export default function LoginPage() {
  const [email, setEmail] = useState('admin@sahtifirst.ai')
  const [password, setPassword] = useState('password123')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    setTimeout(() => {
      let role = 'patient'
      if (email.includes('doctor')) role = 'doctor'
      if (email.includes('admin')) role = 'admin'

      document.cookie = `demo_role=${role}; path=/`
      toast.success('Login successful!')
      router.push(`/dashboard/${role}`)
      setLoading(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <Card className="w-full max-w-md shadow-md border-slate-200">
        <CardHeader className="space-y-1 items-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Activity className="h-8 w-8 text-sky-500" />
            <span className="font-bold text-2xl tracking-tight text-slate-900">SahtiFirst</span>
          </div>
          <CardTitle className="text-2xl font-bold text-slate-900">Sign in to your account</CardTitle>
          <CardDescription className="text-slate-500">Enter your email below to log in</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-700">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-slate-300 bg-white text-slate-900 placeholder:text-slate-400"
                required
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-slate-700">Password</Label>
                <Link href="#" className="text-sm font-medium text-sky-600 hover:text-sky-700 hover:underline">Forgot password?</Link>
              </div>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border-slate-300 bg-white text-slate-900"
                required
              />
            </div>
            <Button className="w-full bg-sky-600 hover:bg-sky-700 text-white font-semibold" type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-slate-500 bg-slate-100 rounded-lg p-3 space-y-1">
            <p className="font-semibold text-slate-700">Demo Accounts</p>
            <p>Admin: <span className="font-mono text-slate-800">admin@sahtifirst.ai</span></p>
            <p>Doctor: <span className="font-mono text-slate-800">doctor@sahtifirst.ai</span></p>
            <p>Patient: any other email</p>
          </div>
        </CardContent>
        <CardFooter className="flex justify-center">
          <p className="text-sm text-slate-500">
            Don't have an account?{' '}
            <Link href="/signup" className="text-sky-600 hover:text-sky-700 hover:underline font-medium">Sign up</Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
