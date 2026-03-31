import React, { useState } from 'react'

function EmojiPicker({ onEmojiSelect }) {
  const [isOpen, setIsOpen] = useState(false)

  const emojis = [
    '❤️', '💕', '💖', '💗', '💝', '😍', '😘', '😚', '😙', '🥰',
    '😊', '😌', '😏', '😈', '🔥', '✨', '💫', '⭐', '🌹', '💋',
    '👅', '🎀', '💐', '💞', '💘', '👰', '🤵', '💑', '👫', '🌹',
    '😢', '😭', '😔', '🥺', '😞', '😤', '😠', '😡', '🤬', '🚀',
    '🎉', '🎊', '🎈', '🎁', '🌙', '⚡', '🌊', '🔔', '💌', '📱'
  ]

  const handleEmojiClick = (emoji) => {
    onEmojiSelect(emoji)
    setIsOpen(false)
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="text-2xl hover:scale-110 transition-transform duration-200 p-2"
        title="Add emoji"
      >
        😊
      </button>

      {isOpen && (
        <div className="absolute bottom-full right-0 mb-2 bg-white rounded-lg shadow-xl border border-gray-200 p-3 z-50 w-80">
          <div className="grid grid-cols-10 gap-2">
            {emojis.map((emoji, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleEmojiClick(emoji)}
                className="text-2xl hover:bg-gray-100 rounded p-1 transition-colors duration-200 cursor-pointer"
                title={emoji}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default EmojiPicker
