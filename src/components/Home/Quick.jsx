import React from 'react'
import { RiArrowRightLine, RiGraduationCapLine, RiBookOpenLine, RiMicroscopeLine, RiCommunityLine  } from 'react-icons/ri';

const Quick = () => {
  return (
    <section class="pt-32 pb-16 bg-gray-50">
        <div class="container mx-auto px-4">
            <div class="text-center mb-12">
                <h2 class="text-3xl font-bold text-gray-800 mb-2">Quick Access</h2>
                <p class="text-gray-600 max-w-2xl mx-auto">Find what you're looking for with our easy navigation to key university resources and information.</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div class="quick-link bg-white p-6 rounded-lg shadow-md transition-all duration-300 hover:shadow-lg">
                    <div class="w-14 h-14 flex items-center justify-center bg-primary/10 rounded-full mb-4">
                        <RiGraduationCapLine className="text-primary text-2xl" />
                    </div>
                    <h3 class="text-xl font-semibold text-gray-800 mb-2">Admissions</h3>
                    <p class="text-gray-600 mb-4">Learn about our admission process, requirements, and deadlines.</p>
                    <a href="#" class="text-primary font-medium flex items-center hover:underline">
                        Learn More
                        <div class="w-4 h-4 flex items-center justify-center ml-1">
                            <RiArrowRightLine />
                        </div>
                    </a>
                </div>
                <div class="quick-link bg-white p-6 rounded-lg shadow-md transition-all duration-300 hover:shadow-lg">
                    <div class="w-14 h-14 flex items-center justify-center bg-primary/10 rounded-full mb-4">
                        <RiBookOpenLine className="text-primary text-2xl" />
                    </div>
                    <h3 class="text-xl font-semibold text-gray-800 mb-2">Academics</h3>
                    <p class="text-gray-600 mb-4">Explore our faculties, programs, and academic resources.</p>
                    <a href="#" class="text-primary font-medium flex items-center hover:underline">
                        Learn More
                        <div class="w-4 h-4 flex items-center justify-center ml-1">
                            <RiArrowRightLine />
                        </div>
                    </a>
                </div>
                <div class="quick-link bg-white p-6 rounded-lg shadow-md transition-all duration-300 hover:shadow-lg">
                    <div class="w-14 h-14 flex items-center justify-center bg-primary/10 rounded-full mb-4">
                        <RiMicroscopeLine className="text-primary text-2xl" />
                    </div>
                    <h3 class="text-xl font-semibold text-gray-800 mb-2">Research</h3>
                    <p class="text-gray-600 mb-4">Discover our research centers, projects, and publications.</p>
                    <a href="#" class="text-primary font-medium flex items-center hover:underline">
                        Learn More
                        <div class="w-4 h-4 flex items-center justify-center ml-1">
                            <RiArrowRightLine />
                        </div>
                    </a>
                </div>
                <div class="quick-link bg-white p-6 rounded-lg shadow-md transition-all duration-300 hover:shadow-lg">
                    <div class="w-14 h-14 flex items-center justify-center bg-primary/10 rounded-full mb-4">
                        <RiCommunityLine className="text-primary text-2xl" />
                    </div>
                    <h3 class="text-xl font-semibold text-gray-800 mb-2">Campus Life</h3>
                    <p class="text-gray-600 mb-4">Experience student activities, housing, and campus facilities.</p>
                    <a href="#" class="text-primary font-medium flex items-center hover:underline">
                        Learn More
                        <div class="w-4 h-4 flex items-center justify-center ml-1">
                            <RiArrowRightLine />
                        </div>
                    </a>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Quick
