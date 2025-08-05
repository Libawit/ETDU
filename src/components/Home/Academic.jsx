import React from 'react'
import { RiShieldStarLine, RiGlobalLine, RiRadarLine, RiGovernmentLine, RiFirstAidKitLine, RiSecurePaymentLine } from 'react-icons/ri';

const Academic = () => {
  return (
    <section class="py-20 bg-gray-100">
        <div class="container mx-auto px-4 max-w-6xl">
            <h2 class="text-center text-4xl font-poppins font-semibold mb-4">Academic Programs</h2>
            <p class="text-center max-w-4xl mx-auto text-gray-600 mb-12">
                Discover our comprehensive range of programs designed to develop the next generation of defense and security professionals.
            </p>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                <div class="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300">
                    <div class="h-40 bg-primary flex items-center justify-center">
                        <RiShieldStarLine className="text-white text-5xl" />
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl font-poppins font-semibold mb-4">Military Science & Leadership</h3>
                        <p class="text-gray-600 mb-5 text-sm">
                            A comprehensive program focusing on military tactics, leadership, and strategic planning for future officers.
                        </p>
                        <div class="flex justify-between items-center">
                            <span class="text-xs bg-gray-300 bg-opacity-10 text-primary px-3 py-1 rounded-full">Undergraduate</span>
                            <a href="#" class="text-primary font-medium text-sm hover:underline transition-all">Learn More</a>
                        </div>
                    </div>
                </div>
                
                <div class="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300">
                    <div class="h-40 bg-secondary flex items-center justify-center">
                        <RiGlobalLine className="text-white text-5xl" />
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl font-poppins font-semibold mb-4">International Security Studies</h3>
                        <p class="text-gray-600 mb-5 text-sm">
                            Advanced study of global security challenges, international relations, and conflict resolution.
                        </p>
                        <div class="flex justify-between items-center">
                            <span class="text-xs bg-gray-300 bg-opacity-10 text-primary px-3 py-1 rounded-full">Graduate</span>
                            <a href="#" class="text-primary font-medium text-sm hover:underline transition-all">Learn More</a>
                        </div>
                    </div>
                </div>
                
                <div class="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300">
                    <div class="h-40 bg-primary flex items-center justify-center">
                        <RiRadarLine className="text-white text-5xl" />
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl font-poppins font-semibold mb-4">Defense Engineering</h3>
                        <p class="text-gray-600 mb-5 text-sm">
                            Technical program covering military systems engineering, communications, and defense technology.
                        </p>
                        <div class="flex justify-between items-center">
                            <span class="text-xs bg-gray-300 bg-opacity-10 text-primary px-3 py-1 rounded-full">Undergraduate</span>
                            <a href="#" class="text-primary font-medium text-sm hover:underline transition-all">Learn More</a>
                        </div>
                    </div>
                </div>
                
                <div class="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300">
                    <div class="h-40 bg-secondary flex items-center justify-center">
                         <RiGovernmentLine className="text-white text-5xl" />
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl font-poppins font-semibold mb-4">Strategic Studies</h3>
                        <p class="text-gray-600 mb-5 text-sm">
                            In-depth analysis of military strategy, national security policy, and defense planning.
                        </p>
                        <div class="flex justify-between items-center">
                            <span class="text-xs bg-gray-300 bg-opacity-10 text-primary px-3 py-1 rounded-full">Graduate</span>
                            <a href="#" class="text-primary font-medium text-sm hover:underline transition-all">Learn More</a>
                        </div>
                    </div>
                </div>
                
                <div class="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300">
                    <div class="h-40 bg-primary flex items-center justify-center">
                        <RiFirstAidKitLine className="text-white text-5xl" />
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl font-poppins font-semibold mb-4">Military Medicine</h3>
                        <p class="text-gray-600 mb-5 text-sm">
                            Specialized medical training for battlefield medicine, emergency response, and military healthcare.
                        </p>
                        <div class="flex justify-between items-center">
                            <span class="text-xs bg-gray-300 bg-opacity-10 text-primary px-3 py-1 rounded-full">Professional</span>
                            <a href="#" class="text-primary font-medium text-sm hover:underline transition-all">Learn More</a>
                        </div>
                    </div>
                </div>
                
                <div class="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300">
                    <div class="h-40 bg-secondary flex items-center justify-center">
                        <RiSecurePaymentLine className="text-white text-5xl" />
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl font-poppins font-semibold mb-4">Cybersecurity & Defense</h3>
                        <p class="text-gray-600 mb-5 text-sm">
                            Cutting-edge program on digital security, cyber warfare, and information protection systems.
                        </p>
                        <div class="flex justify-between items-center">
                            <span class="text-xs bg-gray-300 bg-opacity-10 text-primary px-3 py-1 rounded-full">Graduate</span>
                            <a href="#" class="text-primary font-medium text-sm hover:underline transition-all">Learn More</a>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="text-center mt-10">
                <a href="#" class="inline-block bg-white text-primary px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-all duration-300">
                    View All Programs
                </a>
            </div>
        </div>
    </section>
  )
}

export default Academic
