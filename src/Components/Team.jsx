import React from 'react'
import chef1 from '../assets/chef-1.png';
import chef2 from '../assets/chef-2.png';
import chef3 from '../assets/chef-3.png';
import chef4 from '../assets/chef-4.png';

const Team = () => {

    const team = [
        {image: chef1, name: 'Cheyenne Workman', title: 'Head Chef', desc: 'A visionary leader driving innovation and collaboration.'},
        {image: chef2, name: 'Corey Rosser', title: 'Kitchen Manager', desc: 'Leading teams to build smart, scalable solutions.'},
        {image: chef3, name: 'Marilyn Westervelt', title: 'Sous Chef', desc: 'Crafting intuitive and engaging user experiences.'},
        {image: chef4, name: 'Ryan Passaquindici Arcand', title: 'Culinary Director', desc: 'Bringing designs to life with seamless interfaces.'}
    ]
  return (
    <div id='team' className="w-full py-12 md:py-20 bg-white">
      {/* Header Container Section */}
      <div className="text-center max-w-3xl mx-auto px-4 mb-12 md:mb-16">
        <h1 className="font-bold text-3xl md:text-4xl tracking-tight text-[#3B3E4A]">
          Get to Know Our Amazing Team
        </h1>
        <p className="text-[#6C6E7D] text-base md:text-lg lg:text-xl mt-4 leading-relaxed">
          Meet the Passionate Experts Behind Our Success and Learn More About Their Roles.
        </p>
      </div>

      {/* Grid Layout Container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {team.map((item, index) => (
          <div 
            key={index} 
            className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between cursor-pointer"
          >
            <div>
              {/* Card Image Container (Light-Gray Framed Top Section matching image_b3ebaf.png) */}
              <div className="bg-[#F6F6F9] w-full pt-6 px-4 flex justify-center items-end aspect-4/3 sm:aspect-square md:aspect-4/3">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="max-h-full max-w-full object-contain object-bottom" 
                />
              </div>

              {/* Card Body Content */}
              <div className="p-5 md:p-6 flex flex-col">
                {/* Chef Name */}
                <h3 className="font-semibold text-lg md:text-xl text-[#2D313E] tracking-tight mb-3">
                  {item.name}
                </h3>
                
                {/* Clean Grey Horizontal Break Divider */}
                <hr className="border-gray-200 w-full mb-4" />

                {/* Job Title Designation */}
                <h4 className="text-[#6B7280] font-medium text-sm md:text-base mb-1">
                  {item.title}
                </h4>

                {/* Short Biography Context */}
                <p className="text-[#6C6E7D] text-sm md:text-base leading-relaxed font-normal">
                  {item.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Team
