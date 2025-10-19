import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';
function FindOnUs() {
  return (
     <div className='my-10'>
        <h2 className="text-xl font-semibold my-3">Find Us On</h2>

        <div className="join join-vertical w-full">
          
           <button className="btn join-item bg-white justify-start  "><FaFacebook  size={20 }/> Facebook</button>
           <button className="btn join-item bg-white justify-start "><FaTwitter  size={20 }/> Twitter</button>
          <button className="btn p-4 join-item bg-white justify-start  "><FaInstagram size={20 } /> Insragram</button>
        </div>

      </div>
  )
}

export default FindOnUs