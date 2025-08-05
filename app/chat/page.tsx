"use client"

import { useState, useRef, useEffect, useLayoutEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Menu, Edit3 } from "lucide-react"
import Image from "next/image"

export default function ChatPage() {
  const [message, setMessage] = useState("")
  const [isHovered, setIsHovered] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const [messages, setMessages] = useState<Array<{text: string, isUser: boolean}>>([])
  const [isTyping, setIsTyping] = useState(false)
  const chatContainerRef = useRef<HTMLDivElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    requestAnimationFrame(() => {
      if (messagesEndRef.current) {
        messagesEndRef.current.scrollIntoView({ 
          behavior: 'smooth',
          block: 'end',
          inline: 'nearest'
        })
      }
      
      // Fallback: scroll container to bottom
      if (chatContainerRef.current) {
        chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight
      }
    })
  }

  const startNewChat = () => {
    setMessages([])
    setMessage("")
    setIsTyping(false)
  }

  // Auto-scroll to bottom when messages change
  useLayoutEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Left Sidebar - Fixed Position */}
      <div 
        className={`bg-white flex flex-col py-4 transition-all duration-300 ease-in-out ${
          isHovered || isExpanded ? 'w-64' : 'w-16'
        } shadow-sm fixed left-0 top-0 bottom-0 z-30`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => !isExpanded && setIsHovered(false)}
      >
        <div className="flex flex-col space-y-2 px-2">
          {/* Menu Button */}
          <Button 
            variant="ghost" 
            className="h-12 justify-start px-4 hover:bg-gray-100 transition-all duration-300"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <Menu className="w-5 h-5 text-gray-600 flex-shrink-0" style={{ fill: 'currentColor' }} />
            <span className={`ml-3 text-gray-700 transition-all duration-300 ${
              isHovered || isExpanded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
            } whitespace-nowrap overflow-hidden`}>
              Menu
            </span>
          </Button>

          {/* New Chat Button */}
          <Button 
            variant="ghost" 
            className="h-12 justify-start px-4 hover:bg-gray-100 transition-all duration-300"
            onClick={startNewChat}
          >
            <Edit3 className="w-5 h-5 text-gray-600 flex-shrink-0" style={{ fill: 'currentColor' }} />
            <span className={`ml-3 text-gray-700 transition-all duration-300 ${
              isHovered || isExpanded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
            } whitespace-nowrap overflow-hidden`}>
              Chat Baru
            </span>
          </Button>
        </div>

        {/* Chat History Section (appears when expanded) */}
        <div className={`flex-1 mt-6 px-2 transition-all duration-300 ${
          isHovered || isExpanded ? 'opacity-100' : 'opacity-0'
        }`}>
          {(isHovered || isExpanded) && (
            <div className="space-y-2">
              <div className="text-xs text-gray-500 px-2 mb-2">Riwayat Chat</div>
              <Button variant="ghost" className="w-full h-10 justify-start px-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-700">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3 flex-shrink-0"></div>
                <span className="truncate">Tips nutrisi hari ini</span>
              </Button>
              <Button variant="ghost" className="w-full h-10 justify-start px-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-700">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 flex-shrink-0"></div>
                <span className="truncate">Menu makanan sehat</span>
              </Button>
              <Button variant="ghost" className="w-full h-10 justify-start px-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-700">
                <div className="w-2 h-2 bg-purple-500 rounded-full mr-3 flex-shrink-0"></div>
                <span className="truncate">Kalori harian</span>
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col" style={{ marginLeft: isHovered || isExpanded ? '256px' : '64px' }}>
        {/* Fixed Header */}
        <header className="px-6 py-4 bg-gray-100 border-b border-gray-200 fixed top-0 right-0 z-20" style={{ left: isHovered || isExpanded ? '256px' : '64px' }}>
          <div className="text-2xl font-bold text-blue-600">GiziCerdas</div>
        </header>

        {/* Chat Content - Scrollable Area */}
        <div className="flex-1 overflow-y-auto pt-20 pb-24" ref={chatContainerRef}>
          <div className="p-4">
            {messages.length === 0 ? (
              <div className="flex items-center justify-center min-h-[50vh]">
                <div className="text-center">
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Halo, Nama
                  </h1>
                </div>
              </div>
            ) : (
              <div className="space-y-4 max-w-4xl mx-auto">
                {messages.map((msg, index) => (
                  <div key={index} className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}>
                    {msg.isUser ? (
                      <div className="max-w-xs lg:max-w-md px-4 py-2 rounded-lg bg-white text-gray-800">
                        {msg.text}
                      </div>
                    ) : (
                      <div className="flex items-start space-x-2 max-w-2xl">
                        <Image
                          src="/images/chatbot.svg"
                          alt="Bot"
                          width={32}
                          height={32}
                          className="w-8 h-8 flex-shrink-0 mt-1"
                        />
                        <div className="bg-white border border-gray-200 rounded-lg px-4 py-3 relative">
                          {/* Chat bubble tail */}
                          <div className="absolute left-0 top-3 transform -translate-x-1 w-0 h-0 border-l-0 border-r-7 border-b-7 border-t-7 border-l-transparent border-r-white border-b-transparent border-t-transparent"></div>
                          <div className="text-gray-800 text-sm leading-relaxed whitespace-pre-wrap">
                            {msg.text}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                
                {/* Bot Typing Indicator */}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-lg">
                      <Image
                        src="/images/chatbot.svg"
                        alt="Bot"
                        width={32}
                        height={32}
                        className="w-8 h-8"
                      />
                      <span className="text-gray-500 text-sm">Generate jawaban...</span>
                    </div>
                  </div>
                )}
                
                {/* Invisible div for auto-scroll target */}
                <div ref={messagesEndRef} style={{ height: '1px' }} />
              </div>
            )}
          </div>
        </div>

        {/* Fixed Chat Input */}
        <div className="fixed bottom-0 right-0 bg-gray-100 border-t border-gray-200 p-4 z-20" style={{ left: isHovered || isExpanded ? '256px' : '64px' }}>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <Input
                placeholder="Tanya Chatbot"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && message.trim()) {
                    setMessages([...messages, { text: message, isUser: true }])
                    setMessage("")
                    setIsTyping(true)
                    
                    // Simulate bot response after 2 seconds
                    setTimeout(() => {
                      setIsTyping(false)
                      setMessages(prev => [...prev, { 
                        text: `Apakah bayi 3 bulan boleh diberi MPASI?

Secara umum, organisasi kesehatan seperti World Health Organization (WHO) dan American Academy of Pediatrics (AAP) merekomendasikan pemberian Makanan Pendamping ASI (MPASI) dimulai sekitar usia 6 bulan.

Beberapa poin penting mengapa menunggu hingga 6 bulan:

• Kebutuhan Nutrisi: ASI atau susu formula masih mencukupi kebutuhan nutrisi bayi hingga usia 6 bulan. Setelah 6 bulan, MPASI menjadi penting untuk memenuhi kebutuhan nutrisi yang meningkat.

• Kesiapan Perkembangan: Bayi harus menunjukkan tanda-tanda siap menerima makanan padat, seperti:
  - Dapat mengangkat dan menahan kepala dengan baik
  - Dapat duduk dengan sedikit atau tanpa bantuan
  - Menunjukkan minat terhadap makanan
  - Refleks ekstrusi (mendorong makanan keluar dengan lidah) sudah berkurang

• Sistem Pencernaan yang Lebih Matang: Sistem pencernaan bayi sebelum 4 bulan masih belum matang. Pemberian MPASI terlalu dini dapat menyebabkan masalah seperti diare.

• Risiko Alergi: Pemberian makanan padat terlalu dini (sebelum 4 bulan) atau terlalu terlambat (setelah 6 bulan) dapat meningkatkan risiko alergi makanan dan penyakit celiac.`, 
                        isUser: false 
                      }])
                    }, 2000)
                  }
                }}
                className="w-full pr-12 py-4 rounded-full border-gray-300 bg-white shadow-sm text-black placeholder:text-gray-500 focus:outline-none focus:ring-0 focus:border-gray-300"
              />
              <div 
                className="absolute right-2 top-1/2 transform -translate-y-1/2 cursor-pointer"
                onClick={() => {
                  if (message.trim()) {
                    setMessages([...messages, { text: message, isUser: true }])
                    setMessage("")
                    setIsTyping(true)
                    
                    // Simulate bot response after 2 seconds
                    setTimeout(() => {
                      setIsTyping(false)
                      setMessages(prev => [...prev, { 
                        text: `Apakah bayi 3 bulan boleh diberi MPASI?

Secara umum, organisasi kesehatan seperti World Health Organization (WHO) dan American Academy of Pediatrics (AAP) merekomendasikan pemberian Makanan Pendamping ASI (MPASI) dimulai sekitar usia 6 bulan.

Beberapa poin penting mengapa menunggu hingga 6 bulan:

• Kebutuhan Nutrisi: ASI atau susu formula masih mencukupi kebutuhan nutrisi bayi hingga usia 6 bulan. Setelah 6 bulan, MPASI menjadi penting untuk memenuhi kebutuhan nutrisi yang meningkat.

• Kesiapan Perkembangan: Bayi harus menunjukkan tanda-tanda siap menerima makanan padat, seperti:
  - Dapat mengangkat dan menahan kepala dengan baik
  - Dapat duduk dengan sedikit atau tanpa bantuan
  - Menunjukkan minat terhadap makanan
  - Refleks ekstrusi (mendorong makanan keluar dengan lidah) sudah berkurang

• Sistem Pencernaan yang Lebih Matang: Sistem pencernaan bayi sebelum 4 bulan masih belum matang. Pemberian MPASI terlalu dini dapat menyebabkan masalah seperti diare.

• Risiko Alergi: Pemberian makanan padat terlalu dini (sebelum 4 bulan) atau terlalu terlambat (setelah 6 bulan) dapat meningkatkan risiko alergi makanan dan penyakit celiac.`, 
                        isUser: false 
                      }])
                    }, 2000)
                  }
                }}
              >
                <Image
                  src="/images/send.svg"
                  alt="Send"
                  width={20}
                  height={17}
                  className="w-5 h-5"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}