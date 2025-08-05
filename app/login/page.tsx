"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, UserPlus } from "lucide-react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      window.alert("Harap isi email dan password.")
      return
    }
    // lanjutkan proses login di sini
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-yellow-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
          <CardContent className="p-0">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Login Section */}
              <div className="p-8">
                <CardHeader className="px-0 pt-0 text-center">
                  <CardTitle className="text-2xl font-bold text-gray-900">Login</CardTitle>
                </CardHeader>

                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="email@example.co"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-transparent border-gray-300 text-black"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                      Password
                    </Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-transparent border-gray-300 text-black"
                    />
                  </div>

                  <div className="text-right -mt-2">
                    <Link href="/forgot-password" className="text-sm text-blue-600 hover:text-blue-700">
                      Forgot Password?
                    </Link>
                  </div>

                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg">Login</Button>
                </form>
              </div>

              {/* Register Section */}
              <div className="p-8 flex flex-col justify-center">
                <div className="text-center space-y-6">
                  <h3 className="text-xl font-semibold text-gray-900">Daftar Akun Baru</h3>

                  <div className="space-y-4">
                    <Button
                      className="flex items-center space-x-3 w-full min-h-[88px] p-4 bg-white rounded-lg border border-blue-200 cursor-pointer hover:bg-blue-50 transition text-left justify-start"
                      onClick={() => window.location.href = "/register-ortu"}
                    >
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Users className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="text-left">
                        <div className="font-medium text-gray-900">Orang Tua</div>
                        <div className="text-sm text-gray-600">Klik di sini jika anda merupakan orang tua</div>
                      </div>
                    </Button>

                    <Button
                      className="flex items-center space-x-3 w-full min-h-[88px] p-4 bg-white rounded-lg border border-blue-200 cursor-pointer hover:bg-blue-50 transition text-left justify-start"
                      onClick={() => window.location.href = "/register-medis"}
                    >
                      <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
                        <UserPlus className="w-5 h-5 text-pink-600" />
                      </div>
                      <div className="text-left">
                        <div className="font-medium text-gray-900">Petugas Medis</div>
                        <div className="text-sm text-gray-600">Klik di sini jika anda merupakan petugas medis</div>
                      </div>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
