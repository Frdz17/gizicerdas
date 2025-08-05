"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Clock, ArrowLeft } from "lucide-react"
import { useRouter, useSearchParams } from 'next/navigation'

export default function EmailVerificationPage() {
  const [verificationCode, setVerificationCode] = useState("")
  const [countdown, setCountdown] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [canResend, setCanResend] = useState(true)
  const [isCountdownActive, setIsCountdownActive] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const email = searchParams.get('email') || "tes@gmail.com"

  // Initialize countdown from localStorage on component mount
  useEffect(() => {
    const savedCountdown = localStorage.getItem('emailVerificationCountdown')
    const savedEndTime = localStorage.getItem('emailVerificationEndTime')
    
    if (savedCountdown && savedEndTime) {
      const endTime = parseInt(savedEndTime)
      const now = Date.now()
      const remainingTime = Math.max(0, Math.ceil((endTime - now) / 1000))
      
      if (remainingTime > 0) {
        setCountdown(remainingTime)
        setIsCountdownActive(true)
        setCanResend(false)
      } else {
        // Countdown has expired, clear localStorage
        localStorage.removeItem('emailVerificationCountdown')
        localStorage.removeItem('emailVerificationEndTime')
      }
    }
  }, [])

  useEffect(() => {
    if (!isCountdownActive) return

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setCanResend(true)
          setIsCountdownActive(false)
          // Clear localStorage when countdown finishes
          localStorage.removeItem('emailVerificationCountdown')
          localStorage.removeItem('emailVerificationEndTime')
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isCountdownActive])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!verificationCode || verificationCode.length !== 6) {
      alert("Harap masukkan kode verifikasi 6 digit")
      return
    }

    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      // Navigate to new password page
      router.push('/new-password')
    }, 1000)
  }

  const handleResend = () => {
    const countdownDuration = 60
    const endTime = Date.now() + (countdownDuration * 1000)
    
    setCountdown(countdownDuration)
    setCanResend(false)
    setIsCountdownActive(true)
    
    // Save countdown state to localStorage
    localStorage.setItem('emailVerificationCountdown', countdownDuration.toString())
    localStorage.setItem('emailVerificationEndTime', endTime.toString())
    
    // Simulate resend API call
    alert("Kode verifikasi telah dikirim ulang")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-yellow-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="bg-white shadow-xl">
          <CardContent className="p-8">
            <div className="text-center space-y-6">
              {/* Envelope Icon */}
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <Mail className="w-8 h-8 text-green-600" />
              </div>

              {/* Title and Description */}
              <div className="space-y-2">
                <h1 className="text-2xl font-bold text-gray-900">Cek Email Anda</h1>
                <p className="text-gray-600">
                  Kami telah mengirim kode verifikasi 6 digit ke
                </p>
                <p className="text-blue-600 font-medium">{email}</p>
              </div>

              {/* Verification Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="verificationCode" className="text-sm font-medium text-gray-700">
                    Kode Verifikasi
                  </Label>
                  <Input
                    id="verificationCode"
                    type="text"
                    placeholder="000000"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    className="text-center text-lg font-mono bg-white border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-black placeholder:text-gray-500"
                    maxLength={6}
                  />
                </div>

                <Button 
                  type="submit" 
                  disabled={isLoading || verificationCode.length !== 6}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg disabled:opacity-50"
                >
                  {isLoading ? "Memverifikasi..." : "Verifikasi Kode"}
                </Button>
              </form>

              {/* Resend Section */}
              <div className="space-y-4">
                <p className="text-gray-600 text-sm">Tidak menerima kode?</p>
                
                {canResend ? (
                  <button
                    onClick={handleResend}
                    className="inline-flex items-center text-blue-600 hover:text-blue-700 text-sm"
                  >
                    <Clock className="w-4 h-4 mr-2" />
                    Kirim ulang kode
                  </button>
                ) : (
                  <div className="inline-flex items-center text-gray-500 text-sm">
                    <Clock className="w-4 h-4 mr-2" />
                    Kirim ulang dalam {countdown}s
                  </div>
                )}
              </div>

              {/* Change Email */}
              <div className="text-left">
                <Link 
                  href="/forgot-password" 
                  className="inline-flex items-center text-blue-600 hover:text-blue-700 text-sm"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Ubah Email
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
} 