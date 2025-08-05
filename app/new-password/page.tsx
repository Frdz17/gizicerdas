"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, Lock, Eye, EyeOff, Check } from "lucide-react"
import { useRouter } from 'next/navigation'

export default function NewPasswordPage() {
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  // Password strength calculation
  const getPasswordStrength = (password: string) => {
    let score = 0
    const requirements = {
      minLength: password.length >= 8,
      hasUppercase: /[A-Z]/.test(password),
      hasLowercase: /[a-z]/.test(password),
      hasNumber: /\d/.test(password),
      hasSpecial: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    }

    // Minimal 8 karakter adalah keharusan
    if (!requirements.minLength) {
      return { score: 0, requirements }
    }

    // Hitung score berdasarkan requirements yang terpenuhi
    Object.values(requirements).forEach(met => {
      if (met) score += 20
    })

    return { score, requirements }
  }

  const { score, requirements } = getPasswordStrength(newPassword)

  const getStrengthText = (score: number) => {
    if (score <= 20) return { text: "Lemah", color: "text-red-500" }
    if (score <= 40) return { text: "Sedang", color: "text-yellow-500" }
    if (score <= 60) return { text: "Kuat", color: "text-blue-500" }
    return { text: "Sangat Kuat", color: "text-green-500" }
  }

  const getStrengthColor = (score: number) => {
    if (score <= 20) return "bg-red-500"
    if (score <= 40) return "bg-yellow-500"
    if (score <= 60) return "bg-blue-500"
    return "bg-green-500"
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!newPassword || !confirmPassword) {
      alert("Harap isi semua field")
      return
    }

    if (newPassword !== confirmPassword) {
      alert("Password tidak cocok")
      return
    }

    // Minimal 8 karakter adalah keharusan
    if (newPassword.length < 8) {
      alert("Password harus minimal 8 karakter!")
      return
    }

    // Password harus mencapai level "Sangat Kuat" (score 80-100)
    if (score < 80) {
      alert("Password harus mencapai level 'Sangat Kuat'. Harap penuhi minimal 4 dari 5 requirements termasuk minimal 8 karakter!")
      return
    }

    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      // Navigate to success page
      router.push('/password-success')
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-yellow-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="bg-white shadow-xl">
          <CardContent className="p-8">
            <div className="text-center space-y-6">
              {/* Shield Icon */}
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                <Shield className="w-8 h-8 text-purple-600" />
              </div>

              {/* Title */}
              <div className="space-y-2">
                <h1 className="text-2xl font-bold text-gray-900">Buat Password Baru</h1>
                <p className="text-gray-600">Password baru harus berbeda dari sebelumnya</p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* New Password */}
                <div className="space-y-2">
                  <Label htmlFor="newPassword" className="text-sm font-medium text-gray-700">
                    Password Baru
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="newPassword"
                      type={showNewPassword ? "text" : "password"}
                      placeholder="Masukkan password baru"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="pl-10 pr-10 bg-white border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-black placeholder:text-gray-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2"
                    >
                      {showNewPassword ? (
                        <EyeOff className="w-5 h-5 text-gray-400" />
                      ) : (
                        <Eye className="w-5 h-5 text-gray-400" />
                      )}
                    </button>
                  </div>

                  {/* Password Strength Indicator */}
                  {newPassword && (
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full transition-all duration-300 ${getStrengthColor(score)}`}
                            style={{ width: `${score}%` }}
                          ></div>
                        </div>
                        <span className={`text-sm font-medium ${getStrengthText(score).color}`}>
                          {getStrengthText(score).text}
                        </span>
                      </div>

                      {/* Password Requirements */}
                      <div className="space-y-2 text-left">
                        <div className={`flex items-center space-x-2 text-sm ${requirements.minLength ? 'text-green-600' : 'text-red-600'}`}>
                          <Check className="w-4 h-4" />
                          <span>Minimal 8 karakter</span>
                        </div>
                        <div className={`flex items-center space-x-2 text-sm ${requirements.hasUppercase ? 'text-green-600' : 'text-red-600'}`}>
                          <Check className="w-4 h-4" />
                          <span>Huruf besar</span>
                        </div>
                        <div className={`flex items-center space-x-2 text-sm ${requirements.hasLowercase ? 'text-green-600' : 'text-red-600'}`}>
                          <Check className="w-4 h-4" />
                          <span>Huruf kecil</span>
                        </div>
                        <div className={`flex items-center space-x-2 text-sm ${requirements.hasNumber ? 'text-green-600' : 'text-red-600'}`}>
                          <Check className="w-4 h-4" />
                          <span>Angka</span>
                        </div>
                        <div className={`flex items-center space-x-2 text-sm ${requirements.hasSpecial ? 'text-green-600' : 'text-red-600'}`}>
                          <Check className="w-4 h-4" />
                          <span>Karakter khusus</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Confirm Password */}
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700">
                    Konfirmasi Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Konfirmasi password baru"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="pl-10 pr-10 bg-white border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-black placeholder:text-gray-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-5 h-5 text-gray-400" />
                      ) : (
                        <Eye className="w-5 h-5 text-gray-400" />
                      )}
                    </button>
                  </div>
                </div>

                <Button 
                  type="submit" 
                  disabled={isLoading || score < 80 || newPassword !== confirmPassword || newPassword.length < 8}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg disabled:opacity-50"
                >
                  {isLoading ? "Memproses..." : "Reset Password"}
                </Button>
              </form>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
} 