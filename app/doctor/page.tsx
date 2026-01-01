import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { DoctorNav } from "@/components/doctor-nav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Users, Clock, CheckCircle } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default async function DoctorDashboard() {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.getUser()

  if (error || !data?.user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*, doctor_profiles (*)")
    .eq("id", data.user.id)
    .single()

  if (profile?.role !== "doctor") {
    redirect("/patient")
  }

  
  const today = new Date().toISOString().split("T")[0]
  const { data: todayAppointments } = await supabase
    .from("appointments")
    .select(`
      *,
      patient:patient_id (full_name, phone)
    `)
    .eq("doctor_id", data.user.id)
    .eq("appointment_date", today)
    .eq("status", "scheduled")
    .order("appointment_time", { ascending: true })


  const { count: totalPatients } = await supabase
    .from("appointments")
    .select("patient_id", { count: "exact", head: true })
    .eq("doctor_id", data.user.id)

  const { count: completedConsultations } = await supabase
    .from("appointments")
    .select("*", { count: "exact", head: true })
    .eq("doctor_id", data.user.id)
    .eq("status", "completed")

  return (
    <div className="min-h-screen bg-slate-50">
      <DoctorNav user={profile} />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Welcome, Dr. {profile?.full_name}</h1>
          <p className="text-slate-600">{profile?.doctor_profiles?.[0]?.specialization} • Manage your consultations</p>
        </div>

     
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Total Patients</p>
                  <p className="text-3xl font-bold text-slate-900">{totalPatients || 0}</p>
                </div>
                <Users className="h-10 w-10 text-teal-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Today&apos;s Appointments</p>
                  <p className="text-3xl font-bold text-slate-900">{todayAppointments?.length || 0}</p>
                </div>
                <Calendar className="h-10 w-10 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Completed</p>
                  <p className="text-3xl font-bold text-slate-900">{completedConsultations || 0}</p>
                </div>
                <CheckCircle className="h-10 w-10 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Rating</p>
                  <p className="text-3xl font-bold text-slate-900">{profile?.doctor_profiles?.[0]?.rating || "N/A"}</p>
                </div>
                <div className="text-4xl">⭐</div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-teal-600" />
              Today&apos;s Appointments
            </CardTitle>
          </CardHeader>
          <CardContent>
            {todayAppointments && todayAppointments.length > 0 ? (
              <div className="space-y-4">
                {todayAppointments.map((appointment: any) => (
                  <div
                    key={appointment.id}
                    className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="bg-blue-100 p-3 rounded-lg">
                        <Users className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{appointment.patient?.full_name}</p>
                        <p className="text-sm text-slate-600">{appointment.reason}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Clock className="h-3 w-3 text-slate-500" />
                          <span className="text-sm text-slate-500">{appointment.appointment_time}</span>
                        </div>
                      </div>
                    </div>
                    <Link href={`/doctor/consultation/${appointment.id}`}>
                      <Button className="bg-teal-600 hover:bg-teal-700">Start Consultation</Button>
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Calendar className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-600">No appointments scheduled for today</p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
