import React, { useState } from 'react';
import logo from '../assets/favicon/favicon.ico';

// Assuming you have your logo imported somewhere above
// import logo from './logo.png'; 

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav id='navbar' className='nav-bar bg-white sticky top-0 px-4 md:px-6 lg:px-10 z-50'>
            {/* Main Navbar Container */}
            <div className='flex justify-between items-center max-w-7xl mx-auto h-16'>
                
                {/* Logo Section */}
                <div className='flex items-center gap-2'>
                    <img src={logo} className='w-10 h-10' alt="Logo" />
                    <h2 className='font-semibold text-lg'>Restaurant</h2>
                </div>

                {/* Desktop Navigation Links */}
                <div className='hidden md:flex items-center'>
                    <ul className='flex items-center'>
                        <li className='px-5 hover:text-[#844AFF] transition-colors'><a href="#hero">Home</a></li>
                        <li className='px-5 hover:text-[#844AFF] transition-colors'><a href="#about">About Us</a></li>
                        <li className='px-5 hover:text-[#844AFF] transition-colors'><a href="#services">Services</a></li>
                        <li className='px-5 hover:text-[#844AFF] transition-colors'><a href="#team">Team</a></li>
                        <li className='px-5 hover:text-[#844AFF] transition-colors'><a href="#faqs">FAQS</a></li>
                    </ul>
                </div>

                {/* Desktop Action Button */}
                <div className='hidden md:block'>
                    <a href="#contact">
                        <button className='bg-[#844AFF] text-white px-4 py-2 cursor-pointer hover:bg-black transition-all rounded shadow-sm'>
                        Book a Table
                        </button>
                    </a>
                    
                </div>

                {/* Mobile Menu Toggle Button */}
                <div className='flex md:hidden'>
                    <button 
                        onClick={() => setIsOpen(!isOpen)} 
                        type='button' 
                        className='text-black hover:text-[#844AFF] focus:outline-none p-2'
                        aria-label="Toggle menu"
                    >
                        {isOpen ? (
                            // X (Close) Icon
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            // Hamburger Menu Icon
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown Menu Container */}
            <div className={`${isOpen ? 'block' : 'hidden'} md:hidden border-t border-gray-100 pb-4 bg-white transition-all duration-300`}>
                <ul className='flex flex-col space-y-3 pt-3 px-2 font-medium'>
                    <li><a href="#home" className='block py-2 px-3 hover:bg-gray-50 rounded text-gray-700 hover:text-[#844AFF]' onClick={() => setIsOpen(false)}>Home</a></li>
                    <li><a href="#about" className='block py-2 px-3 hover:bg-gray-50 rounded text-gray-700 hover:text-[#844AFF]' onClick={() => setIsOpen(false)}>About Us</a></li>
                    <li><a href="#services" className='block py-2 px-3 hover:bg-gray-50 rounded text-gray-700 hover:text-[#844AFF]' onClick={() => setIsOpen(false)}>Services</a></li>
                    <li><a href="#team" className='block py-2 px-3 hover:bg-gray-50 rounded text-gray-700 hover:text-[#844AFF]' onClick={() => setIsOpen(false)}>Team</a></li>
                    <li><a href="#faqs" className='block py-2 px-3 hover:bg-gray-50 rounded text-gray-700 hover:text-[#844AFF]' onClick={() => setIsOpen(false)}>FAQS</a></li>
                    
                    {/* Call to Action Button inside Mobile Menu */}
                    <li className='pt-2'>
                        <button className='w-full bg-[#844AFF] text-white py-2.5 px-4 cursor-pointer hover:bg-black transition-all rounded text-center block font-semibold shadow-sm'>
                            Book a Table
                        </button>
                    </li>
                </ul>
            </div>
        </nav>
    );
}