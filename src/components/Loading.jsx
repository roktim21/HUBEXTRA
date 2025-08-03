import React from 'react'

const LoadingSpinner = () => {
  return (
    <div class="flex items-center justify-center h-screen">
      <div class="w-12 h-12 border-4 border-[#D4A373] border-t-[#8B2C2C] rounded-full animate-spin"></div>
    </div>
  )
}

export default LoadingSpinner
