import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { PatientNav } from "@/components/patient-nav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download, Calendar, User } from "lucide-react"

export default async function PatientRecordsPage() {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.getUser()

  if (error || !data?.user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  const { data: healthRecords } = await supabase
    .from("health_records")
    .select(`
      *,
      doctor:doctor_id (
        full_name,
        doctor_profiles (
          specialization
        )
      )
    `)
    .eq("patient_id", data.user.id)
    .order("created_at", { ascending: false })

  return (
    <div className="min-h-screen bg-slate-50">
      <PatientNav user={profile} />

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Health Records</h1>
          <p className="text-slate-600">View your medical history and reports</p>
        </div>

        {healthRecords && healthRecords.length > 0 ? (
          <div className="space-y-4">
            {healthRecords.map((record: any) => (
              <Card key={record.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-teal-100 p-3 rounded-lg">
                        <FileText className="h-6 w-6 text-teal-600" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{record.record_type}</CardTitle>
                        <div className="flex items-center gap-4 mt-1 text-sm text-slate-600">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(record.created_at).toLocaleDateString()}
                          </span>
                          {record.doctor && (
                            <span className="flex items-center gap-1">
                              <User className="h-4 w-4" />
                              Dr. {record.doctor.full_name}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    {record.document_url && (
                      <Button variant="outline" size="sm" asChild>
                        <a href={record.document_url} download>
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </a>
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-slate-900 mb-2">Diagnosis</h4>
                      <p className="text-slate-600">{record.diagnosis}</p>
                    </div>
                    {record.treatment && (
                      <div>
                        <h4 className="font-medium text-slate-900 mb-2">Treatment</h4>
                        <p className="text-slate-600">{record.treatment}</p>
                      </div>
                    )}
                    {record.notes && (
                      <div>
                        <h4 className="font-medium text-slate-900 mb-2">Notes</h4>
                        <p className="text-slate-600">{record.notes}</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <FileText className="h-16 w-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No health records yet</h3>
              <p className="text-slate-600">Your medical records will appear here after consultations</p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
