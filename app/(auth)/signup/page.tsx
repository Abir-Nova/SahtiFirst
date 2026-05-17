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

export default function SignupPage() {
  const [role, setRole] = useState<'patient' | 'doctor'>('patient')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulate signup for hackathon demo
    setTimeout(() => {
      document.cookie = `demo_role=${role}; path=/`
      toast.success('Account created successfully!')
      router.push(`/dashboard/${role}`)
      setLoading(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 items-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Activity className="h-8 w-8 text-sky-500" />
            <span className="font-bold text-2xl tracking-tight text-slate-900 dark:text-white">SahtiFirst</span>
          </div>
          <CardTitle className="text-2xl font-bold">Create an account</CardTitle>
          <CardDescription>Enter your details below to create your account</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSignup} className="space-y-4">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <Button
                type="button"
                variant={role === 'patient' ? 'default' : 'outline'}
                className={role === 'patient' ? 'bg-sky-500 hover:bg-sky-600' : ''}
                onClick={() => setRole('patient')}
              >
                Patient
              </Button>
              <Button
                type="button"
                variant={role === 'doctor' ? 'default' : 'outline'}
                className={role === 'doctor' ? 'bg-sky-500 hover:bg-sky-600' : ''}
                onClick={() => setRole('doctor')}
              >
                Doctor
              </Button>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="John Doe" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="m@example.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" required />
            </div>
            {role === 'doctor' && (
              <div className="space-y-2">
                <Label htmlFor="license">Medical License Number</Label>
                <Input id="license" placeholder="MED-XXXXX" required />
              </div>
            )}
            <Button className="w-full bg-sky-500 hover:bg-sky-600" type="submit" disabled={loading}>
              {loading ? 'Creating account...' : 'Create Account'}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex justify-center">
          <p className="text-sm text-slate-500">
            Already have an account?{' '}
            <Link href="/login" className="text-sky-500 hover:underline font-medium">Log in</Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
