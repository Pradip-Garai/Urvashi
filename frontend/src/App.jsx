import React, { useState, useRef, useEffect } from 'react'
import axios from 'axios'
import ChatBox from './components/ChatBox'
import InputArea from './components/InputArea'
import Avatar from './components/Avatar'

function App() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hey Pradip! 😘 What's new with you? 💕",
      sender: 'urvashi',
      timestamp: new Date()
    }
  ])
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (message) => {
    if (!message.trim()) return

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: message,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setLoading(true)

    try {
      const response = await axios.post('https://urvashi-mu.vercel.app/urvashi/chat', {
        loveMessage: message
      })

      // Simulate typing delay (1-2 seconds) - show typing indicator
      await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000))

      // Add AI message instantly after delay
      const aiMessage = {
        id: messages.length + 2,
        text: response.data.message,
        sender: 'urvashi',
        timestamp: new Date()
      }

      setMessages(prev => [...prev, aiMessage])
    } catch (error) {
      console.error('Error sending message:', error)
      
      // Show delay before error message too
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const errorMessage = {
        id: messages.length + 2,
        text: "Sorry baby, something went wrong... 😢",
        sender: 'urvashi',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex h-full bg-gradient-to-br from-pink-50 to-purple-50">
      {/* Sidebar */}
      <div className="hidden md:flex w-64 bg-gradient-to-b from-pink-500 to-purple-600 flex-col p-6 shadow-xl">
        <div className="flex flex-col items-center mb-8">
          <Avatar size="lg" />
          <h1 className="text-3xl font-bold mb-2 text-white mt-4">💕 Urvashi</h1>
          <p className="text-pink-100 text-sm text-center">Your AI Companion</p>
        </div>

        <div className="mt-auto">
          <p className="text-pink-100 text-xs text-center">Always here for you ❤️</p>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-white md:bg-gradient-to-br md:from-pink-50 md:to-purple-50">
        {/* Header */}
        <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white p-4 md:p-6 shadow-lg">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Avatar size="sm" />
              <div>
                <h2 className="text-2xl md:text-3xl font-bold">💬 Chat with Urvashi</h2>
                <p className="text-pink-100 text-sm mt-1">Always online for you...</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 bg-white bg-opacity-20 px-4 py-2 rounded-full backdrop-blur-sm">
              <div className="w-3 h-3 bg-green-300 rounded-full animate-pulse"></div>
              <span className="text-sm">Online</span>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <ChatBox messages={messages} messagesEndRef={messagesEndRef} />

        {/* Loading Indicator */}
        {loading && (
          <div className="px-4 md:px-8 pb-4">
            <div className="flex items-center space-x-2">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
              <span className="text-sm text-gray-600">Urvashi is typing...</span>
            </div>
          </div>
        )}

        {/* Input Area */}
        <InputArea onSendMessage={handleSendMessage} disabled={loading} />
      </div>
    </div>
  )
}

export default App
