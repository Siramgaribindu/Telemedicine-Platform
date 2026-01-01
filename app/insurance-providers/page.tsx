import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shield, CheckCircle, Clock, FileText, AlertCircle } from "lucide-react"
import Link from "next/link"

export default async function InsuranceProvidersPage() {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.getUser()

  if (error || !data?.user) {
    redirect("/auth/login")
  }

  const providers = [
    {
      id: 1,
      name: "BlueCross BlueShield",
      logo: "🔵",
      coverage: "Comprehensive",
      status: "verified",
      processingTime: "Instant",
      acceptedPolicies: ["PPO", "HMO", "EPO"],
    },
    {
      id: 2,
      name: "UnitedHealthcare",
      logo: "🏥",
      coverage: "Full Coverage",
      status: "verified",
      processingTime: "Instant",
      acceptedPolicies: ["PPO", "HMO", "Medicare"],
    },
    {
      id: 3,
      name: "Aetna",
      logo: "💼",
      coverage: "Major Medical",
      status: "verified",
      processingTime: "Instant",
      acceptedPolicies: ["PPO", "HMO", "POS"],
    },
    {
      id: 4,
      name: "Cigna",
      logo: "🌐",
      coverage: "International",
      status: "verified",
      processingTime: "2-4 hours",
      acceptedPolicies: ["PPO", "EPO", "International"],
    },
    {
      id: 5,
      name: "Humana",
      logo: "❤️",
      coverage: "Senior Care",
      status: "verified",
      processingTime: "Instant",
      acceptedPolicies: ["Medicare", "Medicare Advantage"],
    },
    {
      id: 6,
      name: "Kaiser Permanente",
      logo: "⚕️",
      coverage: "Integrated Care",
      status: "verified",
      processingTime: "Instant",
      acceptedPolicies: ["HMO"],
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-slate-900">Insurance Providers</h1>
            <Link href="/patient">
              <Button variant="outline">Back to Dashboard</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <Card className="bg-teal-50 border-teal-200">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-teal-600" />
                <CardTitle className="text-teal-900">HIPAA Compliant Insurance Verification</CardTitle>
              </div>
              <CardDescription className="text-teal-700">
                All insurance providers are verified and compliant with healthcare regulations. Your data is secure and
                encrypted.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {providers.map((provider) => (
            <Card key={provider.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-4xl">{provider.logo}</div>
                  {provider.status === "verified" && (
                    <div className="flex items-center gap-1 bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                      <CheckCircle className="h-3 w-3" />
                      Verified
                    </div>
                  )}
                </div>
                <CardTitle className="text-lg">{provider.name}</CardTitle>
                <CardDescription>{provider.coverage}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-slate-500" />
                    <span className="text-slate-600">Processing: {provider.processingTime}</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <FileText className="h-4 w-4 text-slate-500 mt-0.5" />
                    <div>
                      <p className="text-slate-600 mb-1">Accepted Policies:</p>
                      <div className="flex flex-wrap gap-1">
                        {provider.acceptedPolicies.map((policy) => (
                          <span key={policy} className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs">
                            {policy}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <Button className="w-full bg-teal-600 hover:bg-teal-700" asChild>
                  <Link href="/patient/insurance">Add Policy</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-8 bg-amber-50 border-amber-200">
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-amber-600" />
              <CardTitle className="text-amber-900">Don't See Your Provider?</CardTitle>
            </div>
            <CardDescription className="text-amber-700">
              We're constantly adding new insurance providers. Contact our support team to request your provider be
              added to our network.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="border-amber-300 text-amber-900 hover:bg-amber-100 bg-transparent">
              Request Provider
            </Button>
          </CardContent>
        </Card>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Instant Verification</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">
                Most providers offer real-time policy verification so you can start consultations immediately.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Automated Claims</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">
                Our system automatically processes and submits claims to your insurance provider after each visit.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Compliance Assured</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">
                All providers meet HIPAA, GDPR, and international healthcare compliance standards.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
