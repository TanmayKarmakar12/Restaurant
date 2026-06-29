import React from 'react'

const Footer = () => {

    const faqs = [
  {
    question: "What are your opening hours?",
    answer: "We're open every day from 11:00 AM to 11:00 PM, offering both lunch and dinner service. On weekends, we also serve a special brunch menu from 10:00 AM to 1:00 PM. Holiday hours may vary, so be sure to check our website or follow us on social media for real-time updates and special announcements.",
  },
  {
    question: "What are your payment options ?",
    answer: "We offer several payment options for your convenience, including credit/debit card payments, bank transfers, and online payment gateways. We also offer flexible payment plans for select travel packages.",
  },
  {
    question: "Do you offer vegan options?",
    answer: "Yes, we do! We offer a variety of vegan dishes that are both flavorful and satisfying. Our menu includes plant-based starters, mains, and even desserts.",
  }
];

const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id='faqs' className="relative w-full bg-[#FAFAFE] py-16 px-4 md:px-12 lg:px-24 overflow-hidden select-none">
      
      {/* Decorative Background Question Marks */}
      <div className="absolute top-10 left-10 text-[120px] font-bold text-slate-200/40 pointer-events-none rotate-[-15deg]">?</div>
      <div className="absolute top-8 right-16 text-[130px] font-bold text-slate-200/40 pointer-events-none rotate-12">?</div>
      <div className="absolute bottom-20 left-[20%] text-[140px] font-bold text-slate-200/30 pointer-events-none rotate-10">?</div>
      <div className="absolute bottom-5 right-[30%] text-[150px] font-bold text-slate-200/30 pointer-events-none rotate-[-20deg]">?</div>

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1E293B] mb-3">
          Frequently Asked Questions
        </h2>
        <p className="text-gray-500 font-medium text-sm md:text-base tracking-wide">
          Levarage artificial intelligence algorithms to provide users with valuable insights
        </p>
      </div>

      {/* Main Slider/Grid Wrapper */}
      <div className="relative max-w-7xl mx-auto flex items-center justify-between gap-4 z-10">
        
        {/* Left Arrow Button */}
        <button className="shrink-0 w-10 h-10 rounded-full border border-purple-300 flex items-center justify-center text-purple-600 hover:bg-purple-50 transition-colors duration-200 focus:outline-none">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* FAQ Cards Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full px-2">
          {faqs.map((faq, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              {/* Question */}
              <h3 className="text-lg font-bold text-[#2E3A59] mb-4 min-h-14 flex items-center justify-center max-w-62.5">
                {faq.question}
              </h3>
              
              {/* Answer */}
              <p className="text-gray-500 text-sm leading-relaxed mb-6 grow max-w-85">
                {faq.answer}
              </p>
              
              {/* Learn More Action */}
              <a 
                href="#learn-more" 
                className="inline-flex items-center text-xs font-semibold text-purple-600 hover:text-purple-800 transition-colors duration-200 group"
              >
                Learn more 
                <svg className="w-3.5 h-3.5 ml-1 transform group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          ))}
        </div>

        {/* Right Arrow Button */}
        <button className="shrink-0 w-10 h-10 rounded-full border border-purple-300 flex items-center justify-center text-purple-600 hover:bg-purple-50 transition-colors duration-200 focus:outline-none">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>

      </div>
    </section>
  )
}

export default Footer



