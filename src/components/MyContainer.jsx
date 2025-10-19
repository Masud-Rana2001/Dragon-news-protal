import React from 'react'

function MyContainer({children ,className}) {
  return (
    <div className={`w-11/12 container mx-auto py-10 space-y-5 ${className}`}>
      {children}
    </div>
  )
}

export default MyContainer