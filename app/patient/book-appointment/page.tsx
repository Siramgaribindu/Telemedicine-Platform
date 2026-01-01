import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { PatientNav } from "@/components/patient-nav"
import { BookAppointmentForm } from "@/components/book-appointment-form"

export default async function BookAppointmentPage() {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.getUser()

  if (error || !data?.user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()


  const { data: doctors } = await supabase
    .from("profiles")
    .select(`
      *,
      doctor_profiles (*)
    `)
    .eq("role", "doctor")

  return (
    <div className="min-h-screen bg-slate-50">
      <PatientNav user={profile} />

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Book Appointment</h1>
          <p className="text-slate-600">Select a doctor and schedule your consultation</p>
        </div>

        <BookAppointmentForm doctors={doctors || []} userId={data.user.id} />
      </main>
    </div>
  )
}
