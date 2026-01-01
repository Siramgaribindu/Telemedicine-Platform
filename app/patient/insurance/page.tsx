import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { PatientNav } from "@/components/patient-nav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shield, Plus, Calendar, CheckCircle, XCircle } from "lucide-react"
import Link from "next/link"

export default async function PatientInsurancePage() {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.getUser()

  if (error || !data?.user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  const { data: insurancePolicies } = await supabase
    .from("insurance_policies")
    .select("*")
    .eq("patient_id", data.user.id)
    .order("created_at", { ascending: false })

  return (
    <div className="min-h-screen bg-slate-50">
      <PatientNav user={profile} />

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Insurance</h1>
            <p className="text-slate-600">Manage your health insurance policies</p>
          </div>
          <Link href="/patient/insurance/add">
            <Button className="bg-teal-600 hover:bg-teal-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Policy
            </Button>
          </Link>
        </div>

        {insurancePolicies && insurancePolicies.length > 0 ? (
          <div className="grid gap-6">
            {insurancePolicies.map((policy: any) => (
              <Card key={policy.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-teal-100 p-3 rounded-lg">
                        <Shield className="h-6 w-6 text-teal-600" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{policy.provider_name}</CardTitle>
                        <p className="text-slate-600 mt-1">Policy #{policy.policy_number}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {policy.is_active ? (
                        <span className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                          <CheckCircle className="h-4 w-4" />
                          Active
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
                          <XCircle className="h-4 w-4" />
                          Inactive
                        </span>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-slate-600 mb-1">Coverage Amount</p>
                        <p className="text-lg font-semibold text-slate-900">
                          ${policy.coverage_amount?.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600 mb-1">Deductible</p>
                        <p className="text-lg font-semibold text-slate-900">${policy.deductible?.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600 mb-1">Copay</p>
                        <p className="text-lg font-semibold text-slate-900">${policy.copay}</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-slate-600 mb-1">Start Date</p>
                        <p className="flex items-center gap-2 text-slate-900">
                          <Calendar className="h-4 w-4" />
                          {new Date(policy.start_date).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600 mb-1">End Date</p>
                        <p className="flex items-center gap-2 text-slate-900">
                          <Calendar className="h-4 w-4" />
                          {new Date(policy.end_date).toLocaleDateString()}
                        </p>
                      </div>
                      {policy.group_number && (
                        <div>
                          <p className="text-sm text-slate-600 mb-1">Group Number</p>
                          <p className="text-slate-900">{policy.group_number}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {policy.notes && (
                    <div className="mt-6 pt-6 border-t">
                      <p className="text-sm text-slate-600 mb-2">Notes</p>
                      <p className="text-slate-900">{policy.notes}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <Shield className="h-16 w-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No insurance policies</h3>
              <p className="text-slate-600 mb-6">Add your health insurance information to streamline claims</p>
              <Link href="/patient/insurance/add">
                <Button className="bg-teal-600 hover:bg-teal-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Policy
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
