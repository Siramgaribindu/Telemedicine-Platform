import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Activity } from "lucide-react"
import Link from "next/link"

export default function CheckEmailPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6 bg-gradient-to-b from-slate-50 to-white">
      <div className="w-full max-w-md">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Activity className="h-8 w-8 text-teal-600" />
            <span className="text-2xl font-semibold text-slate-900">MediConnect</span>
          </div>

          <Card>
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <div className="rounded-full bg-teal-100 p-4">
                  <Mail className="h-8 w-8 text-teal-600" />
                </div>
              </div>
              <CardTitle className="text-2xl">Check Your Email</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-slate-600 leading-relaxed">
                We&apos;ve sent you a confirmation email. Please check your inbox and click the verification link to
                activate your account.
              </p>
              <p className="text-sm text-slate-500">If you don&apos;t see the email, check your spam folder.</p>
              <Link href="/auth/login">
                <Button className="w-full bg-teal-600 hover:bg-teal-700">Return to Login</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
