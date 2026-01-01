import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { PatientNav } from "@/components/patient-nav"
import { MessageInterface } from "@/components/message-interface"

export default async function PatientMessagesPage() {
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
      doctor_profiles (
        specialization,
        rating
      )
    `)
    .eq("role", "doctor")
    .order("full_name")

  const { data: messages } = await supabase
    .from("messages")
    .select(`
      *,
      sender:sender_id (full_name, avatar_url),
      receiver:receiver_id (full_name, avatar_url)
    `)
    .or(`sender_id.eq.${data.user.id},receiver_id.eq.${data.user.id}`)
    .order("created_at", { ascending: false })

  return (
    <div className="min-h-screen bg-slate-50">
      <PatientNav user={profile} />

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Messages</h1>
          <p className="text-slate-600">Chat with your doctors</p>
        </div>

        <MessageInterface userId={data.user.id} doctors={doctors || []} existingMessages={messages || []} />
      </main>
    </div>
  )
}
