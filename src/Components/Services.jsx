import React from 'react'
import { FaArrowRight } from "react-icons/fa";
import blog1 from '../assets/free-blog-1.png';
import blog2 from '../assets/free-blog-2.png';
import blog3 from '../assets/free-blog-3.png';

const Services = () => {

    const blog = [
        {name: 'blog1', image: blog1, title: 'Buffet Service', 
            desc: 'Navigate effortlessly with our intuitive design, optimized for all devices. Enjoy a seamless experience whether you are on a computer or mobile device.'},

            {name: 'blog2', image: blog2, title: 'Food delivery', 
            desc: 'Enjoy a safe shopping experience with multiple payment options and SSL encryption. Your personal and financial information is always protected.'},

            {name: 'blog3', image: blog3, title: 'Cafeteria', 
            desc: 'Find products quickly with advanced filters, sorting options, and suggestion. Save time and effortlessly locate exactly what you need with ease.'},
    ]

  return (
   <div id='services' className='w-full my-5'>
    {/* Header Section */}
    <div className='text-center max-w-3xl mx-auto px-4 mb-10'>
        <h1 className='font-bold text-2xl md:text-3xl lg:text-4xl tracking-tight text-[#3B3E4A] leading-tight'>
            Crafting Moments, Serving You
        </h1>
        <p className='text-[#6C6E7D] text-lg md:text-[22px] mt-4'>
            From unforgettable flavors to seamless service, we are here to make every meal feel special. 
            Whether you dine in, take out, or order online we have got your cravings covered.
        </p>
    </div>
    
    {/* Cards Grid Container - Fixed Responsive Padding */}
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 md:px-12 lg:px-24 xl:px-40 max-w-7xl mx-auto'>
        {/* Map happens here, creating a separate card for each item */}
        {blog.map((item, index) => (
            <div 
                key={index} 
                className='about-card border border-solid border-gray-300 cursor-pointer hover:shadow-lg rounded-2xl overflow-hidden flex flex-col bg-white'>
                
                {/* Image */}
                <img src={item.image} className='h-48 w-full object-cover' alt={item.title} />
                
                {/* Card Content */}
                <div className='p-5 flex flex-col grow justify-between'>
                    <div>
                        <h3 className='text-xl font-semibold mb-2 text-gray-700'>{item.title}</h3>
                        <p className='text-gray-600 text-base leading-relaxed'>{item.desc}</p>
                    </div>

                    <button className='mt-6 flex items-center bg-[#6941F7] text-white px-5 py-2.5 cursor-pointer hover:bg-black transition-all rounded font-medium text-sm group w-fit'>
                        <span>Read More</span>
                        <FaArrowRight className='group-hover:translate-x-1 transition-transform text-xs ml-2' />
                    </button>
                </div>
            </div>
        ))}
    </div>
</div>
  )
}

export default Services
