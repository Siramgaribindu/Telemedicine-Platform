"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Activity, Calendar, FileText, MessageSquare, User, LogOut, HeartPulse, Shield } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface PatientNavProps {
  user: any
}

export function PatientNav({ user }: PatientNavProps) {
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
  }

  const navItems = [
    { href: "/patient", label: "Dashboard", icon: Activity },
    { href: "/patient/appointments", label: "Appointments", icon: Calendar },
    { href: "/patient/vital-signs", label: "Vital Signs", icon: HeartPulse },
    { href: "/patient/records", label: "Records", icon: FileText },
    { href: "/patient/messages", label: "Messages", icon: MessageSquare },
    { href: "/patient/insurance", label: "Insurance", icon: Shield },
  ]

  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link href="/patient" className="flex items-center gap-2">
              <Activity className="h-6 w-6 text-teal-600" />
              <span className="text-xl font-semibold text-slate-900">MediConnect</span>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href || pathname?.startsWith(item.href + "/")
                return (
                  <Link key={item.href} href={item.href}>
                    <Button variant="ghost" className={isActive ? "bg-teal-50 text-teal-700" : "text-slate-600"}>
                      <Icon className="h-4 w-4 mr-2" />
                      {item.label}
                    </Button>
                  </Link>
                )
              })}
            </nav>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2">
                <div className="bg-teal-100 p-2 rounded-full">
                  <User className="h-4 w-4 text-teal-600" />
                </div>
                <span className="hidden sm:inline">{user?.full_name || "Patient"}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/patient/profile">
                  <User className="h-4 w-4 mr-2" />
                  Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
