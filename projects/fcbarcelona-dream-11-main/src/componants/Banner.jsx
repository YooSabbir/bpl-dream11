import React from 'react'
import logo from '../assets/barcalogoo.png'

function Banner() {
  return (
    <div className="w-full px-3 md:w-11/12 md:mx-auto my-6 md:my-8">

      <div className="relative w-full min-h-[200px] md:min-h-[220px] rounded-xl md:rounded-2xl overflow-hidden flex flex-col items-center justify-center text-center bg-[#0d0d1a] px-4 md:px-8 py-10 md:py-14">

        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-black to-red-900/30"></div>
        <div className="relative z-10 flex flex-col items-center">
          <img src={logo} alt="" className="w-12 md:w-16 mb-3" />
          <span className="text-[10px] md:text-xs bg-gradient-to-r from-blue-700 to-red-700 text-white px-3 py-1 rounded-full mb-2">
            DREAM 11
          </span>
          <h1 className="text-white text-lg md:text-3xl font-bold leading-tight">
            Assemble Your Ultimate <br />
            <span className="text-yellow-400">FC Barcelona</span> Dream Team
          </h1>
          <p className="text-white/60 text-[10px] md:text-sm mt-2">
            Més Que Un Club · Beyond Boundaries
          </p>

          <button className="mt-4 md:mt-6 px-5 py-2 border-2 border-yellow-400 text-yellow-400 rounded hover:bg-yellow-400 hover:text-black transition">
            Claim Free Credit
          </button>

        </div>
      </div>

    </div>
  )
}

export default Banner