import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { PatientNav } from "@/components/patient-nav"
import { AddInsuranceForm } from "@/components/add-insurance-form"

export default async function AddInsurancePage() {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.getUser()

  if (error || !data?.user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  return (
    <div className="min-h-screen bg-slate-50">
      <PatientNav user={profile} />

      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Add Insurance Policy</h1>
          <p className="text-slate-600">Enter your health insurance information</p>
        </div>

        <AddInsuranceForm userId={data.user.id} />
      </main>
    </div>
  )
}
