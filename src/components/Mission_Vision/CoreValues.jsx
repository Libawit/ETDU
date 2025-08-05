import React from 'react'
import { RiShieldCheckLine, RiAwardLine, RiTeamLine, RiLightbulbLine, RiGlobalLine, RiUserStarLine
} from 'react-icons/ri';

const CoreValues = () => {
  return (
    <section class="py-16 bg-gray-50">
        <div class="container mx-auto px-4">
            <div class="text-center mb-16">
                <h2 class="text-3xl font-bold text-gray-800 mb-4">Core Values</h2>
                <p class="text-gray-600 max-w-3xl mx-auto">The foundational principles that guide our actions, decisions, and interactions as we work to fulfill our mission and achieve our vision.</p>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                <div class="value-card bg-white rounded-lg p-6 shadow-md transition-all duration-300 hover:shadow-lg">
                    <div class="w-16 h-16 flex items-center justify-center bg-gray-200 rounded-full mb-6 mx-auto">
                        <RiShieldCheckLine className="text-primary text-2xl" />
                    </div>
                    <h3 class="text-xl font-semibold text-gray-800 mb-3 text-center">Integrity</h3>
                    <p class="text-gray-600 text-center">We uphold the highest ethical standards and moral principles in all our actions. We value honesty, transparency, and accountability in our academic, professional, and personal conduct.</p>
                </div>
                
                <div class="value-card bg-white rounded-lg p-6 shadow-md transition-all duration-300 hover:shadow-lg">
                    <div class="w-16 h-16 flex items-center justify-center bg-gray-200 rounded-full mb-6 mx-auto">
                        <RiAwardLine className="text-primary text-2xl" />
                    </div>
                    <h3 class="text-xl font-semibold text-gray-800 mb-3 text-center">Excellence</h3>
                    <p class="text-gray-600 text-center">We strive for the highest standards of quality in education, research, and leadership development. We are committed to continuous improvement and the pursuit of distinction in all our endeavors.</p>
                </div>
                
                <div class="value-card bg-white rounded-lg p-6 shadow-md transition-all duration-300 hover:shadow-lg">
                    <div class="w-16 h-16 flex items-center justify-center bg-gray-200 rounded-full mb-6 mx-auto">
                        <RiTeamLine className="text-primary text-2xl" />
                    </div>
                    <h3 class="text-xl font-semibold text-gray-800 mb-3 text-center">Service</h3>
                    <p class="text-gray-600 text-center">We are dedicated to serving our nation with honor and distinction. We instill in our students a deep commitment to selfless service and the protection of Ethiopia's sovereignty and interests.</p>
                </div>
                
                <div class="value-card bg-white rounded-lg p-6 shadow-md transition-all duration-300 hover:shadow-lg">
                    <div class="w-16 h-16 flex items-center justify-center bg-gray-200 rounded-full mb-6 mx-auto">
                        <RiLightbulbLine className="text-primary text-2xl" />
                    </div>
                    <h3 class="text-xl font-semibold text-gray-800 mb-3 text-center">Innovation</h3>
                    <p class="text-gray-600 text-center">We embrace creative thinking and innovative approaches to address complex defense and security challenges. We encourage intellectual curiosity and the exploration of new ideas and technologies.</p>
                </div>
                
                <div class="value-card bg-white rounded-lg p-6 shadow-md transition-all duration-300 hover:shadow-lg">
                    <div class="w-16 h-16 flex items-center justify-center bg-gray-200 rounded-full mb-6 mx-auto">
                        <RiGlobalLine className="text-primary text-2xl" />
                    </div>
                    <h3 class="text-xl font-semibold text-gray-800 mb-3 text-center">Diversity</h3>
                    <p class="text-gray-600 text-center">We value and respect the diverse backgrounds, perspectives, and experiences within our community. We believe that diversity strengthens our institution and enhances our educational environment.</p>
                </div>
                
                <div class="value-card bg-white rounded-lg p-6 shadow-md transition-all duration-300 hover:shadow-lg">
                    <div class="w-16 h-16 flex items-center justify-center bg-gray-200 rounded-full mb-6 mx-auto">
                        <RiUserStarLine className="text-primary text-2xl" />
                    </div>
                    <h3 class="text-xl font-semibold text-gray-800 mb-3 text-center">Leadership</h3>
                    <p class="text-gray-600 text-center">We develop leaders of character who inspire others through their example. We emphasize ethical decision-making, strategic thinking, and the courage to lead in challenging circumstances.</p>
                </div>
            </div>
            
            <div class="mt-16 max-w-3xl mx-auto text-center">
                <p class="text-gray-700 italic">These core values are not merely aspirational statements but guiding principles that are integrated into our curriculum, reflected in our policies, and demonstrated in our daily interactions. They form the foundation of our institutional culture and shape the character of our graduates.</p>
            </div>
        </div>
    </section>
  )
}

export default CoreValues
