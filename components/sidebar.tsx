"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { BarChart3, Users, TrendingUp, LogOut, Edit, Lock, X, Check, Eye, EyeOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const sidebarItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: BarChart3,
  },
  {
    title: "Data Anak",
    href: "/data-anak",
    icon: Users,
  },
  {
    title: "Pantauan Stunting",
    href: "/pantauan-stunting",
    icon: TrendingUp,
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const [showEditProfile, setShowEditProfile] = useState(false)
  const [showChangePassword, setShowChangePassword] = useState(false)
  const [formData, setFormData] = useState({
    nik: "3333333333",
    namaLengkap: "Nama Lengkap",
    email: "nama@gmail.com",
    provinsi: "Jawa Tengah",
    kota: "Kab. Sukoharjo",
    kecamatan: "Kartasura"
  })
  const [passwordData, setPasswordData] = useState({
    passwordLama: "",
    passwordBaru: "",
    konfirmasiPassword: ""
  })
  const [showPasswordLama, setShowPasswordLama] = useState(false)
  const [showPasswordBaru, setShowPasswordBaru] = useState(false)
  const [showKonfirmasiPassword, setShowKonfirmasiPassword] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handlePasswordChange = (field: string, value: string) => {
    setPasswordData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSaveProfile = () => {
    // Handle save logic here
    setShowEditProfile(false)
  }

  const closeEditProfile = () => {
    setShowEditProfile(false)
  }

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

  const { score, requirements } = getPasswordStrength(passwordData.passwordBaru)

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

  const handleSavePassword = () => {
    if (passwordData.passwordBaru !== passwordData.konfirmasiPassword) {
      alert("Konfirmasi password tidak sama dengan password baru!")
      return
    }
    
    // Minimal 8 karakter adalah keharusan
    if (passwordData.passwordBaru.length < 8) {
      alert("Password harus minimal 8 karakter!")
      return
    }

    // Password harus mencapai level "Sangat Kuat" (score 80-100)
    if (score < 80) {
      alert("Password harus mencapai level 'Sangat Kuat'. Harap penuhi minimal 4 dari 5 requirements termasuk minimal 8 karakter!")
      return
    }
    
    // Handle save password logic here
    alert("Password berhasil diubah!")
    setShowChangePassword(false)
    setPasswordData({
      passwordLama: "",
      passwordBaru: "",
      konfirmasiPassword: ""
    })
  }

  const closeChangePassword = () => {
    setShowChangePassword(false)
    setPasswordData({
      passwordLama: "",
      passwordBaru: "",
      konfirmasiPassword: ""
    })
    setShowPasswordLama(false)
    setShowPasswordBaru(false)
    setShowKonfirmasiPassword(false)
  }

  return (
    <div className="fixed left-0 top-0 w-64 bg-white border-r border-gray-200 h-screen flex flex-col z-20">
      {/* Edit Profile Modal */}
      {showEditProfile && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-blue-600">Ubah Profil</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={closeEditProfile}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="nik" className="text-sm font-medium text-gray-700">
                  NIK<span className="text-red-500">*</span>
                </Label>
                <Input
                  id="nik"
                  value={formData.nik}
                  onChange={(e) => handleInputChange("nik", e.target.value)}
                  className="mt-1 bg-blue-50 border-gray-300"
                />
              </div>

              <div>
                <Label htmlFor="namaLengkap" className="text-sm font-medium text-gray-700">
                  Nama Lengkap<span className="text-red-500">*</span>
                </Label>
                <Input
                  id="namaLengkap"
                  value={formData.namaLengkap}
                  onChange={(e) => handleInputChange("namaLengkap", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                  Email<span className="text-red-500">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="provinsi" className="text-sm font-medium text-gray-700">
                  Provinsi<span className="text-red-500">*</span>
                </Label>
                <Select value={formData.provinsi} onValueChange={(value) => handleInputChange("provinsi", value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Jawa Tengah">Jawa Tengah</SelectItem>
                    <SelectItem value="Jawa Barat">Jawa Barat</SelectItem>
                    <SelectItem value="Jawa Timur">Jawa Timur</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="kota" className="text-sm font-medium text-gray-700">
                  Kota/Kabupaten<span className="text-red-500">*</span>
                </Label>
                <Select value={formData.kota} onValueChange={(value) => handleInputChange("kota", value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Kab. Sukoharjo">Kab. Sukoharjo</SelectItem>
                    <SelectItem value="Kab. Boyolali">Kab. Boyolali</SelectItem>
                    <SelectItem value="Kab. Karanganyar">Kab. Karanganyar</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="kecamatan" className="text-sm font-medium text-gray-700">
                  Kecamatan<span className="text-red-500">*</span>
                </Label>
                <Select value={formData.kecamatan} onValueChange={(value) => handleInputChange("kecamatan", value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Kartasura">Kartasura</SelectItem>
                    <SelectItem value="Colomadu">Colomadu</SelectItem>
                    <SelectItem value="Gondangrejo">Gondangrejo</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex space-x-3 pt-4">
                <Button 
                  variant="outline" 
                  onClick={closeEditProfile}
                  className="flex-1"
                >
                  Batal
                </Button>
                <Button 
                  onClick={handleSaveProfile}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Simpan
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {showChangePassword && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-blue-600">Ubah Password</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={closeChangePassword}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="passwordLama" className="text-sm font-medium text-gray-700">
                  Password Lama<span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Input
                    id="passwordLama"
                    type={showPasswordLama ? "text" : "password"}
                    value={passwordData.passwordLama}
                    onChange={(e) => handlePasswordChange("passwordLama", e.target.value)}
                    placeholder="********"
                    className="mt-1 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasswordLama(!showPasswordLama)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 mt-1"
                  >
                    {showPasswordLama ? (
                      <EyeOff className="w-4 h-4 text-gray-400" />
                    ) : (
                      <Eye className="w-4 h-4 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <Label htmlFor="passwordBaru" className="text-sm font-medium text-gray-700">
                  Password Baru<span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Input
                    id="passwordBaru"
                    type={showPasswordBaru ? "text" : "password"}
                    value={passwordData.passwordBaru}
                    onChange={(e) => handlePasswordChange("passwordBaru", e.target.value)}
                    placeholder="********"
                    className="mt-1 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasswordBaru(!showPasswordBaru)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  >
                    {showPasswordBaru ? (
                      <EyeOff className="w-4 h-4 text-gray-400" />
                    ) : (
                      <Eye className="w-4 h-4 text-gray-400" />
                    )}
                  </button>
                </div>

                {/* Password Strength Indicator */}
                {passwordData.passwordBaru && (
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

              <div>
                <Label htmlFor="konfirmasiPassword" className="text-sm font-medium text-gray-700">
                  Konfirmasi Password<span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Input
                    id="konfirmasiPassword"
                    type={showKonfirmasiPassword ? "text" : "password"}
                    value={passwordData.konfirmasiPassword}
                    onChange={(e) => handlePasswordChange("konfirmasiPassword", e.target.value)}
                    placeholder="********"
                    className="mt-1 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKonfirmasiPassword(!showKonfirmasiPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  >
                    {showKonfirmasiPassword ? (
                      <EyeOff className="w-4 h-4 text-gray-400" />
                    ) : (
                      <Eye className="w-4 h-4 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <Button 
                  variant="outline" 
                  onClick={closeChangePassword}
                  className="flex-1"
                >
                  Batal
                </Button>
                <Button 
                  onClick={handleSavePassword}
                  disabled={score < 80 || passwordData.passwordBaru !== passwordData.konfirmasiPassword || passwordData.passwordBaru.length < 8}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50"
                >
                  Simpan
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="p-6">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          GiziCerdas
        </Link>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {sidebarItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                isActive ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
              )}
            >
              <Icon className="w-5 h-5" />
              <span>{item.title}</span>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="space-y-4">
        <div className="text-sm text-gray-500">email@example.co</div>
          <div className="font-semibold text-gray-900">Nama Lengkap</div>
          <div className="text-sm text-gray-500">Kartasura, Kab. Sukoharjo</div>

          <div className="space-y-2">
            <button
              onClick={() => setShowEditProfile(true)}
              className="flex items-center space-x-2 text-sm text-blue-600 hover:text-blue-700"
            >
              <Edit className="w-4 h-4" />
              <span>Edit Profil</span>
            </button>
            <button
              onClick={() => setShowChangePassword(true)}
              className="flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-700"
            >
              <Lock className="w-4 h-4" />
              <span>Ubah Password</span>
            </button>
            <button 
              className="flex items-center space-x-2 text-sm text-red-600 hover:text-red-700"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
