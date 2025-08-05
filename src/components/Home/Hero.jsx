import React from 'react'

const Hero = () => {
  return (
    <section class="hero-bg bg-cover bg-center relative">
        <div class="absolute inset-0 bg-gradient-to-r from-[rgba(10,61,98,0.8)] to-transparent"></div>
        <div class="container mx-auto px-5 relative">
            <div class="max-w-3xl text-white pt-36 pb-20">
                <h1 class="text-4xl md:text-5xl lg:text-6xl font-poppins font-semibold leading-tight mb-5">
                    Excellence in Defense Education
                </h1>
                <p class="text-lg mb-8">
                    Ethiopian Defense University is the premier institution for military and strategic studies in East Africa, offering world-class education and training for future defense leaders.
                </p>
                <div class="flex flex-wrap gap-4">
                    <a href="#" class="bg-white text-primary px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-all">
                        Apply Now
                    </a>
                    <a href="#" class="bg-transparent text-white border-2 border-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:text-primary hover:bg-opacity-10 transition-all">
                        Explore Programs
                    </a>
                </div>
            </div>

            <div class="relative z-10 mt-16">
                <div class="container mx-auto px-5">
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-6 bg-white rounded-lg shadow-xl p-6">
                        <div class="text-center">
                            <div class="text-primary text-3xl font-bold mb-1">25+</div>
                            <p class="text-gray-600 text-sm">Academic Programs</p>
                        </div>
                        <div class="text-center">
                            <div class="text-primary text-3xl font-bold mb-1">5,000+</div>
                            <p class="text-gray-600 text-sm">Students</p>
                        </div>
                        <div class="text-center">
                            <div class="text-primary text-3xl font-bold mb-1">300+</div>
                            <p class="text-gray-600 text-sm">Faculty Members</p>
                        </div>
                        <div class="text-center">
                            <div class="text-primary text-3xl font-bold mb-1">95%</div>
                            <p class="text-gray-600 text-sm">Employment Rate</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Hero
