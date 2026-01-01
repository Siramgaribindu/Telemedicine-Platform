import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { PatientNav } from "@/components/patient-nav"
import { VitalSignsForm } from "@/components/vital-signs-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity } from "lucide-react"

export default async function VitalSignsPage() {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.getUser()

  if (error || !data?.user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  const { data: vitalSigns } = await supabase
    .from("vital_signs")
    .select("*")
    .eq("patient_id", data.user.id)
    .order("recorded_at", { ascending: false })
    .limit(10)

  return (
    <div className="min-h-screen bg-slate-50">
      <PatientNav user={profile} />

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Vital Signs Monitoring</h1>
          <p className="text-slate-600">Track your health metrics over time</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Vital Signs History</CardTitle>
              </CardHeader>
              <CardContent>
                {vitalSigns && vitalSigns.length > 0 ? (
                  <div className="space-y-4">
                    {vitalSigns.map((record: any) => (
                      <div key={record.id} className="p-4 border border-slate-200 rounded-lg">
                        <p className="text-sm text-slate-500 mb-3">{new Date(record.recorded_at).toLocaleString()}</p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          {record.blood_pressure_systolic && (
                            <div>
                              <p className="text-xs text-slate-600">Blood Pressure</p>
                              <p className="text-lg font-semibold text-slate-900">
                                {record.blood_pressure_systolic}/{record.blood_pressure_diastolic}
                              </p>
                            </div>
                          )}
                          {record.heart_rate && (
                            <div>
                              <p className="text-xs text-slate-600">Heart Rate</p>
                              <p className="text-lg font-semibold text-slate-900">{record.heart_rate} bpm</p>
                            </div>
                          )}
                          {record.temperature && (
                            <div>
                              <p className="text-xs text-slate-600">Temperature</p>
                              <p className="text-lg font-semibold text-slate-900">{record.temperature}°F</p>
                            </div>
                          )}
                          {record.oxygen_saturation && (
                            <div>
                              <p className="text-xs text-slate-600">O2 Saturation</p>
                              <p className="text-lg font-semibold text-slate-900">{record.oxygen_saturation}%</p>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Activity className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-600">No vital signs recorded yet</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div>
            <VitalSignsForm userId={data.user.id} />
          </div>
        </div>
      </main>
    </div>
  )
}
