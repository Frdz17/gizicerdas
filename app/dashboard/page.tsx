"use client"

import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TrendingUp, AlertTriangle, Activity } from "lucide-react"
import Image from "next/image"
import { useState, useEffect, useRef } from "react"

export default function DashboardPage() {
  const [showNotifications, setShowNotifications] = useState(false)
  const notificationRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false)
      }
    }

    if (showNotifications) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showNotifications])

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 ml-64">
        {/* Header */}
        <header className="fixed top-0 right-0 left-64 bg-white border-b border-gray-200 px-6 py-4 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-blue-600">Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4 relative" ref={notificationRef}>
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="hover:bg-gray-100 rounded-full transition-colors duration-200"
              >
                <Image
                  src="/images/notify.svg"
                  alt="Notifications"
                  width={40}
                  height={40}
                  className="w-10 h-10 cursor-pointer"
                />
              </button>
              
              {/* Notification Dropdown */}
              {showNotifications && (
                <div className="absolute top-full right-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                  <div className="p-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900">Notifikasi</h3>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    <div className="p-4 border-b border-gray-100 hover:bg-gray-50">
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">5 anak beresiko stunting baru hari ini</p>
                          <p className="text-xs text-gray-500 mt-1">Segera lakukan tindak lanjut</p>
                          <p className="text-xs text-gray-400 mt-1">2 menit yang lalu</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-4 border-b border-gray-100 hover:bg-gray-50">
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">3 anak gizi buruk belum diintervensi</p>
                          <p className="text-xs text-gray-500 mt-1">Segera lakukan pemeriksaan</p>
                          <p className="text-xs text-gray-400 mt-1">15 menit yang lalu</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-4 border-b border-gray-100 hover:bg-gray-50">
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">7 anak mengalami kenaikan gizi ke status normal</p>
                          <p className="text-xs text-gray-400 mt-1">1 jam yang lalu</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-4 border-b border-gray-100 hover:bg-gray-50">
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">2 anak mengalami kelebihan gizi</p>
                          <p className="text-xs text-gray-500 mt-1">Segera lakukan tindak lanjut</p>
                          <p className="text-xs text-gray-400 mt-1">2 jam yang lalu</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 border-t border-gray-200">
                    <button 
                      onClick={() => setShowNotifications(false)}
                      className="w-full text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Tutup
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="p-6 pt-24">
          <div className="grid lg:grid-cols-4 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-3 space-y-6">
              {/* Controls */}
              <div className="bg-white rounded-lg p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Dashboard</h2>
                <div className="flex items-center space-x-4">
                  <Select defaultValue="kelurahan">
                    <SelectTrigger className="w-48 bg-white text-black border border-gray-300">
                      <SelectValue placeholder="Kelurahan" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kelurahan">Kelurahan</SelectItem>
                      <SelectItem value="pabelan">Pabelan</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select defaultValue="tahun">
                    <SelectTrigger className="w-48 bg-white text-black border border-gray-300">
                      <SelectValue placeholder="Tahun" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tahun">Tahun</SelectItem>
                      <SelectItem value="2025">2025</SelectItem>
                      <SelectItem value="2024">2024</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">Generate Laporan PDF</Button>

                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">Export CSV</Button>
                </div>
              </div>

              {/* Stats Cards */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Total Anak Terdaftar</p>
                        <p className="text-3xl font-bold text-gray-900">4,209</p>
                        <div className="mt-4 space-y-1">
                          <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                            <span className="text-sm text-gray-600">62% Normal</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                            <span className="text-sm text-gray-600">13% Beresiko</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 bg-blue-300 rounded-full"></div>
                            <span className="text-sm text-gray-600">25% Gizi Buruk</span>
                          </div>
                        </div>
                      </div>
                      <div className="w-24 h-24">
                        <div className="w-full h-full rounded-full border-8 border-blue-600 border-r-blue-300 border-b-blue-400"></div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-2 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <p className="text-sm text-gray-600 mb-1">Total Anak Terdaftar</p>
                      <p className="text-2xl font-bold text-gray-900">4,209</p>
                      <div className="w-full h-2 bg-green-200 rounded-full mt-2">
                        <div className="w-3/4 h-full bg-green-500 rounded-full"></div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <p className="text-sm text-gray-600 mb-1">Anak Gizi Normal</p>
                      <p className="text-2xl font-bold text-gray-900">2,609</p>
                      <div className="w-full h-2 bg-green-200 rounded-full mt-2">
                        <div className="w-2/3 h-full bg-green-500 rounded-full"></div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <p className="text-sm text-gray-600 mb-1">Anak Gizi Buruk</p>
                      <p className="text-2xl font-bold text-gray-900">968</p>
                      <div className="w-full h-2 bg-red-200 rounded-full mt-2">
                        <div className="w-1/3 h-full bg-red-500 rounded-full"></div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <p className="text-sm text-gray-600 mb-1">Anak Berisiko Stunting</p>
                      <p className="text-2xl font-bold text-gray-900">547</p>
                      <div className="w-full h-2 bg-yellow-200 rounded-full mt-2">
                        <div className="w-1/4 h-full bg-yellow-500 rounded-full"></div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Charts */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Grafik Tren Stunting di Wilayah Anda</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                      <div className="text-center text-gray-500">
                        <TrendingUp className="w-12 h-12 mx-auto mb-2" />
                        <p>Chart Placeholder</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-center space-x-6 mt-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                        <span className="text-sm text-gray-600">Stunting Aktif</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                        <span className="text-sm text-gray-600">Risiko Stunting</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Kualitas Gizi Berdasarkan Usia</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                      <div className="text-center text-gray-500">
                        <Activity className="w-12 h-12 mx-auto mb-2" />
                        <p>Chart Placeholder</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-center space-x-6 mt-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <span className="text-sm text-gray-600">Gizi Buruk</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <span className="text-sm text-gray-600">Risiko Stunting</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="text-sm text-gray-600">Gizi Normal</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Notifications Sidebar */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Penting</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-medium text-gray-900">5 anak beresiko stunting baru hari ini.</p>
                      <p className="text-gray-600">Segera lakukan tindak lanjut</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-medium text-gray-900">3 anak gizi buruk belum diintervensi.</p>
                      <p className="text-gray-600">Segera lakukan pemeriksaan</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-medium text-gray-900">7 anak mengalami kenaikan gizi ke status gizi normal</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-medium text-gray-900">2 anak mengalami kelebihan gizi.</p>
                      <p className="text-gray-600">Segera lakukan tindak lanjut</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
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