// app/tambah-puskesmas/page.tsx
"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import { wilayahService } from "@/lib/wilayah"

interface WilayahData {
  id: string;
  name: string;
}

export default function TambahPuskesmasPage() {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    province: "",
    city: "",
    district: "",
    village: "",
    phone_number: ""
  })

  const [provinces, setProvinces] = useState<WilayahData[]>([])
  const [cities, setCities] = useState<WilayahData[]>([])
  const [districts, setDistricts] = useState<WilayahData[]>([])
  const [villages, setVillages] = useState<WilayahData[]>([])

  const router = useRouter()

  // Fetch provinces on mount
  // Update useEffect for provinces
  useEffect(() => {
    const fetchProvinces = async () => {
      try {
        const data = await wilayahService.fetchProvinces();
        if (data && data.length > 0) {
          setProvinces(data);
        } else {
          console.error("No provinces data received");
        }
      } catch (error) {
        console.error("Failed to fetch provinces:", error);
        window.alert("Gagal mengambil data provinsi. Silakan coba lagi.");
      }
    };
    fetchProvinces();
  }, []);
  // Fetch cities when province changes
  useEffect(() => {
    const fetchCities = async () => {
      if (formData.province) {
        try {
          const data = await wilayahService.fetchRegencies(formData.province)
          setCities(data)
        } catch (error) {
          console.error("Failed to fetch cities:", error)
        }
      }
    }
    fetchCities()
  }, [formData.province])

  // Fetch districts when city changes
  useEffect(() => {
    const fetchDistricts = async () => {
      if (formData.city) {
        try {
          const data = await wilayahService.fetchDistricts(formData.city)
          setDistricts(data)
        } catch (error) {
          console.error("Failed to fetch districts:", error)
        }
      }
    }
    fetchDistricts()
  }, [formData.city])

  // Fetch villages when district changes
  useEffect(() => {
    const fetchVillages = async () => {
      if (formData.district) {
        try {
          const data = await wilayahService.fetchVillages(formData.district)
          setVillages(data)
        } catch (error) {
          console.error("Failed to fetch villages:", error)
        }
      }
    }
    fetchVillages()
  }, [formData.district])

  const isFormValid = () => {
    return (
      formData.name.trim() !== "" &&
      formData.address.trim() !== "" &&
      formData.province !== "" && 
      formData.city !== "" &&
      formData.district !== "" &&
      formData.village !== "" &&
      formData.phone_number.trim() !== ""
    )
  }
  const getMissingFields = () => {
    const missingFields = []
    
    if (formData.name.trim() === "") missingFields.push("Nama Puskesmas")
    if (formData.address.trim() === "") missingFields.push("Alamat")
    if (formData.province === "") missingFields.push("Provinsi")
    if (formData.city === "") missingFields.push("Kota/Kabupaten")
    if (formData.district === "") missingFields.push("Kecamatan")
    if (formData.village === "") missingFields.push("Desa/Kelurahan")
    if (formData.phone_number.trim() === "") missingFields.push("Nomor Telepon")
    
    return missingFields
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!isFormValid()) {
      const missingFields = getMissingFields()
      window.alert(`Harap lengkapi data berikut:\n\n${missingFields.join('\n')}`)
      return
    }
  
    // Get the names from the selected IDs
    const province_name = provinces.find(p => p.id === formData.province)?.name
    const city_name = cities.find(c => c.id === formData.city)?.name
    const district_name = districts.find(d => d.id === formData.district)?.name
    const village_name = villages.find(v => v.id === formData.village)?.name
  
    try {
      // Match the puskesmas schema from schema.prisma
      const puskesmasData = {
        puskesmas_id: crypto.randomUUID(), // Generate unique ID
        name: formData.name,
        address: formData.address,
        province: province_name,
        city: city_name,
        district: district_name, 
        village: village_name,
        phone_number: formData.phone_number,
      }
  
      const response = await fetch('https://gizi-cerdas-api.vercel.app/api/puskesmas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(puskesmasData),
      })
  
      if (!response.ok) {
        throw new Error('Failed to add puskesmas')
      }
  
      router.push("/dashboard")
    } catch (error) {
      console.error('Error adding puskesmas:', error)
      window.alert("Terjadi kesalahan saat menambahkan puskesmas")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-yellow-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="bg-white/90 backdrop-blur-sm shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-gray-900">Tambah Puskesmas</CardTitle>
            <p className="text-sm text-gray-600 mt-1">Masukkan data puskesmas baru</p>
          </CardHeader>

          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-medium text-gray-700">
                  Nama Puskesmas<span className="text-red-500">*</span>
                </Label>
                <Input
                  id="name"
                  placeholder="Nama Puskesmas"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-transparent text-black placeholder:text-gray-400"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="address" className="text-sm font-medium text-gray-700">
                  Alamat<span className="text-red-500">*</span>
                </Label>
                <Input
                  id="address"
                  placeholder="Alamat lengkap"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full bg-transparent text-black placeholder:text-gray-400"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="province" className="text-sm font-medium text-gray-700">
                  Provinsi<span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.province}
                  onValueChange={(value) => setFormData({ ...formData, province: value, city: "", district: "", village: "" })}
                >
                  <SelectTrigger className="bg-white text-black">
                    <SelectValue placeholder="Pilih Provinsi" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-200">
                    {provinces.map((province) => (
                      <SelectItem 
                        key={province.id} 
                        value={province.id}
                        className="hover:bg-white text-black data-[state=checked]:bg-white data-[state=checked]:text-black"
                      >
                        {province.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="city" className="text-sm font-medium text-gray-700">
                  Kota/Kabupaten<span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.city}
                  onValueChange={(value) => setFormData({ ...formData, city: value, district: "", village: "" })}
                >
                  <SelectTrigger className="bg-white text-black" disabled={!formData.province}>
                    <SelectValue placeholder="Pilih Kota/Kabupaten" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-200">
                    {cities.map((city) => (
                      <SelectItem 
                        key={city.id} 
                        value={city.id}
                        className="hover:bg-white text-black data-[state=checked]:bg-white data-[state=checked]:text-black"
                      >
                        {city.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="district" className="text-sm font-medium text-gray-700">
                  Kecamatan<span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.district}
                  onValueChange={(value) => setFormData({ ...formData, district: value, village: "" })}
                >
                  <SelectTrigger className="bg-white text-black" disabled={!formData.city}>
                    <SelectValue placeholder="Pilih Kecamatan" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-200">
                    {districts.map((district) => (
                      <SelectItem 
                        key={district.id} 
                        value={district.id}
                        className="hover:bg-white text-black data-[state=checked]:bg-white data-[state=checked]:text-black"
                      >
                        {district.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="village" className="text-sm font-medium text-gray-700">
                  Desa/Kelurahan<span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.village}
                  onValueChange={(value) => setFormData({ ...formData, village: value })}
                >
                  <SelectTrigger className="bg-white text-black" disabled={!formData.district}>
                    <SelectValue placeholder="Pilih Desa/Kelurahan" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-200">
                    {villages.map((village) => (
                      <SelectItem 
                        key={village.id} 
                        value={village.id}
                        className="hover:bg-white text-black data-[state=checked]:bg-white data-[state=checked]:text-black"
                      >
                        {village.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone_number" className="text-sm font-medium text-gray-700">
                  Nomor Telepon<span className="text-red-500">*</span>
                </Label>
                <Input
                  id="phone_number"
                  type="tel"
                  placeholder="Nomor telepon"
                  value={formData.phone_number}
                  onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })}
                  className="w-full bg-transparent text-black placeholder:text-gray-400"
                />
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