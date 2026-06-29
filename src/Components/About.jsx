import React from 'react'
import { FaArrowRight } from "react-icons/fa";
import aboutbg from '../assets/restaurant-about-us.png';

const About = () => {
  return (
    <div id='about' className='bg-[#F6F6FA] flex flex-col items-center justify-center text-center px-4 py-16 md:py-20'>

        {/* Text Container constrained to match image_5a28c8.png layout */}
        <div className='flex flex-col items-center mb-6'>
            <h1 className='font-bold text-2xl md:text-[28px] text-[#3B3E4A] tracking-tight mb-4'>
                About Us
            </h1>
            <p className='text-[#6C6E7D] font-normal leading-relaxed max-w-140'>
                Our achievement story stands as a powerful testament to teamwork and perseverance. 
                United, we have faced challenges, celebrated victories, and woven a narrative of growth 
                and success.
            </p>
        </div>
        
        {/* Button Component */}
        <button className='flex items-center gap-2 mb-2 md:mb-10 lg:mb-20 bg-[#6941F7] text-white px-5 py-2.5 cursor-pointer hover:bg-black transition-all rounded font-medium text-sm group'>
            <span>Read More</span>
            <FaArrowRight className='group-hover:translate-x-1 transition-transform text-xs' />
        </button>

        <img src={aboutbg} alt="" />
      
    </div>
  )
}

export default About