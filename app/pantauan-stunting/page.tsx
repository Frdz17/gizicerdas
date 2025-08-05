"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Eye, ChevronLeft, ChevronRight, Check, X, Save } from "lucide-react"
import Image from "next/image"

const initialStuntingData = [
  {
    id: "13453",
    nama: "Ahmad Fadillah",
    tanggalLahir: "15 Desember 2023",
    usia: "1t 7b 5h",
    gender: "Laki-laki",
    tanggalUpdate: "11 Juli 2025",
    berat: "4.8",
    tinggi: "56",
    statusKunjungan: "Sudah",
    followUp: "18 Juli 2025",
    kelurahan: "Pabelan",
    catatan: "Orang tua sudah menerapkan menu makanan sesuai rekomendasi",
  },
  {
    id: "13454",
    nama: "Siti Nurhaliza",
    tanggalLahir: "20 Januari 2024",
    usia: "1t 7b 5h",
    gender: "Perempuan",
    tanggalUpdate: "11 Juli 2025",
    berat: "4.8",
    tinggi: "56",
    statusKunjungan: "Belum",
    followUp: "",
    kelurahan: "Pabelan",
    catatan: "",
  },
]

export default function PantauanStuntingPage() {
  const [stuntingData, setStuntingData] = useState(initialStuntingData)
  const [selectedChild, setSelectedChild] = useState<any>(null)
  const [showModal, setShowModal] = useState(false)
  const [showNotesModal, setShowNotesModal] = useState(false)
  const [selectedChildForNotes, setSelectedChildForNotes] = useState<any>(null)
  const [notesText, setNotesText] = useState("")

  const handleStatusChange = (child: any) => {
    setSelectedChildForNotes(child)
    setShowNotesModal(true)
  }

  const handleSaveNotes = () => {
    if (selectedChildForNotes) {
      // Get current date in Indonesian format
      const today = new Date()
      const options: Intl.DateTimeFormatOptions = { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
      }
      const currentDate = today.toLocaleDateString('id-ID', options)
      
      setStuntingData(prevData => 
        prevData.map(child => 
          child.id === selectedChildForNotes.id 
            ? { 
                ...child, 
                statusKunjungan: "Sudah", 
                catatan: notesText,
                followUp: currentDate
              }
            : child
        )
      )
      setShowNotesModal(false)
      setSelectedChildForNotes(null)
      setNotesText("")
    }
  }

  const handleViewDetails = (child: any) => {
    setSelectedChild(child)
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setSelectedChild(null)
  }

  const closeNotesModal = () => {
    setShowNotesModal(false)
    setSelectedChildForNotes(null)
    setNotesText("")
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      {/* Detail Modal */}
      {showModal && selectedChild && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Detail Anak</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={closeModal}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            
            <div className="overflow-y-auto max-h-[calc(90vh-120px)]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-4">
                  <div className="break-words">
                    <p className="text-sm text-gray-500 mb-1">ID</p>
                    <p className="font-semibold text-gray-900">{selectedChild.id}</p>
                  </div>
                  <div className="break-words">
                    <p className="text-sm text-gray-500 mb-1">Nama</p>
                    <p className="font-semibold text-gray-900">{selectedChild.nama}</p>
                  </div>
                  <div className="break-words">
                    <p className="text-sm text-gray-500 mb-1">Tanggal Lahir</p>
                    <p className="font-semibold text-gray-900">{selectedChild.tanggalLahir}</p>
                  </div>
                  <div className="break-words">
                    <p className="text-sm text-gray-500 mb-1">Usia</p>
                    <p className="font-semibold text-gray-900">{selectedChild.usia}</p>
                  </div>
                  <div className="break-words">
                    <p className="text-sm text-gray-500 mb-1">Jenis Kelamin</p>
                    <p className="font-semibold text-gray-900">{selectedChild.gender}</p>
                  </div>
                  <div className="break-words">
                    <p className="text-sm text-gray-500 mb-1">Kelurahan</p>
                    <p className="font-semibold text-gray-900">{selectedChild.kelurahan}</p>
                  </div>
                </div>
                
                {/* Right Column */}
                <div className="space-y-4">
                  <div className="break-words">
                    <p className="text-sm text-gray-500 mb-1">Tanggal Update</p>
                    <p className="font-semibold text-gray-900">{selectedChild.tanggalUpdate}</p>
                  </div>
                  <div className="break-words">
                    <p className="text-sm text-gray-500 mb-1">Berat Badan</p>
                    <p className="font-semibold text-gray-900">{selectedChild.berat} kg</p>
                  </div>
                  <div className="break-words">
                    <p className="text-sm text-gray-500 mb-1">Tinggi Badan</p>
                    <p className="font-semibold text-gray-900">{selectedChild.tinggi} cm</p>
                  </div>
                  <div className="break-words">
                    <p className="text-sm text-gray-500 mb-1">Status Kunjungan</p>
                    <Badge
                      variant="secondary"
                      className={
                        selectedChild.statusKunjungan === "Sudah"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }
                    >
                      {selectedChild.statusKunjungan}
                    </Badge>
                  </div>
                  {selectedChild.followUp && (
                    <div className="break-words">
                      <p className="text-sm text-gray-500 mb-1">Tanggal Follow Up</p>
                      <p className="font-semibold text-gray-900">{selectedChild.followUp}</p>
                    </div>
                  )}
                  {selectedChild.catatan && (
                    <div className="break-words">
                      <p className="text-sm text-gray-500 mb-1">Catatan</p>
                      <p className="font-semibold text-gray-900 leading-relaxed">{selectedChild.catatan}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Notes Modal */}
      {showNotesModal && selectedChildForNotes && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-blue-600">Catatan Kunjungan</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={closeNotesModal}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            
            <div className="overflow-y-auto max-h-[calc(90vh-120px)]">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Hasil Intervensi
                  </label>
                  <textarea
                    value={notesText}
                    onChange={(e) => setNotesText(e.target.value)}
                    placeholder="Hasil intervensi..."
                    className="w-full h-32 p-3 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 break-words transition-all duration-200"
                  />
                </div>
                
                <Button 
                  onClick={handleSaveNotes}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
                >
                  Simpan
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex-1 ml-64">
        {/* Header */}
        <header className="fixed top-0 right-0 left-64 bg-white border-b border-gray-200 px-6 py-4 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-blue-600">Pemantauan Stunting</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Image
                src="/images/notify.svg"
                alt="Notifications"
                width={40}
                height={40}
                className="w-10 h-10 cursor-pointer"
              />
            </div>
          </div>
        </header>

        <div className="p-6 pt-24 space-y-6">
          {/* Stats Cards */}
          <div className="grid md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Stunting Aktif</p>
                    <p className="text-3xl font-bold text-gray-900">968</p>
                  </div>
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <div className="w-6 h-6 bg-red-500 rounded"></div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Kelebihan Gizi</p>
                    <p className="text-3xl font-bold text-gray-900">968</p>
                  </div>
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <div className="w-6 h-6 bg-red-500 rounded"></div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Risiko Stunting Baru</p>
                    <p className="text-3xl font-bold text-gray-900">968</p>
                  </div>
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <div className="w-6 h-6 bg-yellow-500 rounded"></div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Kenaikan Gizi</p>
                    <p className="text-3xl font-bold text-gray-900">968</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <div className="w-6 h-6 bg-green-500 rounded"></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Data Table */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Daftar Anak dalam Pemantauan Stunting</h2>

              <div className="flex items-center space-x-4">
                <Select defaultValue="status-intervensi">
                  <SelectTrigger className="w-48 bg-white text-black border border-gray-300">
                    <SelectValue placeholder="Status Intervensi" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="status-intervensi">Status Intervensi</SelectItem>
                    <SelectItem value="sudah">Sudah</SelectItem>
                    <SelectItem value="belum">Belum</SelectItem>
                  </SelectContent>
                </Select>

                <Select defaultValue="kelurahan">
                  <SelectTrigger className="w-48 bg-white text-black border border-gray-300">
                    <SelectValue placeholder="Kelurahan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="kelurahan">Kelurahan</SelectItem>
                    <SelectItem value="pabelan">Pabelan</SelectItem>
                  </SelectContent>
                </Select>

                <Button className="bg-blue-600 hover:bg-blue-700 text-white">Export CSV</Button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID Anak</TableHead>
                    <TableHead>Usia</TableHead>
                    <TableHead>Gender</TableHead>
                    <TableHead>Tanggal Update</TableHead>
                    <TableHead>Berat (kg)</TableHead>
                    <TableHead>Tinggi (cm)</TableHead>
                    <TableHead>Status Kunjungan</TableHead>
                    <TableHead>Follow Up</TableHead>
                    <TableHead>Kelurahan</TableHead>
                    <TableHead>Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {stuntingData.map((child) => (
                    <TableRow key={child.id}>
                      <TableCell className="font-medium">{child.id}</TableCell>
                      <TableCell>{child.usia}</TableCell>
                      <TableCell>
                        <span className="text-blue-600 font-medium">{child.gender}</span>
                      </TableCell>
                      <TableCell>{child.tanggalUpdate}</TableCell>
                      <TableCell>{child.berat}</TableCell>
                      <TableCell>{child.tinggi}</TableCell>
                      <TableCell>
                        <Badge
                          variant="secondary"
                          className={
                            child.statusKunjungan === "Sudah"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }
                        >
                          {child.statusKunjungan}
                        </Badge>
                      </TableCell>
                      <TableCell>{child.followUp}</TableCell>
                      <TableCell>{child.kelurahan}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleViewDetails(child)}
                          >
                          <Eye className="w-4 h-4" />
                        </Button>
                          {child.statusKunjungan === "Belum" && (
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleStatusChange(child)}
                              className="text-green-600 hover:text-green-700 hover:bg-green-50"
                              title="Tandai sebagai sudah dikunjungi"
                            >
                              <Check className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="p-4 border-t border-gray-200 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Result per page</span>
                <Select defaultValue="15">
                  <SelectTrigger className="w-20 bg-white text-black border border-gray-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">15</SelectItem>
                    <SelectItem value="25">25</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" className="bg-white text-black border border-gray-300">
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </Button>
                <Button variant="outline" size="sm" className="bg-white text-black border border-gray-300">
                  1
                </Button>
                <Button variant="outline" size="sm" className="bg-blue-600 text-white">
                  2
                </Button>
                <Button variant="outline" size="sm" className="bg-white text-black border border-gray-300">
                  3
                </Button>
                <Button variant="outline" size="sm" className="bg-white text-black border border-gray-300">
                  ...
                </Button>
                <Button variant="outline" size="sm" className="bg-white text-black border border-gray-300">
                  20
                </Button>
                <Button variant="outline" size="sm" className="bg-white text-black border border-gray-300">
                  Next
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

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
