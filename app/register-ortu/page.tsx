"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, Eye, EyeOff } from "lucide-react"
import { useRouter } from "next/navigation"


export default function RegisterPage() {
  const [formData, setFormData] = useState({
    nik: "",
    namaLengkap: "",
    email: "",
    password: "",
    confirmPassword: "",
    provinsi: "",
    kota: "",
    kecamatan: "",
    desa: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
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

  const { score, requirements } = getPasswordStrength(formData.password)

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

  // Check if all required fields are filled
  const isFormValid = () => {
    return (
      formData.nik.length === 16 &&
      formData.namaLengkap.trim() !== "" &&
      formData.email.trim() !== "" &&
      formData.password.length >= 8 &&
      score >= 80 &&
      formData.password === formData.confirmPassword &&
      formData.provinsi !== "" &&
      formData.kota !== "" &&
      formData.kecamatan !== "" &&
      formData.desa !== ""
    )
  }

  // Get specific missing fields
  const getMissingFields = () => {
    const missingFields = []
    
    if (formData.nik.length !== 16) missingFields.push("NIK (16 digit)")
    if (formData.namaLengkap.trim() === "") missingFields.push("Nama Lengkap")
    if (formData.email.trim() === "") missingFields.push("Email")
    if (formData.password.length < 8) missingFields.push("Password (minimal 8 karakter)")
    if (score < 80) missingFields.push("Password (harus mencapai level 'Sangat Kuat')")
    if (formData.password !== formData.confirmPassword) missingFields.push("Konfirmasi Password")
    if (formData.provinsi === "") missingFields.push("Provinsi")
    if (formData.kota === "") missingFields.push("Kota/Kabupaten")
    if (formData.kecamatan === "") missingFields.push("Kecamatan")
    if (formData.desa === "") missingFields.push("Desa/Kelurahan")
    
    return missingFields
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Check if form is valid
    if (!isFormValid()) {
      const missingFields = getMissingFields()
      window.alert(`Harap lengkapi data berikut:\n\n${missingFields.join('\n')}`)
      return
    }
    
    // NIK validation
    if (!/^[0-9]{16}$/.test(formData.nik)) {
      window.alert("NIK harus berupa 16 digit angka.")
      return
    }
    
    router.push("/tambah-data-anak")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-yellow-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="bg-white/90 backdrop-blur-sm shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-gray-900">Buat Akun</CardTitle>
            <p className="text-sm text-gray-600 mt-1">Untuk Orang Tua</p>
          </CardHeader>

          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="nik" className="text-sm font-medium text-gray-700">
                  NIK<span className="text-red-500">*</span>
                </Label>
                <Input
                  id="nik"
                  placeholder="NIK 10 digit"
                  value={formData.nik}
                  onChange={(e) => setFormData({ ...formData, nik: e.target.value })}
                  className="w-full bg-transparent text-black placeholder:text-gray-400"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="namaLengkap" className="text-sm font-medium text-gray-700">
                  Nama Lengkap<span className="text-red-500">*</span>
                </Label>
                <Input
                  id="namaLengkap"
                  placeholder="Nama lengkap"
                  value={formData.namaLengkap}
                  onChange={(e) => setFormData({ ...formData, namaLengkap: e.target.value })}
                  className="w-full bg-transparent text-black placeholder:text-gray-400"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                  Email<span className="text-red-500">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="email@example.co"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-transparent text-black placeholder:text-gray-400"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                  Password<span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                <Input
                  id="password"
                    type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full bg-transparent text-black placeholder:text-gray-400 pr-10"
                />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4 text-gray-400" />
                    ) : (
                      <Eye className="w-4 h-4 text-gray-400" />
                    )}
                  </button>
                </div>

                {/* Password Strength Indicator */}
                {formData.password && (
                  <div className="space-y-3 mt-3">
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

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700">
                  Ulangi Password<span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                <Input
                  id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="w-full bg-transparent text-black placeholder:text-gray-400 pr-10"
                />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-4 h-4 text-gray-400" />
                    ) : (
                      <Eye className="w-4 h-4 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="provinsi" className="text-sm font-medium text-gray-700">
                  Provinsi<span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.provinsi}
                  onValueChange={(value) => setFormData({ ...formData, provinsi: value })}
                >
                  <SelectTrigger className="bg-white text-black">
                    <SelectValue placeholder="Pilih opsi" className="bg-white text-black" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-200">
                    <SelectItem value="jawa-tengah" className="hover:bg-white text-black data-[state=checked]:bg-white data-[state=checked]:text-black">Jawa Tengah</SelectItem>
                    <SelectItem value="jawa-barat" className="hover:bg-white text-black data-[state=checked]:bg-white data-[state=checked]:text-black">Jawa Barat</SelectItem>
                    <SelectItem value="jawa-timur" className="hover:bg-white text-black data-[state=checked]:bg-white data-[state=checked]:text-black">Jawa Timur</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="kota" className="text-sm font-medium text-gray-700">
                  Kota/Kabupaten<span className="text-red-500">*</span>
                </Label>
                <Select value={formData.kota} onValueChange={(value) => setFormData({ ...formData, kota: value })}>
                  <SelectTrigger className="bg-white text-black">
                    <SelectValue placeholder="Pilih opsi" className="bg-white text-black" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-200">
                    <SelectItem value="sukoharjo" className="hover:bg-white text-black data-[state=checked]:bg-white data-[state=checked]:text-black">Sukoharjo</SelectItem>
                    <SelectItem value="solo" className="hover:bg-white text-black data-[state=checked]:bg-white data-[state=checked]:text-black">Solo</SelectItem>
                    <SelectItem value="semarang" className="hover:bg-white text-black data-[state=checked]:bg-white data-[state=checked]:text-black">Semarang</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="kecamatan" className="text-sm font-medium text-gray-700">
                  Kecamatan<span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.kecamatan}
                  onValueChange={(value) => setFormData({ ...formData, kecamatan: value })}
                >
                  <SelectTrigger className="bg-white text-black">
                    <SelectValue placeholder="Pilih opsi" className="bg-white text-black" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-200">
                    <SelectItem value="kartasura" className="hover:bg-white text-black data-[state=checked]:bg-white data-[state=checked]:text-black">Kartasura</SelectItem>
                    <SelectItem value="baki" className="hover:bg-white text-black data-[state=checked]:bg-white data-[state=checked]:text-black">Baki</SelectItem>
                    <SelectItem value="mojolaban" className="hover:bg-white text-black data-[state=checked]:bg-white data-[state=checked]:text-black">Mojolaban</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="desa" className="text-sm font-medium text-gray-700">
                  Desa/Kelurahan<span className="text-red-500">*</span>
                </Label>
                <Select value={formData.desa} onValueChange={(value) => setFormData({ ...formData, desa: value })}>
                  <SelectTrigger className="bg-white text-black">
                    <SelectValue placeholder="Pilih opsi" className="bg-white text-black" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-200">
                    <SelectItem value="pabelan" className="hover:bg-white text-black data-[state=checked]:bg-white data-[state=checked]:text-black">Pabelan</SelectItem>
                    <SelectItem value="kartasura" className="hover:bg-white text-black data-[state=checked]:bg-white data-[state=checked]:text-black">Kartasura</SelectItem>
                    <SelectItem value="ngadirejo" className="hover:bg-white text-black data-[state=checked]:bg-white data-[state=checked]:text-black">Ngadirejo</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button 
                type="submit" 
                disabled={!isFormValid()}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg disabled:opacity-50"
              >
                Simpan
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
