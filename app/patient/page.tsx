import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Activity, FileText, MessageSquare, Video, Clock, User } from "lucide-react"
import Link from "next/link"
import { PatientNav } from "@/components/patient-nav"

export default async function PatientDashboard() {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.getUser()

  if (error || !data?.user) {
    redirect("/auth/login")
  }


  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  if (profile?.role !== "patient") {
    redirect("/doctor")
  }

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
    .eq("status", "scheduled")
    .order("appointment_date", { ascending: true })
    .limit(3)

  const { data: vitalSignsArray } = await supabase
    .from("vital_signs")
    .select("*")
    .eq("patient_id", data.user.id)
    .order("recorded_at", { ascending: false })
    .limit(1)

  const vitalSigns = vitalSignsArray?.[0] || null

  return (
    <div className="min-h-screen bg-slate-50">
      <PatientNav user={profile} />

      <main className="container mx-auto px-4 py-8">
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Welcome back, {profile?.full_name || "Patient"}</h1>
          <p className="text-slate-600">Manage your health and appointments</p>
        </div>

        
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Link href="/patient/book-appointment">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-teal-200 bg-gradient-to-br from-teal-50 to-white">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="bg-teal-100 p-3 rounded-lg">
                  <Calendar className="h-6 w-6 text-teal-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Book</p>
                  <p className="text-sm text-slate-600">Appointment</p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/patient/vital-signs">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-blue-200 bg-gradient-to-br from-blue-50 to-white">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Activity className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Track</p>
                  <p className="text-sm text-slate-600">Vital Signs</p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/patient/records">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-purple-200 bg-gradient-to-br from-purple-50 to-white">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <FileText className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">View</p>
                  <p className="text-sm text-slate-600">Records</p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/patient/messages">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-orange-200 bg-gradient-to-br from-orange-50 to-white">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <MessageSquare className="h-6 w-6 text-orange-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Chat</p>
                  <p className="text-sm text-slate-600">Messages</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
      
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-teal-600" />
                  Upcoming Appointments
                </CardTitle>
              </CardHeader>
              <CardContent>
                {appointments && appointments.length > 0 ? (
                  <div className="space-y-4">
                    {appointments.map((appointment: any) => (
                      <div
                        key={appointment.id}
                        className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="bg-teal-100 p-3 rounded-lg">
                            <User className="h-6 w-6 text-teal-600" />
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900">{appointment.doctor?.full_name || "Doctor"}</p>
                            <p className="text-sm text-slate-600">
                              {appointment.doctor?.doctor_profiles?.[0]?.specialization || "General Practice"}
                            </p>
                            <div className="flex items-center gap-4 mt-1 text-sm text-slate-500">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {new Date(appointment.appointment_date).toLocaleDateString()}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {appointment.appointment_time}
                              </span>
                            </div>
                          </div>
                        </div>
                        <Link href={`/patient/appointments`}>
                          <Button size="sm" className="bg-teal-600 hover:bg-teal-700">
                            <Video className="h-4 w-4 mr-2" />
                            View
                          </Button>
                        </Link>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Calendar className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-600 mb-4">No upcoming appointments</p>
                    <Link href="/patient/book-appointment">
                      <Button className="bg-teal-600 hover:bg-teal-700">Book Appointment</Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

        
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-teal-600" />
                  Health Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                {vitalSigns ? (
                  <div className="space-y-4">
                    {vitalSigns.blood_pressure_systolic && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-600">Blood Pressure</span>
                        <span className="font-semibold text-slate-900">
                          {vitalSigns.blood_pressure_systolic}/{vitalSigns.blood_pressure_diastolic} mmHg
                        </span>
                      </div>
                    )}
                    {vitalSigns.heart_rate && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-600">Heart Rate</span>
                        <span className="font-semibold text-slate-900">{vitalSigns.heart_rate} bpm</span>
                      </div>
                    )}
                    {vitalSigns.temperature && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-600">Temperature</span>
                        <span className="font-semibold text-slate-900">{vitalSigns.temperature}°F</span>
                      </div>
                    )}
                    {vitalSigns.oxygen_saturation && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-600">Oxygen Sat.</span>
                        <span className="font-semibold text-slate-900">{vitalSigns.oxygen_saturation}%</span>
                      </div>
                    )}
                    <Link href="/patient/vital-signs">
                      <Button variant="outline" className="w-full mt-4 bg-transparent">
                        View All Records
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Activity className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-600 mb-4 text-sm">No vital signs recorded</p>
                    <Link href="/patient/vital-signs">
                      <Button className="bg-teal-600 hover:bg-teal-700">Add Vital Signs</Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
