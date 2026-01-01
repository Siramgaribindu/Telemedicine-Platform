import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Activity, Calendar, Video, MessageSquare, FileText, Shield, Users, Stethoscope } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
    
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-8 w-8 text-teal-600" />
            <span className="text-2xl font-semibold text-slate-900">MediConnect</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/insurance-providers">
              <Button variant="ghost" className="hidden sm:inline-flex">
                <Shield className="h-4 w-4 mr-2" />
                Insurance
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/auth/register">
              <Button className="bg-teal-600 hover:bg-teal-700">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="bg-teal-50 border border-teal-200 rounded-lg p-4 mb-8 inline-block">
            <p className="text-teal-900 font-medium flex items-center gap-2">
              <Stethoscope className="h-5 w-5" />
              Healthcare Professional?
              <Link href="/auth/register-doctor" className="underline hover:text-teal-700">
                Register as Doctor
              </Link>
            </p>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 text-balance">
            Healthcare Access for Everyone, Everywhere
          </h1>
          <p className="text-xl text-slate-600 mb-8 text-pretty leading-relaxed">
            Connect with certified doctors instantly. Get consultations, prescriptions, and health monitoring from the
            comfort of your home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/register">
              <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-lg px-8">
                Book Consultation
              </Button>
            </Link>
            <Link href="/auth/register-doctor">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 bg-transparent border-2 border-teal-600 text-teal-600 hover:bg-teal-50"
              >
                <Stethoscope className="h-5 w-5 mr-2" />
                Join as Doctor
              </Button>
            </Link>
          </div>
        </div>
      </section>

   
      <section className="bg-slate-900 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-teal-400 mb-2">10K+</div>
              <div className="text-slate-300">Active Patients</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-teal-400 mb-2">500+</div>
              <div className="text-slate-300">Certified Doctors</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-teal-400 mb-2">50K+</div>
              <div className="text-slate-300">Consultations</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-teal-400 mb-2">4.9/5</div>
              <div className="text-slate-300">Patient Rating</div>
            </div>
          </div>
        </div>
      </section>

      
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center text-slate-900 mb-4">Complete Healthcare Platform</h2>
        <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto text-pretty">
          Everything you need for modern healthcare delivery in one secure platform
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="border-slate-200 hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <Video className="h-12 w-12 text-teal-600 mb-4" />
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Video Consultations</h3>
              <p className="text-slate-600 leading-relaxed">
                Face-to-face consultations with doctors via secure HD video calls
              </p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <Calendar className="h-12 w-12 text-teal-600 mb-4" />
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Easy Booking</h3>
              <p className="text-slate-600 leading-relaxed">
                Schedule appointments with available doctors in just a few clicks
              </p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <Activity className="h-12 w-12 text-teal-600 mb-4" />
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Health Monitoring</h3>
              <p className="text-slate-600 leading-relaxed">
                Track vital signs and health metrics with AI-powered insights
              </p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <FileText className="h-12 w-12 text-teal-600 mb-4" />
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Digital Prescriptions</h3>
              <p className="text-slate-600 leading-relaxed">
                Receive and manage prescriptions digitally with pharmacy integration
              </p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 hover:shadow-lg transition-shadow cursor-pointer" asChild>
            <Link href="/insurance-providers">
              <CardContent className="p-6">
                <Shield className="h-12 w-12 text-teal-600 mb-4" />
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Insurance Verified</h3>
                <p className="text-slate-600 leading-relaxed">
                  HIPAA and GDPR compliant with instant insurance verification
                </p>
              </CardContent>
            </Link>
          </Card>

          <Card className="border-slate-200 hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <MessageSquare className="h-12 w-12 text-teal-600 mb-4" />
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Instant Messaging</h3>
              <p className="text-slate-600 leading-relaxed">Chat with your doctor anytime for follow-ups and queries</p>
            </CardContent>
          </Card>
        </div>
      </section>

  
      <section className="bg-slate-50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-slate-900 mb-12">How It Works</h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">1. Create Account</h3>
              <p className="text-slate-600 leading-relaxed">Sign up as a patient or doctor and complete your profile</p>
            </div>

            <div className="text-center">
              <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">2. Book Appointment</h3>
              <p className="text-slate-600 leading-relaxed">Choose a doctor and schedule your consultation</p>
            </div>

            <div className="text-center">
              <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Video className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">3. Get Consultation</h3>
              <p className="text-slate-600 leading-relaxed">Meet your doctor via video call and receive care</p>
            </div>
          </div>
        </div>
      </section>

    
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-3xl mx-auto bg-gradient-to-r from-teal-600 to-teal-700 rounded-2xl p-12 text-white">
          <h2 className="text-4xl font-bold mb-4 text-balance">Ready to Transform Your Healthcare Experience?</h2>
          <p className="text-xl mb-8 text-teal-50 text-pretty">
            Join thousands of patients and doctors using MediConnect for better health outcomes
          </p>
          <Link href="/auth/register">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Start Your Journey
            </Button>
          </Link>
        </div>
      </section>

      
      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Activity className="h-6 w-6 text-teal-400" />
                <span className="text-xl font-semibold text-white">MediConnect</span>
              </div>
              <p className="text-sm leading-relaxed">
                Connecting patients with healthcare providers for better, more accessible care.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Platform</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/auth/register?role=patient" className="hover:text-teal-400">
                    For Patients
                  </Link>
                </li>
                <li>
                  <Link href="/auth/register-doctor" className="hover:text-teal-400">
                    For Doctors
                  </Link>
                </li>
                <li>
                  <Link href="/insurance-providers" className="hover:text-teal-400">
                    Insurance Providers
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="#" className="hover:text-teal-400">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-teal-400">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-teal-400">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="#" className="hover:text-teal-400">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-teal-400">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-teal-400">
                    HIPAA Compliance
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm">
            <p>&copy; 2025 MediConnect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
