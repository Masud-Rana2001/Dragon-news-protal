import React from 'react'

function MyContainer({children ,className}) {
  return (
    <div className="bg-base-200">
    <div className={` px-3  container mx-auto py-10 space-y-5 ${className}`}>
      {children}
      </div>
    </div>
  )
}

export default MyContainer