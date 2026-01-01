import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { PatientNav } from "@/components/patient-nav"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, User, Video } from "lucide-react"
import Link from "next/link"

export default async function PatientAppointmentsPage() {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.getUser()

  if (error || !data?.user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  const { data: appointments } = await supabase
    .from("appointments")
    .select(`
      *,
      doctor:profiles!appointments_doctor_id_fkey (
        full_name,
        doctor_profiles (
          specialization
        )
      )
    `)
    .eq("patient_id", data.user.id)
    .order("appointment_date", { ascending: false })

  return (
    <div className="min-h-screen bg-slate-50">
      <PatientNav user={profile} />

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">My Appointments</h1>
            <p className="text-slate-600">View and manage your consultations</p>
          </div>
          <Link href="/patient/book-appointment">
            <Button className="bg-teal-600 hover:bg-teal-700">
              <Calendar className="h-4 w-4 mr-2" />
              Book New
            </Button>
          </Link>
        </div>

        {appointments && appointments.length > 0 ? (
          <div className="space-y-4">
            {appointments.map((appointment: any) => (
              <Card key={appointment.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="bg-teal-100 p-4 rounded-lg">
                        <User className="h-8 w-8 text-teal-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-slate-900">{appointment.doctor?.full_name}</h3>
                        <p className="text-slate-600">
                          {appointment.doctor?.doctor_profiles?.[0]?.specialization || "General Practice"}
                        </p>
                        <div className="flex items-center gap-4 mt-2">
                          <span className="flex items-center gap-1 text-sm text-slate-500">
                            <Calendar className="h-4 w-4" />
                            {new Date(appointment.appointment_date).toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-1 text-sm text-slate-500">
                            <Clock className="h-4 w-4" />
                            {appointment.appointment_time}
                          </span>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              appointment.status === "scheduled"
                                ? "bg-blue-100 text-blue-700"
                                : appointment.status === "completed"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-red-100 text-red-700"
                            }`}
                          >
                            {appointment.status}
                          </span>
                        </div>
                        {appointment.reason && (
                          <p className="text-sm text-slate-600 mt-2">Reason: {appointment.reason}</p>
                        )}
                      </div>
                    </div>

                    {appointment.status === "scheduled" && (
                      <Link href={`/patient/consultation/${appointment.id}`}>
                        <Button className="bg-teal-600 hover:bg-teal-700">
                          <Video className="h-4 w-4 mr-2" />
                          Join Call
                        </Button>
                      </Link>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <Calendar className="h-16 w-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No appointments yet</h3>
              <p className="text-slate-600 mb-6">Book your first consultation with a doctor</p>
              <Link href="/patient/book-appointment">
                <Button className="bg-teal-600 hover:bg-teal-700">Book Appointment</Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
