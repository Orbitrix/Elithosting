import React from 'react'
import { assets } from '../assets/assets'

function Hero() {
  return (
    <div className='py-40 relative'>
        <div className='absolute inset-0 opacity-15'>
            <img className='object-center object-cover h-screen w-full' src={assets.gridImag} alt="" />
        </div>
        <div className='container mx-auto px-6'>
            <div className='flex flex-col md:flex-row items-center justify-center gap-6'>
                {/* left side */}
                <div className='w-full md:w-1/2'></div>

                {/* right side banner */}
                <div className='w-full md:w-1/2'>

                </div>
            </div>
        </div>
    </div>
  )
}

export default Hero