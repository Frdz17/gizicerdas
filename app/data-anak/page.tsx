"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Eye, ChevronLeft, ChevronRight, X } from "lucide-react"
import Image from "next/image"

const childrenData = [
  {
    id: "13543",
    nama: "Yusuf Habibi",
    tanggalLahir: "31 April 2025",
    usia: "0t 3b 14h",
    gender: "Laki-laki",
    tanggalUpdate: "18 Juli 2025",
    berat: "5.6",
    tinggi: "58",
    status: "Gizi Normal",
    kelurahan: "Pabelan",
  },
]
export default function DataAnakPage() {
  const [selectedChild, setSelectedChild] = useState<any>(null)
  const [showModal, setShowModal] = useState(false)


  const handleViewDetails = (child: any) => {
    setSelectedChild(child)
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setSelectedChild(null)
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      {/* Modal */}
      {showModal && selectedChild && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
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
            
            <div className="grid grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500 mb-1">ID</p>
                  <p className="font-semibold text-gray-900">{selectedChild.id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Nama</p>
                  <p className="font-semibold text-gray-900">{selectedChild.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Tanggal Lahir</p>
                  <p className="font-semibold text-gray-900">{selectedChild.date_of_birth}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Jenis Kelamin</p>
                  <p className="font-semibold text-gray-900">{selectedChild.gender}</p>
                </div>
              </div>
              
              {/* Right Column */}
              <div className="space-y-4">
                <div>
                <p className="text-sm text-gray-500 mb-1">Kelurahan</p>
                  <p className="font-semibold text-gray-900">{selectedChild.kelurahan}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Tanggal Update</p>
                  <p className="font-semibold text-gray-900">{selectedChild.tanggalUpdate}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Berat Badan</p>
                  <p className="font-semibold text-gray-900">{selectedChild.berat} kg</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Tinggi Badan</p>
                  <p className="font-semibold text-gray-900">{selectedChild.tinggi} cm</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Status</p>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    {selectedChild.status}
                  </Badge>
                </div>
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
              <h1 className="text-2xl font-bold text-blue-600">Data Anak</h1>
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

        <div className="p-6 pt-24">
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Data Anak Terdaftar dalam Sistem</h2>
              <p className="text-gray-600 mb-6">Analisis mendalam kualitas gizi anak di wilayah kerja Anda</p>

              <div className="flex items-center space-x-4">
                <Select defaultValue="status">
                  <SelectTrigger className="w-48 bg-white text-black border border-gray-300">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="status">Status</SelectItem>
                    <SelectItem value="normal">Gizi Normal</SelectItem>
                    <SelectItem value="buruk">Gizi Buruk</SelectItem>
                  </SelectContent>
                </Select>

                <Select defaultValue="usia">
                  <SelectTrigger className="w-48 bg-white text-black border border-gray-300">
                    <SelectValue placeholder="Usia" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="usia">Usia</SelectItem>
                    <SelectItem value="0-1">0-1 Tahun</SelectItem>
                    <SelectItem value="1-2">1-2 Tahun</SelectItem>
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
                <TableHead>ID Anak</TableHead>
                  <TableRow>
                    <TableHead>Usia</TableHead>
                    <TableHead>Gender</TableHead>
                    <TableHead>Tanggal Update</TableHead>
                    <TableHead>Berat (kg)</TableHead>
                    <TableHead>Tinggi (cm)</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Kelurahan</TableHead>
                    <TableHead>Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {childrenData.map((child) => (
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
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          {child.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{child.kelurahan}</TableCell>
                      <TableCell>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleViewDetails(child)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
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
                <Button variant="outline" size="sm" className="bg-blue-600 text-white">
                  1
                </Button>
                <Button variant="outline" size="sm" className="bg-white text-black border border-gray-300">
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
