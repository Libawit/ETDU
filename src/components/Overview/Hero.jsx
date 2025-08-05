import React from 'react'
import { RiArrowRightLine } from 'react-icons/ri';


const Hero = () => {
  return (
    <section class="overview-hero-bg relative">
        <div class="absolute inset-0 bg-gradient-to-r from-[rgba(10,61,98,0.8)] to-[rgba(10,61,98,0.8)]"></div>
        <div class="container mx-auto px-4 py-20 relative z-10">
            <div class="max-w-3xl mx-auto text-center text-white">
                <h1 class="text-4xl md:text-5xl font-bold mb-4">Admissions Overview</h1>
                <p class="text-lg mb-6">Join Ethiopia's premier defense education institution and prepare for a distinguished career in military and strategic leadership. ETDU offers comprehensive programs designed to develop the next generation of defense and security professionals.</p>
                <a href="/" data-readdy="true" class="inline-flex items-center text-white hover:text-white/90 transition-colors">
                    <div class="w-5 h-5 flex items-center justify-center mr-1">
                        <RiArrowRightLine />
                    </div>
                    Return to Home
                </a>
            </div>
        </div>
    </section>
  )
}

export default Hero
