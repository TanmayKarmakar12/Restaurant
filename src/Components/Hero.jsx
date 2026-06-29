import React from 'react'
import { FaArrowRight } from "react-icons/fa";
import dish from '../assets/dishes-hero.png'

const Hero = () => {
  return (
    // Changed to 'flex-col' and added 'justify-center' / 'items-center' for proper centering
    <div id='hero' className='flex flex-col items-center justify-center text-center hero-bg py-10 md:py-20 lg:py-40 px-4 gap-6'>
        
        {/* Badge Section */}
        <div className='flex items-center gap-2 border border-solid border-gray-300 rounded-full px-4 py-1.5 text-sm font-medium text-gray-600 bg-gray-50'>
            <span>Serving Food Lovers Since 2016 ❤️</span>
        </div>

        {/* Text Content Section */}
        <div className='max-w-2xl mx-auto space-y-4'>
            <h1 className='font-bold text-3xl md:text-5xl lg:text-6xl tracking-tight text-[#3B3E4A] leading-tight'>
                Savor Every Bite.<br className='hidden md:block' /> Savor Every Moment.
            </h1>

            <p className='text-gray-600 text-base md:text-lg mx-auto leading-relaxed'>
                Welcome to a dining experience where flavor, freshness, and hospitality come together. 
                Whether it's your first visit or your hundredth, every plate is made to impress.
            </p>
        </div>
        
        
        <button className='flex items-center gap-2 bg-[#844AFF] text-white px-6 py-3 cursor-pointer hover:bg-black transition-all rounded shadow-md font-medium group mb-4 md:mb-10 lg:mb-20'>
            <span>Experience the Flavor</span>
            <FaArrowRight className='group-hover:translate-x-1 transition-transform' />
        </button>

        <img src={dish} className='w-full h-full' alt="" />
      
    </div>
  )
}

export default Hero