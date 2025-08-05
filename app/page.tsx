"use client"

import React from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, Users, BarChart3 } from "lucide-react"
import { useRouter } from 'next/navigation'

export default function LandingPage() {
  const router = useRouter()

  const scrollToSolution = () => {
    const solutionSection = document.getElementById('solution-section')
    if (solutionSection) {
      // Get the target position
      const targetPosition = solutionSection.offsetTop - 100 // Offset for navbar

      // Animate scroll with bounce effect
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
      })

      // Add bounce animation to the section after scroll
      setTimeout(() => {
        solutionSection.style.animation = 'bounce 0.5s ease-in-out'
      }, 800) // Wait for scroll to complete
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <style jsx global>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>

      {/* Header */}
      <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-[1200px]">
        <nav className="bg-white h-[53px] rounded-full shadow-[0_2px_8px_0_rgba(15,56,161,0.12)]">
          <div className="h-full px-12">
            <div className="flex items-center justify-between h-full w-full">
              <Link href="/" className="flex items-center">
                <div className="text-[#3B71FE] text-2xl font-bold pl-2">GiziCerdas</div>
              </Link>
              <Button 
                onClick={() => router.push('/login')}
                className="bg-white/80 text-[#3B71FE] border-2 border-[#3B71FE] hover:bg-[#3B71FE] hover:text-white px-9 h-[27px] rounded-[13.5px] text-sm transition-all duration-300"
              >
                Login
              </Button>
            </div>
          </div>
        </nav>
      </header>

      {/* Add padding top to account for fixed header */}
      <div className="pt-[90px]">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-16 bg-white">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 relative">
              {/* Background element */}
              <div className="absolute -top-8 -left-8 w-32 h-32 bg-blue-200/30 rounded-full blur-2xl"></div>
              <div className="space-y-4 relative z-10">
                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 leading-tight">
                  Wujudkan Generasi Cerdas
                  <br />
                  <span className="text-black">Bebas Stunting</span>
                </h1>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Asisten Gizi Pribadi Berbasis AI untuk Tumbuh Kembang 
                  <br />
                  Optimal Anak Anda
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 items-center relative">
                {/* Background element */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-200/30 rounded-full blur-xl"></div>
                <Button 
                  onClick={() => router.push('/login')}
                  className="bg-[#3B71FE] hover:bg-[#3B71FE]/90 text-white px-8 py-3 rounded-full text-lg relative z-10"
                >
                  Mulai Sekarang
                </Button>
                <button 
                  onClick={scrollToSolution}
                  className="text-black hover:text-[#3B71FE] font-semibold transition-all duration-300 text-lg ml-4 relative z-10"
                >
                  Pelajari Fitur Kami
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10">
                <Image
                  src="/images/laptop-mockup.svg"
                  alt="GiziCerdas Dashboard"
                  width={600}
                  height={400}
                  className="w-full h-auto"
                />
              </div>
              {/* Background elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-200 rounded-full opacity-60 blur-xl"></div>
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-purple-200 rounded-full opacity-60 blur-xl"></div>
              <div className="absolute top-1/2 -right-8 w-16 h-16 bg-yellow-200 rounded-full opacity-60 blur-xl"></div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-16 bg-white">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">Mengapa GiziCerdas?</h2>
            <p className="text-lg text-gray-600">Inovasi Awal, Generasi Bebas Stunting</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 text-center border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-2xl hover:scale-105 hover:bg-white/90 transition-all duration-300 ease-in-out group cursor-pointer">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto group-hover:bg-blue-200 group-hover:scale-110 transition-all duration-300">
                  <TrendingUp className="w-8 h-8 text-[#3B71FE] group-hover:text-[#2563eb] transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-[#3B71FE] transition-colors duration-300">Tren Stunting Tinggi</h3>
                <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                  Angka stunting di Indonesia masih di atas target, menghambat perkembangan fisik & kognitif anak
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 text-center border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-2xl hover:scale-105 hover:bg-white/90 transition-all duration-300 ease-in-out group cursor-pointer">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto group-hover:bg-blue-200 group-hover:scale-110 transition-all duration-300">
                  <Users className="w-8 h-8 text-[#3B71FE] group-hover:text-[#2563eb] transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-[#3B71FE] transition-colors duration-300">Banyak Misinformasi & Hoaks</h3>
                <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                  Banyak mitos dan informasi yang tidak akurat mengenai gizi anak. GiziCerdas memberikan informasi yang
                  akurat dan berbasis evidence untuk orang tua.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 text-center border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-2xl hover:scale-105 hover:bg-white/90 transition-all duration-300 ease-in-out group cursor-pointer">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto group-hover:bg-blue-200 group-hover:scale-110 transition-all duration-300">
                  <BarChart3 className="w-8 h-8 text-[#3B71FE] group-hover:text-[#2563eb] transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-[#3B71FE] transition-colors duration-300">Solusi Gizi Tidak Realistis</h3>
                <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                  Saat mengatasi gizi anak yang mengalami masalah gizi, orang tua sulit mendapat panduan yang praktis dan mudah untuk
                  diikuti sesuai kondisi lokal yang tersedia dan bergizi.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Solution Section */}
        <section id="solution-section" className="container mx-auto px-4 py-20 transition-transform relative bg-white">
          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="relative">
              <div className="relative mx-auto w-[420px] lg:w-[480px]">
                <Image
                  src="/images/phone-mockup.svg"
                  alt="GiziCerdas Mobile App"
                  width={480}
                  height={960}
                  className="w-full h-auto"
                  priority
                />
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="w-[380px] lg:w-[420px]">
                <Image
                  src="/images/info-lp.svg"
                  alt="GiziCerdas Information"
                  width={420}
                  height={420}
                  className="w-full h-auto"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 py-16 relative bg-white">
          <div className="flex flex-col lg:flex-row lg:items-center gap-6 max-w-5xl mx-auto relative z-10">
            <div className="space-y-3 flex-1">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                Siap Bergabung dengan Gerakan GiziCerdas?
              </h2>
              <p className="text-gray-600 text-lg">
                Jangan tunda lagi masa depan cerah buah hati Anda. Unduh GiziCerdas sekarang dan mulai 
                perjalanan gizi optimal bersama kami!
              </p>
            </div>
            <div className="flex lg:flex-shrink-0 relative">
              <Button 
                onClick={() => router.push('/login')}
                className="bg-[#3B71FE] text-white hover:bg-[#3B71FE]/90 px-8 py-3 rounded-full text-lg relative z-10"
              >
                Mulai Sekarang
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
