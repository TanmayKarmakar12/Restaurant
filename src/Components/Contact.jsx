import React from 'react'

const Contact = () => {
  return (
    
      <div id='contact' className='bg-slate-50 px-2 py-2 grid grid-cols-1'>

        <div className='text-center pt-12'>
        <h1 className="font-bold text-3xl md:text-4xl tracking-tight text-[#3B3E4A]">Get in Touch to Reserve Your Table</h1>
        <p className="text-[#6C6E7D] text-base md:text-lg lg:text-xl mt-4 leading-relaxed">Whether you're planning a casual dinner or a special celebration, we're here to make your experience seamless.</p>
      </div>

        <div className="min-h-screen bg-slate-50 flex items-center justify-center antialiased font-sans">
      <div className="bg-white rounded-xl shadow-[0_4px_25px_rgba(0,0,0,0,05)] border border-slate-100 max-w-5xl w-full p-6 md:p-8 flex flex-col lg:flex-row gap-8">
        
        {/* Left Side: Booking Form */}
        <div className="flex-1">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">Book a Table</h2>
          
          <form className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              
              {/* Your Name */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-600">Your Name</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Enter your name here..."
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all pr-10"
                    required
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Phone Number */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-600">Phone Number</label>
                <div className="relative">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+1 (212) 555-1234"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all pr-10"
                    required
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.387a20.373 20.373 0 0 1-6.708-6.708c-.154-.441.012-.928.387-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Enter The Date */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-600">Enter The Date</label>
                <div className="relative">
                  <input
                    type="date"
                    name="date"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all pr-10 appearance-none bg-transparent"
                    required
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Enter Time */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-600">Enter Time</label>
                <div className="relative">
                  <input
                    type="time"
                    name="time"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all pr-10 appearance-none bg-transparent"
                    required
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>
                  </div>
                </div>
              </div>

            </div>

            {/* Message */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-slate-600">Message</label>
              <div className="relative">
                <textarea
                  name="message"
                  placeholder="Enter your message"
                  rows="4"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all pr-10 resize-none"
                ></textarea>
                <div className="absolute bottom-3 right-3 text-slate-400 pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a.598.598 0 0 1-.655-.005.599.599 0 0 1-.223-.523l.192-2.302C3.413 16.586 3 14.346 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-[#633bec] hover:bg-[#512ecc] text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 mt-2 shadow-sm"
            >
              Book a Reservation
            </button>
          </form>
        </div>

        {/* Right Side: Contact & Info Card */}
        <div className="w-full lg:w-95 flex flex-col gap-6 justify-between">
          
          {/* Email / Phone Box */}
          <div className="border border-slate-200 rounded-xl p-6 text-center bg-white flex flex-col justify-center min-h-35">
            <h3 className="text-lg font-bold text-slate-800 mb-3">Email/Phone</h3>
            <p className="text-slate-500 text-sm mb-1 hover:text-indigo-600 cursor-pointer">johndoe@gmail.com</p>
            <p className="text-slate-500 text-sm hover:text-indigo-600 cursor-pointer">+148 589 2001 2466</p>
          </div>

          {/* Our Location Box */}
          <div className="border border-slate-200 rounded-xl p-6 text-center bg-white flex flex-col justify-center min-h-45">
            <h3 className="text-lg font-bold text-slate-800 mb-3">Our Location</h3>
            <address className="text-slate-500 text-sm not-italic leading-relaxed">
              Office 149,<br />
              450 South Brand Brooklyn<br />
              San Diego County,<br />
              CA 91905, USA
            </address>
          </div>

          {/* Opening Hours Info */}
          <div className="text-center py-2 text-sm text-slate-600 font-medium">
            Opening Hours <span className="text-[#633bec] font-semibold">9AM - 11PM</span> Everyday
          </div>
          
        </div>

      </div>
    </div>


      </div>
      
  
  )
}

export default Contact
