import React from 'react'
import { RiPlayCircleLine } from 'react-icons/ri';

const Campus = () => {
  return (
    <section class="py-16 campus-bg">
        <div class="container mx-auto px-4 relative z-10">
            <div class="max-w-3xl mx-auto text-center text-white">
                <h2 class="text-3xl font-bold mb-6">Experience Our Campus</h2>
                <p class="text-lg mb-8">Take a virtual tour of our state-of-the-art facilities, training grounds, and academic buildings. See firsthand the environment where Ethiopia's future defense leaders are trained.</p>
                <a href="#" class="bg-white text-primary px-6 py-3 rounded-[8px] whitespace-nowrap hover:bg-gray-100 transition inline-flex items-center">
                    <div class="w-5 h-5 flex items-center justify-center mr-2">
                        <RiPlayCircleLine />
                    </div>
                    <span>Virtual Campus Tour</span>
                </a>
            </div>
        </div>
    </section>
  )
}

export default Campus
