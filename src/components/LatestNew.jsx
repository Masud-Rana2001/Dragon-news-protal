import React from 'react'
import Marquee from "react-fast-marquee";
function LatestNew() {
  return (
    <div className="flex gap-4 bg-base-300 p-3">
      <p className="bg-secondary text-white px-5 py-2">Latest</p>
      <Marquee pauseOnHover={true} className="font-semibold">
        Match Highlights: Germany vs Spain — as it happened   !   Match Highlights: Germany vs Spain as...
      </Marquee>    
    </div>
  )
}

export default LatestNew