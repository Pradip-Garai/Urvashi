import React from 'react'
import urvashiImage from '../image.png'

function Avatar({ size = 'md' }) {
  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-32 h-32'
  }

  return (
    <div
      className={`${sizeClasses[size]} rounded-full overflow-hidden shadow-lg border-4 border-white transform transition-transform hover:scale-105`}
    >
      <img 
        src={urvashiImage} 
        alt="Urvashi" 
        className="w-full h-full object-cover"
      />
    </div>
  )
}

export default Avatar
