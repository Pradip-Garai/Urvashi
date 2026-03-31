import React, { useState } from 'react'
import EmojiPicker from './EmojiPicker'

function InputArea({ onSendMessage, disabled }) {
  const [inputValue, setInputValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSendMessage(inputValue)
    setInputValue('')
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  const handleEmojiSelect = (emoji) => {
    setInputValue(prev => prev + emoji)
  }

  return (
    <div className="bg-white border-t-2 border-pink-200 p-4 md:p-6 shadow-lg">
      <form onSubmit={handleSubmit} className="flex gap-2 md:gap-3 items-center">
        <EmojiPicker onEmojiSelect={handleEmojiSelect} />
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type something sweet... 💕"
          disabled={disabled}
          className="flex-1 px-4 md:px-6 py-3 border-2 border-gray-200 rounded-full focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed bg-gray-50 placeholder-gray-400"
        />
        <button
          type="submit"
          disabled={disabled || !inputValue.trim()}
          className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-6 md:px-8 py-3 rounded-full font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 flex items-center gap-2"
        >
          <span className="hidden md:inline">Send</span>
          <span className="md:hidden">➤</span>
          <span className="text-lg">💫</span>
        </button>
      </form>
    </div>
  )
}

export default InputArea
