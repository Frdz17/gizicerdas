"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Image from "next/image"
import { Sun, Moon, Clock, ArrowRight, HelpCircle, X, Edit, Trash2, Plus, Check, Eye, EyeOff } from "lucide-react"

export default function DashboardOrtuPage() {
  const [selectedChild, setSelectedChild] = useState("anak1")
  const [showUserDropdown, setShowUserDropdown] = useState(false)
  const [showNotificationDropdown, setShowNotificationDropdown] = useState(false)
  
  // Modal states
  const [showKelolaModal, setShowKelolaModal] = useState(false)
  const [selectedChildForAction, setSelectedChildForAction] = useState<string | null>(null)
  const [showActionButtons, setShowActionButtons] = useState(false)
  const [showEditForm, setShowEditForm] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [showRecipeModal, setShowRecipeModal] = useState(false)
  const [showGrowthModal, setShowGrowthModal] = useState(false)
  const [showSuccessAnimation, setShowSuccessAnimation] = useState(false)
  const [selectedRecipe, setSelectedRecipe] = useState<{
    title: string;
    description: string;
    cookingTime: string;
    ingredients: Array<{name: string, amount: string}>;
    instructions: string;
  } | null>(null)
  
  // Modal states for Edit Profile and Change Password
  const [showEditProfile, setShowEditProfile] = useState(false)
  const [showChangePassword, setShowChangePassword] = useState(false)
  const [showPasswordLama, setShowPasswordLama] = useState(false)
  const [showPasswordBaru, setShowPasswordBaru] = useState(false)
  const [showKonfirmasiPassword, setShowKonfirmasiPassword] = useState(false)
  
  // Form states
  const [editFormData, setEditFormData] = useState({
    nik: "",
    namaLengkap: "",
    tanggalLahir: "",
    jenisKelamin: ""
  })
  
  const [addFormData, setAddFormData] = useState({
    nik: "",
    namaLengkap: "",
    tanggalLahir: "",
    jenisKelamin: ""
  })

  const [growthFormData, setGrowthFormData] = useState({
    beratBadan: "",
    tinggiBadan: ""
  })

  // Form data for Edit Profile and Change Password
  const [formData, setFormData] = useState({
    nik: "",
    namaLengkap: "",
    email: "",
    provinsi: "",
    kota: "",
    kecamatan: "",
    kelurahan: ""
  })

  const [passwordData, setPasswordData] = useState({
    passwordLama: "",
    passwordBaru: "",
    konfirmasiPassword: ""
  })

  // Data untuk setiap anak
  const childrenData = {
    anak1: {
      name: "Nama Anak 1",
      age: "0 tahun 6 bulan",
      gender: "laki-laki",
      currentData: {
        usia: "0 Tahun 6 Bulan",
        beratBadan: "5.8 kg",
        tinggiBadan: "68 cm",
        interpretasi: "Gizi Buruk"
      },
      growthData: {
        tanggal: "16 Juli 2025",
        beratBadan: "5.8 kg",
        tinggiBadan: "68 cm"
      },
      recommendation: "Perlu peningkatan berat badan dan optimalisasi gizi untuk mendukung pertumbuhan optimal anak Anda"
    },
    anak2: {
      name: "Nama Anak 2", 
      age: "2 tahun 1 bulan",
      gender: "perempuan",
      currentData: {
        usia: "2 Tahun 1 Bulan",
        beratBadan: "10 kg",
        tinggiBadan: "90 cm",
        interpretasi: "Gizi Normal"
      },
      growthData: {
        tanggal: "16 Juli 2025",
        beratBadan: "10 kg",
        tinggiBadan: "90 cm"
      },
      recommendation: "Pertumbuhan anak Anda dalam kondisi normal, tetap pertahankan asupan gizi yang seimbang"
    }
  }

  const selectedChildData = childrenData[selectedChild as keyof typeof childrenData]

  // Data notifikasi
  const notifications = [
    {
      id: 1,
      title: "Pengingat Pengukuran",
      message: "Waktunya mengukur berat dan tinggi badan anak Anda",
      time: "2 jam yang lalu",
      isRead: false,
      type: "reminder"
    },
    {
      id: 2,
      title: "Menu Baru Tersedia",
      message: "Menu bubur kacang hijau telah ditambahkan ke rekomendasi",
      time: "1 hari yang lalu",
      isRead: false,
      type: "menu"
    },
    {
      id: 3,
      title: "Perkembangan Positif",
      message: "Anak Anda menunjukkan peningkatan berat badan yang baik",
      time: "3 hari yang lalu",
      isRead: true,
      type: "progress"
    }
  ]

  const unreadCount = notifications.filter(n => !n.isRead).length

  // Handle child selection for action
  const handleChildAction = (childId: string) => {
    setSelectedChildForAction(childId)
    setShowActionButtons(true)
  }

  // Handle edit form
  const handleEdit = (childId: string) => {
    const child = childrenData[childId as keyof typeof childrenData]
    setEditFormData({
      nik: "3333333333",
      namaLengkap: child.name,
      tanggalLahir: "2025/04/31",
      jenisKelamin: child.gender
    })
    setShowActionButtons(false)
    setShowEditForm(true)
  }

  // Handle delete confirmation
  const handleDelete = () => {
    setShowActionButtons(false)
    setShowDeleteConfirm(true)
  }

  // Handle form submission
  const handleEditSubmit = () => {
    // Here you would typically update the data
    setShowEditForm(false)
    setShowKelolaModal(false)
  }

  const handleAddSubmit = () => {
    // Here you would typically add new data
    setShowAddForm(false)
    setShowKelolaModal(false)
  }

  const handleGrowthSubmit = () => {
    // Here you would typically save growth data
    setShowGrowthModal(false)
    setShowSuccessAnimation(true)
    
    // Hide success animation after 3 seconds
    setTimeout(() => {
      setShowSuccessAnimation(false)
    }, 3000)
  }

  const handleRecipeClick = () => {
    setSelectedRecipe({
      title: "Bubur Kacang Hijau Rendah Gula",
      description: "Sumber Energi Stabil Dari Karbohidrat Kompleks, Protein Nabati, Dan Serat Untuk Pencernaan Sehat.",
      cookingTime: "45 Menit",
      ingredients: [
        { name: "Kacang Hijau", amount: "100 gr" },
        { name: "Gula Aren", amount: "1 sdm" },
        { name: "Daun Pandan", amount: "1 lembar" },
        { name: "Air", amount: "500 ml" }
      ],
      instructions: "Rebus kacang hijau hingga empuk, masukkan gula aren dan daun pandan. Masak hingga mengental. Sajikan hangat."
    })
    setShowRecipeModal(true)
  }

  // Password strength calculation functions
  const getPasswordStrength = (password: string) => {
    const requirements = {
      minLength: password.length >= 8,
      hasUppercase: /[A-Z]/.test(password),
      hasLowercase: /[a-z]/.test(password),
      hasNumber: /\d/.test(password),
      hasSpecial: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    }

    let score = 0
    if (requirements.minLength) score += 20
    if (requirements.hasUppercase) score += 20
    if (requirements.hasLowercase) score += 20
    if (requirements.hasNumber) score += 20
    if (requirements.hasSpecial) score += 20

    return { score, requirements }
  }

  const getStrengthText = (score: number) => {
    if (score >= 80) return { text: "Sangat Kuat", color: "text-green-600" }
    if (score >= 60) return { text: "Kuat", color: "text-blue-600" }
    if (score >= 40) return { text: "Sedang", color: "text-yellow-600" }
    if (score >= 20) return { text: "Lemah", color: "text-orange-600" }
    return { text: "Sangat Lemah", color: "text-red-600" }
  }

  const getStrengthColor = (score: number) => {
    if (score >= 80) return "bg-green-500"
    if (score >= 60) return "bg-blue-500"
    if (score >= 40) return "bg-yellow-500"
    if (score >= 20) return "bg-orange-500"
    return "bg-red-500"
  }

  // Password strength calculation
  const { score, requirements } = getPasswordStrength(passwordData.passwordBaru)

  // Form handlers
  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handlePasswordChange = (field: string, value: string) => {
    setPasswordData(prev => ({ ...prev, [field]: value }))
  }

  const handleSaveProfile = () => {
    // Here you would typically save the profile data
    alert("Profil berhasil diperbarui!")
    setShowEditProfile(false)
  }

  const handleSavePassword = () => {
    const { score } = getPasswordStrength(passwordData.passwordBaru)
    
    if (passwordData.passwordBaru !== passwordData.konfirmasiPassword) {
      alert("Konfirmasi password tidak cocok!")
      return
    }

    if (passwordData.passwordBaru.length < 8) {
      alert("Password harus minimal 8 karakter!")
      return
    }

    if (score < 80) {
      alert("Password harus mencapai level 'Sangat Kuat'. Harap penuhi minimal 4 dari 5 requirements termasuk minimal 8 karakter!")
      return
    }

    // Here you would typically save the password
    alert("Password berhasil diperbarui!")
    setShowChangePassword(false)
    setPasswordData({ passwordLama: "", passwordBaru: "", konfirmasiPassword: "" })
  }

  const closeEditProfile = () => {
    setShowEditProfile(false)
    setFormData({
      nik: "",
      namaLengkap: "",
      email: "",
      provinsi: "",
      kota: "",
      kecamatan: "",
      kelurahan: ""
    })
  }

  const closeChangePassword = () => {
    setShowChangePassword(false)
    setPasswordData({ passwordLama: "", passwordBaru: "", konfirmasiPassword: "" })
    setShowPasswordLama(false)
    setShowPasswordBaru(false)
    setShowKonfirmasiPassword(false)
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const headerHeight = 120 // Account for fixed header height
      const elementPosition = element.offsetTop - headerHeight
      window.scrollTo({
        top: elementPosition,
        behavior: "smooth"
      })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      {/* Navigation Bar */}
      <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-[1200px]">
        <nav className="bg-white h-[53px] rounded-full shadow-[0_2px_8px_0_rgba(15,56,161,0.12)]">
          <div className="h-full px-12">
            <div className="flex items-center justify-between h-full w-full">
              <div className="flex items-center">
                <div className="text-[#3B71FE] text-2xl font-bold pl-2">GiziCerdas</div>
              </div>
              {/* Navigation Links */}
              <nav className="hidden md:flex items-center space-x-8">
                <button 
                  onClick={() => scrollToSection('meal-section')}
                  className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer"
                >
                  Nutrition Planner
                </button>
                <button 
                  onClick={() => scrollToSection('growth-section')}
                  className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer"
                >
                  Tracker Pertumbuhan
                </button>
              </nav>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="relative">
                    <Button
                      onClick={() => setShowUserDropdown(!showUserDropdown)}
                      className="bg-white/80 text-[#3B71FE] border-2 border-[#3B71FE] hover:bg-[#3B71FE] hover:text-white px-6 h-[27px] rounded-[13.5px] text-sm transition-all duration-300 flex items-center space-x-1"
                    >
                      <span>NAMA USER</span>
                    </Button>
                    
                    {/* User Dropdown */}
                    {showUserDropdown && (
                      <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                        <div className="p-4 border-b border-gray-200">
                          <p className="font-medium text-gray-900">Nama</p>
                          <p className="text-sm text-gray-500">email@example.co</p>
                        </div>
                        <div className="py-2">
                          <button 
                            onClick={() => setShowEditProfile(true)}
                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                          >
                            Edit Profil
                          </button>
                          <div className="border-t border-gray-200 my-1"></div>
                          <button 
                            onClick={() => setShowChangePassword(true)}
                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                          >
                            Ubah Password
                          </button>
                          <div className="border-t border-gray-200 my-1"></div>
                          <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                            Log Out
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="relative">
                  <button
                    onClick={() => setShowNotificationDropdown(!showNotificationDropdown)}
                    className="relative p-1 transition-all duration-300 hover:scale-110"
                  >
                    <Image
                      src="/images/notify.svg"
                      alt="Notifications"
                      width={40}
                      height={40}
                      className="w-10 h-10 hover:opacity-80 transition-opacity duration-300"
                    />
                    {unreadCount > 0 && (
                      <div className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 rounded-full flex items-center justify-center">
                        <span className="text-xs text-white font-medium">{unreadCount}</span>
                      </div>
                    )}
                  </button>
                  
                  {/* Notification Dropdown */}
                  {showNotificationDropdown && (
                    <div className="absolute top-full right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50 max-h-96 overflow-y-auto">
                      <div className="p-4 border-b border-gray-200">
                        <h3 className="font-medium text-gray-900">Notifikasi</h3>
                        <p className="text-sm text-gray-500">{unreadCount} notifikasi belum dibaca</p>
                      </div>
                      <div className="py-2">
                        {notifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={`px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer ${
                              !notification.isRead ? 'bg-blue-50' : ''
                            }`}
                          >
                            <div className="flex items-start space-x-3">
                              <div className={`w-2 h-2 rounded-full mt-2 ${
                                notification.type === 'reminder' ? 'bg-orange-500' :
                                notification.type === 'menu' ? 'bg-green-500' :
                                'bg-blue-500'
                              }`}></div>
                              <div className="flex-1">
                                <div className="flex items-center justify-between">
                                  <h4 className={`text-sm font-medium ${
                                    !notification.isRead ? 'text-gray-900' : 'text-gray-600'
                                  }`}>
                                    {notification.title}
                                  </h4>
                                  {!notification.isRead && (
                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                  )}
                                </div>
                                <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                                <p className="text-xs text-gray-400 mt-1">{notification.time}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="p-4 border-t border-gray-200">
                        <button className="w-full text-center text-sm text-blue-600 hover:text-blue-700 font-medium">
                          Lihat Semua Notifikasi
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* Add padding top to account for fixed header */}
      <div className="pt-[110px] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Greeting */}
        <h2 className="text-3xl font-bold text-black mb-2">Hai Nama</h2>

        {/* Child Selection Cards */}
        <div className="flex space-x-4 mb-8">
          <Card 
            className={`cursor-pointer transition-all duration-300 ease-in-out bg-white shadow-lg hover:shadow-2xl transform hover:scale-105 ${
              selectedChild === "anak1" 
                ? "ring-2 ring-blue-500 shadow-xl scale-105" 
                : "ring-0 hover:ring-2 hover:ring-blue-200"
            }`}
            onClick={() => setSelectedChild("anak1")}
          >
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center overflow-hidden transition-all duration-300 ${
                  selectedChild === "anak1" ? "bg-blue-200 scale-110" : "bg-blue-100"
                }`}>
                  <Image
                    src="/images/anak-lk.svg"
                    alt="Laki-laki"
                    width={48}
                    height={48}
                    className={`w-12 h-12 transition-all duration-300 ${
                      selectedChild === "anak1" ? "scale-110" : ""
                    }`}
                  />
                </div>
                <div className="transition-all duration-300">
                  <h3 className={`font-medium transition-all duration-300 ${
                    selectedChild === "anak1" ? "text-blue-600" : "text-black"
                  }`}>{childrenData.anak1.name}</h3>
                  <p className={`text-sm transition-all duration-300 ${
                    selectedChild === "anak1" ? "text-blue-500" : "text-black"
                  }`}>{childrenData.anak1.age}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card 
            className={`cursor-pointer transition-all duration-300 ease-in-out bg-white shadow-lg hover:shadow-2xl transform hover:scale-105 ${
              selectedChild === "anak2" 
                ? "ring-2 ring-pink-500 shadow-xl scale-105" 
                : "ring-0 hover:ring-2 hover:ring-pink-200"
            }`}
            onClick={() => setSelectedChild("anak2")}
          >
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center overflow-hidden transition-all duration-300 ${
                  selectedChild === "anak2" ? "bg-pink-200 scale-110" : "bg-pink-100"
                }`}>
                  <Image
                    src="/images/anak-pr.svg"
                    alt="Perempuan"
                    width={48}
                    height={48}
                    className={`w-12 h-12 transition-all duration-300 ${
                      selectedChild === "anak2" ? "scale-110" : ""
                    }`}
                  />
                </div>
                <div className="transition-all duration-300">
                  <h3 className={`font-medium transition-all duration-300 ${
                    selectedChild === "anak2" ? "text-pink-600" : "text-black"
                  }`}>{childrenData.anak2.name}</h3>
                  <p className={`text-sm transition-all duration-300 ${
                    selectedChild === "anak2" ? "text-pink-500" : "text-black"
                  }`}>{childrenData.anak2.age}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card 
            className="cursor-pointer transition-all duration-300 ease-in-out bg-white shadow-lg hover:shadow-2xl transform hover:scale-105 hover:ring-2 hover:ring-gray-200"
            onClick={() => setShowKelolaModal(true)}
          >
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-gray-200 hover:scale-110">
                  <Image
                    src="/images/vector-set.svg"
                    alt="Vector Set"
                    width={24}
                    height={24}
                    className="w-6 h-6 transition-all duration-300 hover:scale-110"
                  />
                </div>
                <div className="transition-all duration-300">
                  <h3 className="font-medium text-black transition-all duration-300 hover:text-gray-600">Kelola Data Anak</h3>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Gizi Buruk Alert */}
        {selectedChildData.currentData.interpretasi === "Gizi Buruk" && (
          <Card className="mb-8 bg-gradient-to-r from-red-50 to-orange-50 border-l-4 border-red-500 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <Image
                    src="/images/warning-gizi-buruk.svg"
                    alt="Warning Gizi Buruk"
                    width={48}
                    height={48}
                    className="w-12 h-12"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-red-800 mb-2">
                    Perhatian: Gizi Buruk Terdeteksi
                  </h3>
                  <p className="text-red-700 mb-4">
                    Anak Anda saat ini mengalami kondisi gizi buruk. Ini memerlukan perhatian khusus dan 
                    intervensi gizi yang tepat untuk memastikan pertumbuhan optimal.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-red-100 text-red-800 border border-red-300">
                      ⚠️ Perlu Intervensi Segera
                    </Badge>
                    <Badge className="bg-orange-100 text-orange-800 border border-orange-300">
                      📊 Monitoring Intensif
                    </Badge>
                    <Badge className="bg-yellow-100 text-yellow-800 border border-yellow-300">
                      🍎 Konsultasi Gizi
                    </Badge>
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <Button 
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-all duration-300"
                    onClick={() => {
                      // Navigate to detailed nutrition plan or consultation
                      alert("Membuka halaman konsultasi gizi khusus untuk gizi buruk")
                    }}
                  >
                    Lihat Solusi
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Current Data Overview */}
        <Card className="mb-32 bg-white shadow-lg hover:shadow-2xl transition-all">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <h4 className="text-sm font-medium text-black mb-1">Usia</h4>
                <p className="text-lg font-semibold text-black">{selectedChildData.currentData.usia}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-black mb-1">Berat Badan</h4>
                <p className="text-lg font-semibold text-black">{selectedChildData.currentData.beratBadan}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-black mb-1">Tinggi Badan</h4>
                <p className="text-lg font-semibold text-black">{selectedChildData.currentData.tinggiBadan}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-black mb-1">Interpretasi</h4>
                <Badge className={`${
                  selectedChildData.currentData.interpretasi === "Gizi Normal" 
                    ? "bg-green-100 text-green-800 hover:bg-green-100" 
                    : "bg-red-100 text-red-800 hover:bg-red-100"
                }`}>
                  {selectedChildData.currentData.interpretasi}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Intensive Meal Menu Section */}
        <div id="meal-section" className="mb-8">
          <div className="mb-4">
            <h3 className="text-2xl font-bold text-black mb-2">Menu Makan Intensif</h3>
            <p className="text-black">Rekomendasi menu makan bantu optimalkan gizi dalam tubuh anak Anda</p>
          </div>

          <div className="relative">
            <div 
              className="flex space-x-6 overflow-x-auto pb-4 scrollbar-hide pr-8 cursor-grab active:cursor-grabbing"
              onMouseDown={(e) => {
                const container = e.currentTarget;
                let isDown = false;
                let startX = e.pageX - container.offsetLeft;
                let scrollLeft = container.scrollLeft;

                const handleMouseMove = (e: MouseEvent) => {
                  if (!isDown) return;
                  e.preventDefault();
                  const x = e.pageX - container.offsetLeft;
                  const walk = (x - startX) * 2;
                  container.scrollLeft = scrollLeft - walk;
                };

                const handleMouseUp = () => {
                  isDown = false;
                  document.removeEventListener('mousemove', handleMouseMove);
                  document.removeEventListener('mouseup', handleMouseUp);
                };

                isDown = true;
                document.addEventListener('mousemove', handleMouseMove);
                document.addEventListener('mouseup', handleMouseUp);
              }}
            >
              <div className="flex space-x-6 min-w-max">
                {[
                  { date: "17 Juli 2025", meals: [
                    { time: "Pagi", icon: "sunrise", meal: "Bubur Kacang Hijau Rendah Gula", duration: "45 Menit" },
                    { time: "Siang", icon: "sun", meal: "Bubur Kacang Hijau Rendah Gula", duration: "45 Menit" },
                    { time: "Malam", icon: "moon", meal: "Bubur Kacang Hijau Rendah Gula", duration: "45 Menit" }
                  ]},
                  { date: "18 Juli 2025", meals: [
                    { time: "Pagi", icon: "sunrise", meal: "Bubur Kacang Hijau Rendah Gula", duration: "45 Menit" },
                    { time: "Siang", icon: "sun", meal: "Bubur Kacang Hijau Rendah Gula", duration: "45 Menit" },
                    { time: "Malam", icon: "moon", meal: "Bubur Kacang Hijau Rendah Gula", duration: "45 Menit" }
                  ]},
                  { date: "19 Juli 2025", meals: [
                    { time: "Pagi", icon: "sunrise", meal: "Bubur Kacang Hijau Rendah Gula", duration: "45 Menit" },
                    { time: "Siang", icon: "sun", meal: "Bubur Kacang Hijau Rendah Gula", duration: "45 Menit" },
                    { time: "Malam", icon: "moon", meal: "Bubur Kacang Hijau Rendah Gula", duration: "45 Menit" }
                  ]},
                  { date: "20 Juli 2025", meals: [
                    { time: "Pagi", icon: "sunrise", meal: "Bubur Kacang Hijau Rendah Gula", duration: "45 Menit" },
                    { time: "Siang", icon: "sun", meal: "Bubur Kacang Hijau Rendah Gula", duration: "45 Menit" },
                    { time: "Malam", icon: "moon", meal: "Bubur Kacang Hijau Rendah Gula", duration: "45 Menit" }
                  ]},
                  { date: "21 Juli 2025", meals: [
                    { time: "Pagi", icon: "sunrise", meal: "Bubur Kacang Hijau Rendah Gula", duration: "45 Menit" },
                    { time: "Siang", icon: "sun", meal: "Bubur Kacang Hijau Rendah Gula", duration: "45 Menit" },
                    { time: "Malam", icon: "moon", meal: "Bubur Kacang Hijau Rendah Gula", duration: "45 Menit" }
                  ]},
                  { date: "22 Juli 2025", meals: [
                    { time: "Pagi", icon: "sunrise", meal: "Bubur Kacang Hijau Rendah Gula", duration: "45 Menit" },
                    { time: "Siang", icon: "sun", meal: "Bubur Kacang Hijau Rendah Gula", duration: "45 Menit" },
                    { time: "Malam", icon: "moon", meal: "Bubur Kacang Hijau Rendah Gula", duration: "45 Menit" }
                  ]},
                  { date: "23 Juli 2025", meals: [
                    { time: "Pagi", icon: "sunrise", meal: "Bubur Kacang Hijau Rendah Gula", duration: "45 Menit" },
                    { time: "Siang", icon: "sun", meal: "Bubur Kacang Hijau Rendah Gula", duration: "45 Menit" },
                    { time: "Malam", icon: "moon", meal: "Bubur Kacang Hijau Rendah Gula", duration: "45 Menit" }
                  ]},
                  { date: "24 Juli 2025", meals: [
                    { time: "Pagi", icon: "sunrise", meal: "Bubur Kacang Hijau Rendah Gula", duration: "45 Menit" },
                    { time: "Siang", icon: "sun", meal: "Bubur Kacang Hijau Rendah Gula", duration: "45 Menit" },
                    { time: "Malam", icon: "moon", meal: "Bubur Kacang Hijau Rendah Gula", duration: "45 Menit" }
                  ]}
                ].map((day, dayIndex) => (
                  <Card key={dayIndex} className="w-80 flex-shrink-0 bg-white shadow-lg hover:shadow-xl transition-all duration-300">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg font-bold text-black text-center">{day.date}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {day.meals.map((meal, mealIndex) => (
                        <Card key={mealIndex} className="bg-gray-50 shadow-sm hover:shadow-md transition-all duration-300">
                          <CardContent className="p-4">
                            <div className="flex items-start space-x-3">
                              {/* Left Section - Time Indicator */}
                              <div className="flex-shrink-0">
                                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mb-2">
                                  {meal.icon === "sunrise" && (
                                    <div className="w-4 h-4 bg-yellow-400 rounded-full flex items-center justify-center">
                                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                                    </div>
                                  )}
                                  {meal.icon === "sun" && (
                                    <div className="w-4 h-4 bg-yellow-400 rounded-full"></div>
                                  )}
                                  {meal.icon === "moon" && (
                                    <div className="w-4 h-4 bg-blue-300 rounded-full flex items-center justify-center">
                                      <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                                    </div>
                                  )}
                                </div>
                                <button className="w-full px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded hover:bg-blue-200 transition-colors">
                                  {meal.time}
                                </button>
                              </div>
                              
                              {/* Right Section - Meal Info */}
                              <div className="flex-1">
                                <h5 className="font-bold text-black text-sm mb-2">{meal.meal}</h5>
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-1 text-gray-500">
                                    <Clock className="h-3 w-3" />
                                    <span className="text-xs">{meal.duration}</span>
                                  </div>
                                  <button 
                                    className="flex items-center space-x-1 text-gray-500 hover:text-blue-600 transition-colors"
                                    onClick={handleRecipeClick}
                                  >
                                    <div className="w-3 h-3 bg-gray-400 rounded"></div>
                                    <span className="text-xs">Cara Membuat</span>
                                  </button>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            {/* Gradient overlay to indicate more content */}
            <div className="absolute right-0 top-0 bottom-4 w-8 bg-gradient-to-l from-gray-50 to-transparent pointer-events-none"></div>
          </div>
        </div>

        {/* Growth Chart Section */}
        <div id="growth-section" className="bg-blue-600 rounded-2xl p-8 mt-32">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-2">Grafik Pertumbuhan</h3>
            <p className="text-white">Record perkembangan tubuh anak Anda sejak menggunakan layanan kami</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Growth Chart */}
            <Card className="bg-white shadow-lg hover:shadow-2xl transition-all">
              <CardContent className="p-6">
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-bold text-black">Berat (kg)</h4>
                    <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center">
                      <HelpCircle className="h-4 w-4 text-gray-500" />
                    </div>
                  </div>
                  <div className="h-64 bg-gradient-to-b from-green-50 via-yellow-50 to-red-50 rounded-lg p-4">
                    <div className="flex items-end justify-between h-full">
                      <div className="flex flex-col justify-between h-full text-xs text-gray-500">
                        <span>25</span>
                        <span>20</span>
                        <span>15</span>
                        <span>10</span>
                        <span>5</span>
                      </div>
                      <div className="flex-1 h-full relative">
                        {/* Grid Lines */}
                        <svg className="w-full h-full absolute inset-0" viewBox="0 0 200 200">
                          <defs>
                            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E5E7EB" strokeWidth="1" strokeDasharray="2,2"/>
                            </pattern>
                          </defs>
                          <rect width="100%" height="100%" fill="url(#grid)" />
                        </svg>
                        
                        {/* Growth Zones */}
                        <svg className="w-full h-full absolute inset-0" viewBox="0 0 200 200">
                          <rect x="0" y="0" width="200" height="40" fill="#FEF3C7" opacity="0.3"/>
                          <rect x="0" y="40" width="200" height="80" fill="#FEE2E2" opacity="0.3"/>
                          <rect x="0" y="120" width="200" height="80" fill="#DCFCE7" opacity="0.3"/>
                        </svg>
                        
                        {/* Growth Line */}
                        <svg className="w-full h-full absolute inset-0" viewBox="0 0 200 200">
                          <defs>
                            <linearGradient id="growthGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#3B82F6" />
                              <stop offset="100%" stopColor="#1D4ED8" />
                            </linearGradient>
                          </defs>
                          <path
                            d="M20 160 Q50 140 80 120 T140 80 T200 60"
                            stroke="url(#growthGradient)"
                            strokeWidth="3"
                            fill="none"
                          />
                          <circle cx="20" cy="160" r="4" fill="#3B82F6" />
                          <circle cx="80" cy="120" r="4" fill="#3B82F6" />
                          <circle cx="140" cy="80" r="4" fill="#3B82F6" />
                          <circle cx="200" cy="60" r="4" fill="#3B82F6" />
                        </svg>
                        
                        <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-500">
                          <span>50</span>
                          <span>55</span>
                          <span>60</span>
                          <span>65</span>
                          <span>70</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 text-center">
                      <div className="flex items-center justify-center space-x-2 mt-4">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <span className="text-sm font-medium text-blue-600">Pertumbuhan Anak Anda</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Latest Data Analysis */}
            <Card className="bg-white shadow-lg hover:shadow-2xl transition-all h-full">
              <CardContent className="p-6 h-full">
                <div className="flex flex-col h-full">
                  {/* Header Section */}
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-black">Analisa Data Terbaru:</h3>
                    <Badge className={`${
                      selectedChildData.currentData.interpretasi === "Gizi Normal" 
                        ? "bg-green-500 text-white hover:bg-green-500" 
                        : "bg-red-500 text-white hover:bg-red-500"
                    } px-4 py-1 rounded-full`}>
                      {selectedChildData.currentData.interpretasi}
                    </Badge>
                  </div>
                  
                  {/* Data Display Section */}
                  <div className="bg-gray-100 rounded-lg p-4 mb-4">
                    <div className="grid grid-cols-3 gap-6">
                      <div className="text-center">
                        <h4 className="text-sm font-medium text-black mb-1">Tanggal</h4>
                        <p className="text-sm font-bold text-black">{selectedChildData.growthData.tanggal}</p>
                      </div>
                      <div className="text-center">
                        <h4 className="text-sm font-medium text-black mb-1">Berat Badan</h4>
                        <p className="text-sm font-bold text-black">{selectedChildData.growthData.beratBadan}</p>
                      </div>
                      <div className="text-center">
                        <h4 className="text-sm font-medium text-black mb-1">Tinggi Badan</h4>
                        <p className="text-sm font-bold text-black">{selectedChildData.growthData.tinggiBadan}</p>
                      </div>
                    </div>
                  </div>

                  {/* Recommendation Section */}
                  <div className="flex flex-col flex-grow">
                    <p className="text-sm text-black mb-4">
                      {selectedChildData.recommendation}
                    </p>
                    <Button 
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-auto"
                      onClick={() => setShowGrowthModal(true)}
                    >
                      + Tambah Data Pertumbuhan Anak
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      {/* Click outside to close dropdowns */}
      {(showUserDropdown || showNotificationDropdown) && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => {
            setShowUserDropdown(false)
            setShowNotificationDropdown(false)
          }}
        ></div>
      )}

      {/* Recipe Modal */}
      {showRecipeModal && selectedRecipe && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 space-y-6">
              {/* Header */}
              <div className="text-center">
                <h2 className="text-xl font-bold text-blue-600 mb-2">{selectedRecipe.title}</h2>
                <p className="text-sm text-gray-600 leading-relaxed">{selectedRecipe.description}</p>
              </div>

              {/* Cooking Time */}
              <div className="flex items-center justify-center space-x-2 text-gray-700">
                <Clock className="h-4 w-4" />
                <span className="text-sm">Waktu Memasak: {selectedRecipe.cookingTime}</span>
              </div>

              {/* Ingredients */}
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-3">Bahan-bahan:</h3>
                <div className="grid grid-cols-2 gap-3">
                  {selectedRecipe.ingredients.map((ingredient, index) => (
                    <div key={index} className="relative group">
                      {/* Hover Info Card */}
                      <div className="absolute bottom-full left-0 right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
                        <div className="bg-white border border-gray-200 rounded-lg p-3 shadow-lg">
                          <p className="text-sm text-gray-800 leading-relaxed">
                            {ingredient.name === "Kacang Hijau" && "Sumber protein nabati dan serat tinggi."}
                            {ingredient.name === "Gula Aren" && "Pemanis alami dengan indeks glikemik rendah."}
                            {ingredient.name === "Daun Pandan" && "Memberikan aroma alami dan antioksidan."}
                            {ingredient.name === "Air" && "Pelarut utama untuk memasak kacang hijau."}
                          </p>
                        </div>
                        {/* Arrow pointing down */}
                        <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-200 mx-auto"></div>
                      </div>
                      
                      {/* Ingredient Card */}
                      <div className="border border-gray-200 rounded-lg p-3 bg-white cursor-pointer hover:shadow-md transition-all duration-300">
                      <div className="text-blue-600 font-medium text-sm">{ingredient.name}</div>
                      <div className="text-gray-500 text-xs">{ingredient.amount}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Instructions */}
              <div className="text-center">
                <h3 className="text-lg font-bold text-gray-800 mb-2">Penyajian:</h3>
                <p className="text-sm text-gray-700 leading-relaxed">{selectedRecipe.instructions}</p>
              </div>

              {/* Action Button */}
              <div className="pt-4">
                <button
                  onClick={() => setShowRecipeModal(false)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-300"
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Kelola Data Anak Modal */}
      {showKelolaModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Kelola Data Anak</h2>
              <button
                onClick={() => {
                  setShowKelolaModal(false)
                  setShowActionButtons(false)
                  setShowEditForm(false)
                  setShowAddForm(false)
                  setShowDeleteConfirm(false)
                  setSelectedChildForAction(null)
                }}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {!showActionButtons && !showEditForm && !showAddForm && !showDeleteConfirm && (
                /* Initial View - Child List */
                <div className="space-y-4">
                  {/* Existing Children */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card 
                      className="cursor-pointer hover:shadow-lg transition-all duration-300 border-2 border-blue-200 hover:border-blue-300 bg-white"
                      onClick={() => handleChildAction("anak1")}
                    >
                      <CardContent className="p-6 text-center">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                          <Image
                            src="/images/anak-lk.svg"
                            alt="Laki-laki"
                            width={64}
                            height={64}
                            className="w-16 h-16"
                          />
                        </div>
                        <h3 className="font-medium text-blue-600 text-lg">{childrenData.anak1.name}</h3>
                      </CardContent>
                    </Card>

                    <Card 
                      className="cursor-pointer hover:shadow-lg transition-all duration-300 border-2 border-pink-200 hover:border-pink-300 bg-white"
                      onClick={() => handleChildAction("anak2")}
                    >
                      <CardContent className="p-6 text-center">
                        <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-3">
                          <Image
                            src="/images/anak-pr.svg"
                            alt="Perempuan"
                            width={64}
                            height={64}
                            className="w-16 h-16"
                          />
                        </div>
                        <h3 className="font-medium text-pink-600 text-lg">{childrenData.anak2.name}</h3>
                      </CardContent>
                    </Card>

                    {/* Add New Child */}
                    <Card 
                      className="cursor-pointer hover:shadow-lg transition-all duration-300 border-2 border-gray-200 hover:border-gray-300 bg-white"
                      onClick={() => setShowAddForm(true)}
                    >
                      <CardContent className="p-6 text-center">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                          <Plus className="h-8 w-8 text-gray-600" />
                        </div>
                        <h3 className="font-medium text-gray-600 text-lg">Tambah Data Anak</h3>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              {showActionButtons && (
                <div className="space-y-4">
                  <div className="bg-blue-600 rounded-lg p-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                        <Image
                          src={selectedChildForAction === "anak1" ? "/images/anak-lk.svg" : "/images/anak-pr.svg"}
                          alt="Child"
                          width={48}
                          height={48}
                          className="w-12 h-12"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-white">
                          {childrenData[selectedChildForAction as keyof typeof childrenData]?.name}
                        </h3>
                        <p className="text-sm text-blue-100">
                          {childrenData[selectedChildForAction as keyof typeof childrenData]?.age}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-4">
                    <Button
                      onClick={() => handleEdit(selectedChildForAction!)}
                      className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white"
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                    <Button
                      onClick={handleDelete}
                      className="flex-1 bg-red-500 hover:bg-red-600 text-white"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Hapus
                    </Button>
                  </div>
                </div>
              )}

              {/* Edit Form */}
              {showEditForm && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-gray-900">Edit Data Anak</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="edit-nik" className="text-sm font-medium text-gray-700">
                        NIK*
                      </Label>
                      <Input
                        id="edit-nik"
                        value={editFormData.nik}
                        onChange={(e) => setEditFormData({...editFormData, nik: e.target.value})}
                        placeholder="NIK 10 digit"
                        className="mt-1 text-black placeholder:text-gray-500 bg-white"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="edit-nama" className="text-sm font-medium text-gray-700">
                        Nama Lengkap*
                      </Label>
                      <Input
                        id="edit-nama"
                        value={editFormData.namaLengkap}
                        onChange={(e) => setEditFormData({...editFormData, namaLengkap: e.target.value})}
                        placeholder="Nama Lengkap"
                        className="mt-1 text-black placeholder:text-gray-500 bg-white"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="edit-tanggal" className="text-sm font-medium text-gray-700">
                        Tanggal Lahir*
                      </Label>
                      <Input
                        id="edit-tanggal"
                        value={editFormData.tanggalLahir}
                        onChange={(e) => setEditFormData({...editFormData, tanggalLahir: e.target.value})}
                        placeholder="YYYY/MM/DD"
                        className="mt-1 text-black placeholder:text-gray-500 bg-white"
                      />
                    </div>
                    
                    <div>
                      <Label className="text-sm font-medium text-gray-700">
                        Jenis Kelamin*
                      </Label>
                      <div className="flex space-x-3 mt-2">
                        <Card 
                          className={`cursor-pointer w-24 transition-all duration-300 ${
                            editFormData.jenisKelamin === "laki-laki" 
                              ? "border-blue-500 bg-blue-100 shadow-lg" 
                              : "border-blue-200 bg-blue-50 hover:border-blue-300 hover:bg-blue-100 hover:shadow-md"
                          }`}
                          onClick={() => setEditFormData({...editFormData, jenisKelamin: "laki-laki"})}
                        >
                          <CardContent className="p-3 text-center">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-1 transition-all duration-300 ${
                              editFormData.jenisKelamin === "laki-laki" 
                                ? "bg-blue-200 scale-110" 
                                : "bg-blue-100"
                            }`}>
                              <Image
                                src="/images/anak-lk.svg"
                                alt="Laki-laki"
                                width={32}
                                height={32}
                                className="w-8 h-8"
                              />
                            </div>
                            <span className={`text-xs font-medium transition-all duration-300 ${
                              editFormData.jenisKelamin === "laki-laki" 
                                ? "text-blue-700" 
                                : "text-blue-500"
                            }`}>Laki-laki</span>
                          </CardContent>
                        </Card>
                        
                        <Card 
                          className={`cursor-pointer w-24 transition-all duration-300 ${
                            editFormData.jenisKelamin === "perempuan" 
                              ? "border-pink-500 bg-pink-100 shadow-lg" 
                              : "border-pink-200 bg-pink-50 hover:border-pink-300 hover:bg-pink-100 hover:shadow-md"
                          }`}
                          onClick={() => setEditFormData({...editFormData, jenisKelamin: "perempuan"})}
                        >
                          <CardContent className="p-3 text-center">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-1 transition-all duration-300 ${
                              editFormData.jenisKelamin === "perempuan" 
                                ? "bg-pink-200 scale-110" 
                                : "bg-pink-100"
                            }`}>
                              <Image
                                src="/images/anak-pr.svg"
                                alt="Perempuan"
                                width={32}
                                height={32}
                                className="w-8 h-8"
                              />
                            </div>
                            <span className={`text-xs font-medium transition-all duration-300 ${
                              editFormData.jenisKelamin === "perempuan" 
                                ? "text-pink-700" 
                                : "text-pink-500"
                            }`}>Perempuan</span>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-4 pt-4">
                    <Button
                      onClick={() => setShowEditForm(false)}
                      className="flex-1 bg-gray-500 hover:bg-gray-600 text-white"
                    >
                      Batal
                    </Button>
                    <Button
                      onClick={handleEditSubmit}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      Simpan
                    </Button>
                  </div>
                </div>
              )}

              {/* Add Form */}
              {showAddForm && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-gray-900">Tambah Data Anak</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="add-nik" className="text-sm font-medium text-gray-700">
                        NIK*
                      </Label>
                      <Input
                        id="add-nik"
                        value={addFormData.nik}
                        onChange={(e) => setAddFormData({...addFormData, nik: e.target.value})}
                        placeholder="NIK 10 digit"
                        className="mt-1 text-black placeholder:text-gray-500 bg-white"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="add-nama" className="text-sm font-medium text-gray-700">
                        Nama Lengkap*
                      </Label>
                      <Input
                        id="add-nama"
                        value={addFormData.namaLengkap}
                        onChange={(e) => setAddFormData({...addFormData, namaLengkap: e.target.value})}
                        placeholder="Nama Lengkap"
                        className="mt-1 text-black placeholder:text-gray-500 bg-white"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="add-tanggal" className="text-sm font-medium text-gray-700">
                        Tanggal Lahir*
                      </Label>
                      <Input
                        id="add-tanggal"
                        value={addFormData.tanggalLahir}
                        onChange={(e) => setAddFormData({...addFormData, tanggalLahir: e.target.value})}
                        placeholder="YYYY/MM/DD"
                        className="mt-1 text-black placeholder:text-gray-500 bg-white"
                      />
                    </div>
                    
                    <div>
                      <Label className="text-sm font-medium text-gray-700">
                        Jenis Kelamin*
                      </Label>
                      <div className="flex space-x-3 mt-2">
                        <Card 
                          className={`cursor-pointer w-24 transition-all duration-300 ${
                            addFormData.jenisKelamin === "laki-laki" 
                              ? "border-blue-500 bg-blue-100 shadow-lg" 
                              : "border-blue-200 bg-blue-50 hover:border-blue-300 hover:bg-blue-100 hover:shadow-md"
                          }`}
                          onClick={() => setAddFormData({...addFormData, jenisKelamin: "laki-laki"})}
                        >
                          <CardContent className="p-3 text-center">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-1 transition-all duration-300 ${
                              addFormData.jenisKelamin === "laki-laki" 
                                ? "bg-blue-200 scale-110" 
                                : "bg-blue-100"
                            }`}>
                              <Image
                                src="/images/anak-lk.svg"
                                alt="Laki-laki"
                                width={32}
                                height={32}
                                className="w-8 h-8"
                              />
                            </div>
                            <span className={`text-xs font-medium transition-all duration-300 ${
                              addFormData.jenisKelamin === "laki-laki" 
                                ? "text-blue-700" 
                                : "text-blue-500"
                            }`}>Laki-laki</span>
                          </CardContent>
                        </Card>
                        
                        <Card 
                          className={`cursor-pointer w-24 transition-all duration-300 ${
                            addFormData.jenisKelamin === "perempuan" 
                              ? "border-pink-500 bg-pink-100 shadow-lg" 
                              : "border-pink-200 bg-pink-50 hover:border-pink-300 hover:bg-pink-100 hover:shadow-md"
                          }`}
                          onClick={() => setAddFormData({...addFormData, jenisKelamin: "perempuan"})}
                        >
                          <CardContent className="p-3 text-center">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-1 transition-all duration-300 ${
                              addFormData.jenisKelamin === "perempuan" 
                                ? "bg-pink-200 scale-110" 
                                : "bg-pink-100"
                            }`}>
                              <Image
                                src="/images/anak-pr.svg"
                                alt="Perempuan"
                                width={32}
                                height={32}
                                className="w-8 h-8"
                              />
                            </div>
                            <span className={`text-xs font-medium transition-all duration-300 ${
                              addFormData.jenisKelamin === "perempuan" 
                                ? "text-pink-700" 
                                : "text-pink-500"
                            }`}>Perempuan</span>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-4 pt-4">
                    <Button
                      onClick={() => setShowAddForm(false)}
                      className="flex-1 bg-gray-500 hover:bg-gray-600 text-white"
                    >
                      Batal
                    </Button>
                    <Button
                      onClick={handleAddSubmit}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      Simpan
                    </Button>
                  </div>
                </div>
              )}

              {/* Delete Confirmation */}
              {showDeleteConfirm && (
                <div className="text-center space-y-4">
                  <h3 className="text-lg font-bold text-gray-900">Hapus Data Anak?</h3>
                  <p className="text-gray-600">
                    Apakah Anda yakin ingin menghapus data anak ini? Tindakan ini tidak dapat dibatalkan.
                  </p>
                  
                  <div className="flex space-x-4 pt-4">
                    <Button
                      onClick={() => setShowDeleteConfirm(false)}
                      className="flex-1 bg-gray-500 hover:bg-gray-600 text-white"
                    >
                      Batal
                    </Button>
                    <Button
                      onClick={() => {
                        setShowDeleteConfirm(false)
                        setShowKelolaModal(false)
                      }}
                      className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                    >
                      Hapus
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Growth Data Modal */}
      {showGrowthModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full">
            {/* Modal Header */}
            <div className="bg-blue-600 text-white p-6 rounded-t-2xl">
              <h2 className="text-xl font-bold text-center">Tambah Data Pertumbuhan</h2>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="berat-badan" className="text-sm font-medium text-gray-700">
                    Berat Badan*
                  </Label>
                  <div className="relative mt-1">
                    <Input
                      id="berat-badan"
                      type="number"
                      value={growthFormData.beratBadan}
                      onChange={(e) => setGrowthFormData({...growthFormData, beratBadan: e.target.value})}
                      placeholder=""
                      className="mt-1 text-black placeholder:text-gray-500 bg-white border-gray-300 focus:border-blue-500 focus:ring-blue-500 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                    <div className="absolute bottom-2 right-3 text-gray-400 text-sm">
                      kg
                    </div>
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="tinggi-badan" className="text-sm font-medium text-gray-700">
                    Tinggi Badan*
                  </Label>
                  <div className="relative mt-1">
                    <Input
                      id="tinggi-badan"
                      type="number"
                      value={growthFormData.tinggiBadan}
                      onChange={(e) => setGrowthFormData({...growthFormData, tinggiBadan: e.target.value})}
                      placeholder=""
                      className="mt-1 text-black placeholder:text-gray-500 bg-white border-gray-300 focus:border-blue-500 focus:ring-blue-500 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                    <div className="absolute bottom-2 right-3 text-gray-400 text-sm">
                      cm
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-6">
                <button
                  onClick={handleGrowthSubmit}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-300"
                >
                  Simpan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Success Animation */}
      {showSuccessAnimation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-8 shadow-2xl">
            <Image
              src="/images/success-add.svg"
              alt="Success"
              width={324}
              height={246}
              className="w-80 h-60"
            />
          </div>
        </div>
      )}

      {/* Edit Profile Modal */}
      {showEditProfile && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Edit Profil</h2>
              <button
                onClick={closeEditProfile}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-4">
              <div>
                <Label htmlFor="nik" className="text-sm font-medium text-gray-700">
                  NIK<span className="text-red-500">*</span>
                </Label>
                <Input
                  id="nik"
                  value={formData.nik}
                  onChange={(e) => handleInputChange("nik", e.target.value)}
                  placeholder="Masukkan NIK"
                  className="mt-1 text-black placeholder:text-gray-500 bg-white"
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
                  placeholder="Masukkan nama lengkap"
                  className="mt-1 text-black placeholder:text-gray-500 bg-white"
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
                  placeholder="Masukkan email"
                  className="mt-1 text-black placeholder:text-gray-500 bg-white"
                />
              </div>

              <div>
                <Label htmlFor="provinsi" className="text-sm font-medium text-gray-700">
                  Provinsi<span className="text-red-500">*</span>
                </Label>
                <Select value={formData.provinsi} onValueChange={(value) => handleInputChange("provinsi", value)}>
                  <SelectTrigger className="mt-1 bg-white text-black border-gray-300">
                    <SelectValue placeholder="Pilih Provinsi" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="jawa-tengah">Jawa Tengah</SelectItem>
                    <SelectItem value="jawa-barat">Jawa Barat</SelectItem>
                    <SelectItem value="jawa-timur">Jawa Timur</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="kota" className="text-sm font-medium text-gray-700">
                  Kota/Kabupaten<span className="text-red-500">*</span>
                </Label>
                <Select value={formData.kota} onValueChange={(value) => handleInputChange("kota", value)}>
                  <SelectTrigger className="mt-1 bg-white text-black border-gray-300">
                    <SelectValue placeholder="Pilih Kota/Kabupaten" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="semarang">Semarang</SelectItem>
                    <SelectItem value="solo">Solo</SelectItem>
                    <SelectItem value="yogyakarta">Yogyakarta</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="kecamatan" className="text-sm font-medium text-gray-700">
                  Kecamatan<span className="text-red-500">*</span>
                </Label>
                <Select value={formData.kecamatan} onValueChange={(value) => handleInputChange("kecamatan", value)}>
                  <SelectTrigger className="mt-1 bg-white text-black border-gray-300">
                    <SelectValue placeholder="Pilih Kecamatan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="semarang-utara">Semarang Utara</SelectItem>
                    <SelectItem value="semarang-selatan">Semarang Selatan</SelectItem>
                    <SelectItem value="semarang-barat">Semarang Barat</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="kelurahan" className="text-sm font-medium text-gray-700">
                  Kelurahan<span className="text-red-500">*</span>
                </Label>
                <Select value={formData.kelurahan} onValueChange={(value) => handleInputChange("kelurahan", value)}>
                  <SelectTrigger className="mt-1 bg-white text-black border-gray-300">
                    <SelectValue placeholder="Pilih Kelurahan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pabelan">Pabelan</SelectItem>
                    <SelectItem value="kalibanteng">Kalibanteng</SelectItem>
                    <SelectItem value="mangkang">Mangkang</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4 pt-4">
                <Button
                  onClick={closeEditProfile}
                  className="flex-1 bg-gray-500 hover:bg-gray-600 text-white"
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
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Ubah Password</h2>
              <button
                onClick={closeChangePassword}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-4">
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
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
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

              {/* Action Buttons */}
              <div className="flex space-x-4 pt-4">
                <Button
                  onClick={closeChangePassword}
                  className="flex-1 bg-gray-500 hover:bg-gray-600 text-white"
                >
                  Batal
                </Button>
                <Button
                  onClick={handleSavePassword}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Simpan
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Chatbot Icon */}
      <div className="fixed bottom-6 right-7 z-40">
        <div 
          className="relative group cursor-pointer"
          onClick={() => window.location.href = '/chat'}
        >
          <Image
            src="/images/chatbot.svg"
            alt="Chatbot"
            width={76}
            height={76}
            className="w-16 h-16 group-hover:hidden transition-all duration-300"
          />
          <div className="hidden group-hover:block transition-all duration-300">
            <Image
              src="/images/chatbot-hover.svg"
              alt="Chatbot Hover"
              width={368}
              height={56}
              className="w-[360px] h-[56px]"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
