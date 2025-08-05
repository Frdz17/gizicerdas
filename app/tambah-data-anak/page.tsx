"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"
import { useRouter } from "next/navigation"


export default function TambahDataAnakPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    nik: "",
    namaLengkap: "",
    tanggalLahir: "",
    jenisKelamin: "",
    beratBadan: "",
    tinggiBadan: "",
  })

  const [selectedGender, setSelectedGender] = useState("")
  const [showSuccess, setShowSuccess] = useState(false)
  const [showCalendar, setShowCalendar] = useState(false)

  const handleNumericInput = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    const value = e.target.value
    if (value === "" || /^\d+$/.test(value)) {
      setFormData({ ...formData, [field]: value })
    } else {
      alert("ISIKAN DENGAN MENGGUNAKAN ANGKA")
    }
  }

  const handleAlphabeticInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (value === "" || /^[a-zA-Z\s]+$/.test(value)) {
      setFormData({ ...formData, namaLengkap: value })
    } else {
      alert("ISIKAN DENGAN MENGGUNAKAN HURUF ALFABET SAJA")
    }
  }

  const handleDateInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setFormData({ ...formData, tanggalLahir: value })
  }

  const handleSubmit = () => {
    // Check if all fields are filled
    if (!formData.nik || !formData.namaLengkap || !formData.tanggalLahir || !selectedGender || !formData.beratBadan || !formData.tinggiBadan) {
      alert("HARAP LENGKAPI SEMUA DATA ANAK!")
      return
    }

    // Show success SVG
    setShowSuccess(true)

    // Navigate to dashboard after 2 seconds
    setTimeout(() => {
      router.push("/dashboard-ortu")
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-yellow-50 flex items-center justify-center p-4">
      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 shadow-2xl">
            <Image
              src="/images/success-add.svg"
              alt="Success"
              width={300}
              height={300}
              className="w-80 h-80"
            />
          </div>
        </div>
      )}
      <div className="w-full max-w-md">
        <Card className="bg-white/90 backdrop-blur-sm shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-gray-900">Tambah Data Anak</CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            <form className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="nik" className="text-sm font-medium text-gray-700">
                  NIK<span className="text-red-500">*</span>
                </Label>
                <Input
                  id="nik"
                  placeholder="NIK 16 digit"
                  value={formData.nik}
                  onChange={(e) => handleNumericInput(e, "nik")}
                  maxLength={16}
                  className="w-full bg-white/80 text-black placeholder:text-gray-500"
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
                  onChange={handleAlphabeticInput}
                  className="w-full bg-white/80 text-black placeholder:text-gray-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tanggalLahir" className="text-sm font-medium text-gray-700">
                  Tanggal Lahir<span className="text-red-500">*</span>
                </Label>
                  <Input
                    id="tanggalLahir"
                    type="date"
                    value={formData.tanggalLahir}
                    onChange={handleDateInput}
                  className="w-full bg-white/80 text-black placeholder:text-gray-500"
                  />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">
                  Jenis Kelamin<span className="text-red-500">*</span>
                </Label>
                <div className="flex items-start gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedGender("laki-laki")}
                    className={`w-[93px] h-[100px] rounded-lg border-2 transition-all duration-300 p-0 overflow-hidden flex flex-col items-center justify-center pt-2 hover:shadow-lg hover:scale-105 ${
                      selectedGender === "laki-laki" ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-blue-300 hover:bg-blue-50"
                    }`}
                  >
                    <Image
                      src="/images/anak-lk.svg"
                      alt="Laki-laki"
                      width={62}
                      height={62}
                      className={`transition-opacity duration-300 ${selectedGender === "laki-laki" ? "" : "opacity-60"}`}
                    />
                    <span className="block text-[13px] font-medium text-gray-900 mt-0.5 text-center">Laki-laki</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedGender("perempuan")}
                    className={`w-[93px] h-[100px] rounded-lg border-2 transition-all duration-300 p-0 overflow-hidden flex flex-col items-center justify-center pt-2 hover:shadow-lg hover:scale-105 ${
                      selectedGender === "perempuan" ? "border-pink-500 bg-pink-50" : "border-gray-200 hover:border-pink-300 hover:bg-pink-50"
                    }`}
                  >
                    <Image
                      src="/images/anak-pr.svg"
                      alt="Perempuan"
                      width={62}
                      height={62}
                      className={`transition-opacity duration-300 ${selectedGender === "perempuan" ? "" : "opacity-60"}`}
                    />
                    <span className="block text-[13px] font-medium text-gray-900 mt-0.5 text-center">Perempuan</span>
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="beratBadan" className="text-sm font-medium text-gray-700">
                  Berat Badan<span className="text-red-500">*</span>
                </Label>
                <Input
                  id="beratBadan"
                  placeholder="Berat (kg)"
                  value={formData.beratBadan}
                  onChange={(e) => handleNumericInput(e, "beratBadan")}
                  className="w-full bg-white/80 text-black placeholder:text-gray-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tinggiBadan" className="text-sm font-medium text-gray-700">
                  Tinggi Badan<span className="text-red-500">*</span>
                </Label>
                <Input
                  id="tinggiBadan"
                  placeholder="Tinggi (cm)"
                  value={formData.tinggiBadan}
                  onChange={(e) => handleNumericInput(e, "tinggiBadan")}
                  className="w-full bg-white/80 text-black placeholder:text-gray-500"
                />
              </div>

              <Button 
                type="button"
                onClick={handleSubmit}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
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
