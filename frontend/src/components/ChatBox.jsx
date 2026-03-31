import React from 'react'

function ChatBox({ messages, messagesEndRef }) {
  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-4 bg-gradient-to-br from-transparent to-purple-50">
      {messages.length === 0 ? (
        <div className="h-full flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">💕</div>
            <p className="text-gray-500 text-lg">Start a conversation with Urvashi...</p>
          </div>
        </div>
      ) : (
        messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs md:max-w-md lg:max-w-lg xl:max-w-xl px-4 py-3 rounded-lg shadow-md transform transition-all duration-300 ${
                msg.sender === 'user'
                  ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-br-none'
                  : 'bg-white text-gray-800 border border-pink-200 rounded-bl-none shadow-lg'
              }`}
            >
              <p className="text-sm md:text-base leading-relaxed break-words">{msg.text}</p>
              <div
                className={`text-xs mt-1 ${
                  msg.sender === 'user' ? 'text-pink-100' : 'text-gray-400'
                }`}
              >
                {msg.timestamp?.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </div>
            </div>
          </div>
        ))
      )}
      <div ref={messagesEndRef} />
    </div>
  )
}

export default ChatBox
