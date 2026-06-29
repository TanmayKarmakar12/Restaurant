import React from 'react'
import test1 from '../assets/avatars/1.png';
import test2 from '../assets/avatars/2.png';
import test3 from '../assets/avatars/3.png';
import test4 from '../assets/avatars/4.png';
import test5 from '../assets/avatars/5.png';
import test6 from '../assets/avatars/6.png';
import test7 from '../assets/avatars/7.png';
import test8 from '../assets/avatars/8.png';
import test9 from '../assets/avatars/9.png';
import test10 from '../assets/avatars/10.png';
import test11 from '../assets/avatars/11.png';
import test12 from '../assets/avatars/12.png';
import { IoIosStar } from "react-icons/io";
import { FaArrowRight } from "react-icons/fa";
import pizz from '../assets/pizza.png';

const Testimonial = () => {

    const testi = [
        {image: test1, name: 'Lindsey Saris', title:'Travel Chef Reviewer', desc: '“Takahiros sushi is pure perfection. So fresh, delicate, and beautifully presented — a five-star experience.”'},
        {image: test2, name: 'Alexandra Lee', title:'Master Chief Judge', desc: '“The ambiance is amazing, and the food is even better! The grilled salmon was perfectly cooked. A must-try place!'},
        {image: test3, name: 'Jason Wu', title:'Food Blogger', desc: 'The service was exceptional. From the moment we walked in, the staff made us feel like family.'},
        {image: test4, name: 'Smith', title:'Food Blogger', desc: 'The service was exceptional. From the moment we walked in, the staff made us feel like family.'},
        {image: test5, name: 'Johnson', title:'Food Blogger', desc: 'The service was exceptional. From the moment we walked in, the staff made us feel like family.'},
        {image: test6, name: 'Phil Salt', title:'Food Blogger', desc: 'The service was exceptional. From the moment we walked in, the staff made us feel like family.'},
        {image: test7, name: 'Jasmin', title:'Food Blogger', desc: 'The service was exceptional. From the moment we walked in, the staff made us feel like family.'},
        {image: test8, name: 'Jason Wu', title:'Food Blogger', desc: 'The service was exceptional. From the moment we walked in, the staff made us feel like family.'},
        {image: test9, name: 'Jason Wu', title:'Food Blogger', desc: 'The service was exceptional. From the moment we walked in, the staff made us feel like family.'},
        {image: test10, name: 'Jason Wu', title:'Food Blogger', desc: 'The service was exceptional. From the moment we walked in, the staff made us feel like family.'},
        {image: test11, name: 'Jason Wu', title:'Food Blogger', desc: 'The service was exceptional. From the moment we walked in, the staff made us feel like family.'},
        {image: test12, name: 'Jason Wu', title:'Food Blogger', desc: 'The service was exceptional. From the moment we walked in, the staff made us feel like family.'},
        
    ]

  return (
    <div className='grid grid-cols-1 items-center gap-6'>
        <div className='text-center mx-auto mt-5 md:mt-12'>
            <h1 className='font-bold text-2xl md:text-3xl lg:text-4xl tracking-tight text-[#3B3E4A]'>Customers Feedback</h1>
            <p className='text-[#6C6E7D] text-[22px] mt-4'>From career changes to dream jobs, here's how FlyonUI helped.</p>

        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-10 md:px-25 lg:px-35'>
            {testi.map((item, index)=>(
                <div key={index} 
                 className='my-4 mx-4 px-4 py-4 border border-solid border-gray-300 cursor-pointer hover:shadow-lg rounded-2xl overflow-hidden flex flex-col'>

                    <div className='flex items-start gap-2'>
                        <div>
                            <img src={item.image} className='w-20 h-20 rounded-full' alt="" />
                        </div>
                        <div>
                            <h3 className='text-gray-800 mt-2 text-2xl'>{item.name}</h3>
                            <p className='text-gray-600'>{item.title}</p>
                        </div>
                    </div>
                    <div className='flex ml-22 mb-4 gap-2 text-yellow-400 text-2xl'>
                        <IoIosStar />
                        <IoIosStar />
                        <IoIosStar />
                        <IoIosStar />
                        <IoIosStar />

                    </div>
                    <div>
                        <p>{item.desc}</p>
                    </div>
                 </div>
            ))}
            
        </div>

        


<div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center mx-4 md:mx-20 lg:mx-32 bg-linear-to-r from-violet-50 via-white to-rose-50 rounded-3xl overflow-hidden p-6 md:p-12">
  {/* Text Content */}
  <div className="flex flex-col justify-center order-2 md:order-1">
    <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl text-gray-900 leading-tight mb-4">
      Order Now & Satisfy Your Cravings
    </h1>
    <p className="text-gray-600 text-base md:text-lg lg:text-xl leading-relaxed">
      Let us bring the flavors you love straight to your door. From classic comfort dishes to chef-curated specials, every bite is made with care and delivered fresh. Skip the wait — your next favorite meal is just a click away.
    </p>

    <button className="mt-6 md:mt-8 flex items-center bg-[#6941F7] text-white px-6 py-3 cursor-pointer hover:bg-black transition-all rounded-xl font-medium text-sm md:text-base group w-fit shadow-md hover:shadow-lg">
      <span>Read More</span>
      <FaArrowRight className="group-hover:translate-x-1 transition-transform text-xs ml-2" />
    </button>
  </div>

  {/* Image Container */}
  <div className="w-full h-full min-h-62.5 md:min-h-87.5 flex items-center justify-center order-1 md:order-2">
    <img 
      src={pizz} 
      className="w-full h-full object-cover rounded-2xl md:rounded-none" 
      alt="Delicious Pizza" 
    />
  </div>
</div>
      
    </div>
  )
}

export default Testimonial
