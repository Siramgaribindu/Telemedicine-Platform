"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { User } from "lucide-react"

interface BookAppointmentFormProps {
  doctors: any[]
  userId: string
}

export function BookAppointmentForm({ doctors, userId }: BookAppointmentFormProps) {
  const router = useRouter()
  const [formData, setFormData] = useState({
    doctorId: "",
    date: "",
    time: "",
    type: "video",
    reason: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const selectedDoctor = doctors.find((d) => d.id === formData.doctorId)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    const supabase = createClient()

    try {
      const { error } = await supabase.from("appointments").insert({
        patient_id: userId,
        doctor_id: formData.doctorId,
        appointment_date: formData.date,
        appointment_time: formData.time,
        type: formData.type,
        reason: formData.reason,
        status: "scheduled",
      })

      if (error) throw error

      router.push("/patient/appointments")
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "Failed to book appointment")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Appointment Details</CardTitle>
          </CardHeader>
          <CardContent>
            {doctors.length === 0 ? (
              <div className="text-center py-12 space-y-4">
                <User className="h-16 w-16 mx-auto text-slate-300" />
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-slate-900">No Doctors Available Yet</h3>
                  <p className="text-sm text-slate-600">
                    Doctors can register at <span className="font-medium text-teal-600">/auth/register-doctor</span>
                  </p>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    Once doctors register with their credentials and specializations, they will appear here for booking.
                  </p>
                </div>
                <Button className="bg-teal-600 hover:bg-teal-700" asChild>
                  <a href="/auth/register-doctor">Register as Doctor</a>
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-2">
                  <Label htmlFor="doctor">Select Doctor</Label>
                  <Select
                    value={formData.doctorId}
                    onValueChange={(value) => setFormData({ ...formData, doctorId: value })}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a doctor" />
                    </SelectTrigger>
                    <SelectContent>
                      {doctors.map((doctor) => (
                        <SelectItem key={doctor.id} value={doctor.id}>
                          {doctor.full_name} - {doctor.doctor_profiles?.[0]?.specialization || "General Practice"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="date">Date</Label>
                    <Input
                      id="date"
                      type="date"
                      required
                      min={new Date().toISOString().split("T")[0]}
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="time">Time</Label>
                    <Input
                      id="time"
                      type="time"
                      required
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="type">Consultation Type</Label>
                  <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="video">Video Call</SelectItem>
                      <SelectItem value="audio">Audio Call</SelectItem>
                      <SelectItem value="chat">Chat Only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="reason">Reason for Visit</Label>
                  <Textarea
                    id="reason"
                    placeholder="Describe your symptoms or reason for consultation..."
                    rows={4}
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  />
                </div>

                {error && <p className="text-sm text-red-500">{error}</p>}

                <Button
                  type="submit"
                  className="w-full bg-teal-600 hover:bg-teal-700"
                  disabled={isLoading || !formData.doctorId}
                >
                  {isLoading ? "Booking..." : "Book Appointment"}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>

      <div>
        {selectedDoctor ? (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Doctor Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="bg-teal-100 p-3 rounded-full">
                  <User className="h-6 w-6 text-teal-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">{selectedDoctor.full_name}</p>
                  <p className="text-sm text-slate-600">
                    {selectedDoctor.doctor_profiles?.[0]?.specialization || "General Practice"}
                  </p>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Experience</span>
                  <span className="font-medium">
                    {selectedDoctor.doctor_profiles?.[0]?.experience_years || 0} years
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Consultation Fee</span>
                  <span className="font-medium">${selectedDoctor.doctor_profiles?.[0]?.consultation_fee || 100}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Rating</span>
                  <span className="font-medium">⭐ {selectedDoctor.doctor_profiles?.[0]?.rating || 5.0}/5.0</span>
                </div>
              </div>

              {selectedDoctor.doctor_profiles?.[0]?.bio && (
                <div>
                  <p className="text-sm font-medium text-slate-900 mb-1">About</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{selectedDoctor.doctor_profiles[0].bio}</p>
                </div>
              )}
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="pt-6 text-center text-slate-500">
              <User className="h-12 w-12 mx-auto mb-2 text-slate-300" />
              <p className="text-sm">Select a doctor to view details</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
