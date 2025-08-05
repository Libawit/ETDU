import React from 'react'
import { RiCheckboxCircleLine } from 'react-icons/ri';

const Strategy = () => {
  return (
    <section class="py-16 bg-white">
        <div class="container mx-auto px-4">
            <div class="text-center mb-16">
                <h2 class="text-3xl font-bold text-gray-800 mb-4">Strategic Objectives</h2>
                <p class="text-gray-600 max-w-3xl mx-auto">Our key priorities and goals that will guide our institution's development and growth over the next five years (2025-2030).</p>
            </div>
            
            <div class="max-w-4xl mx-auto">
                <div class="grid grid-cols-1 gap-6">
                    <div class="objective-card bg-white border-l-4 border-primary rounded-lg p-6 shadow-md transition-all duration-300">
                        <div class="flex items-start gap-4">
                            <div class="w-10 h-10 flex items-center justify-center bg-primary text-white rounded-full flex-shrink-0 font-bold">1</div>
                            <div>
                                <h3 class="text-xl font-semibold text-gray-800 mb-2">Academic Excellence & Curriculum Innovation</h3>
                                <p class="text-gray-600 mb-3">Enhance our academic programs to meet evolving defense and security challenges while maintaining the highest standards of educational quality.</p>
                                <div class="bg-gray-50 p-4 rounded">
                                    <ul class="space-y-2 text-gray-700">
                                        <li class="flex items-start">
                                            <div class="w-5 h-5 flex items-center justify-center text-primary mt-0.5 mr-2">
                                                <RiCheckboxCircleLine />
                                            </div>
                                            <span>Develop and implement new interdisciplinary programs in emerging security fields</span>
                                        </li>
                                        <li class="flex items-start">
                                            <div class="w-5 h-5 flex items-center justify-center text-primary mt-0.5 mr-2">
                                                <RiCheckboxCircleLine />
                                            </div>
                                            <span>Integrate advanced technologies and simulation-based learning into curriculum</span>
                                        </li>
                                        <li class="flex items-start">
                                            <div class="w-5 h-5 flex items-center justify-center text-primary mt-0.5 mr-2">
                                                <RiCheckboxCircleLine />
                                            </div>
                                            <span>Strengthen faculty development programs to enhance teaching excellence</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="objective-card bg-white border-l-4 border-primary rounded-lg p-6 shadow-md transition-all duration-300">
                        <div class="flex items-start gap-4">
                            <div class="w-10 h-10 flex items-center justify-center bg-primary text-white rounded-full flex-shrink-0 font-bold">2</div>
                            <div>
                                <h3 class="text-xl font-semibold text-gray-800 mb-2">Research & Knowledge Creation</h3>
                                <p class="text-gray-600 mb-3">Expand our research capabilities to contribute valuable insights to defense and security knowledge while addressing Ethiopia's specific challenges.</p>
                                <div class="bg-gray-50 p-4 rounded">
                                    <ul class="space-y-2 text-gray-700">
                                        <li class="flex items-start">
                                            <div class="w-5 h-5 flex items-center justify-center text-primary mt-0.5 mr-2">
                                                <RiCheckboxCircleLine />
                                            </div>
                                            <span>Establish specialized research centers focused on regional security issues</span>
                                        </li>
                                        <li class="flex items-start">
                                            <div class="w-5 h-5 flex items-center justify-center text-primary mt-0.5 mr-2">
                                                <RiCheckboxCircleLine />
                                            </div>
                                            <span>Increase research funding and support for faculty and student projects</span>
                                        </li>
                                        <li class="flex items-start">
                                            <div class="w-5 h-5 flex items-center justify-center text-primary mt-0.5 mr-2">
                                                <RiCheckboxCircleLine />
                                            </div>
                                            <span>Publish and disseminate research findings through academic journals and conferences</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="objective-card bg-white border-l-4 border-primary rounded-lg p-6 shadow-md transition-all duration-300">
                        <div class="flex items-start gap-4">
                            <div class="w-10 h-10 flex items-center justify-center bg-primary text-white rounded-full flex-shrink-0 font-bold">3</div>
                            <div>
                                <h3 class="text-xl font-semibold text-gray-800 mb-2">Leadership Development & Character Formation</h3>
                                <p class="text-gray-600 mb-3">Strengthen our leadership development programs to produce officers of exceptional character and capability who embody our core values.</p>
                                <div class="bg-gray-50 p-4 rounded">
                                    <ul class="space-y-2 text-gray-700">
                                        <li class="flex items-start">
                                            <div class="w-5 h-5 flex items-center justify-center text-primary mt-0.5 mr-2">
                                                <RiCheckboxCircleLine />
                                            </div>
                                            <span>Enhance mentorship programs pairing students with experienced military leaders</span>
                                        </li>
                                        <li class="flex items-start">
                                            <div class="w-5 h-5 flex items-center justify-center text-primary mt-0.5 mr-2">
                                                <RiCheckboxCircleLine />
                                            </div>
                                            <span>Implement comprehensive leadership assessment and development framework</span>
                                        </li>
                                        <li class="flex items-start">
                                            <div class="w-5 h-5 flex items-center justify-center text-primary mt-0.5 mr-2">
                                                <RiCheckboxCircleLine />
                                            </div>
                                            <span>Integrate ethical decision-making throughout the curriculum</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="objective-card bg-white border-l-4 border-primary rounded-lg p-6 shadow-md transition-all duration-300">
                        <div class="flex items-start gap-4">
                            <div class="w-10 h-10 flex items-center justify-center bg-primary text-white rounded-full flex-shrink-0 font-bold">4</div>
                            <div>
                                <h3 class="text-xl font-semibold text-gray-800 mb-2">International Partnerships & Collaboration</h3>
                                <p class="text-gray-600 mb-3">Expand our global network of partnerships to enhance educational opportunities and promote international cooperation in defense education.</p>
                                <div class="bg-gray-50 p-4 rounded">
                                    <ul class="space-y-2 text-gray-700">
                                        <li class="flex items-start">
                                            <div class="w-5 h-5 flex items-center justify-center text-primary mt-0.5 mr-2">
                                                <RiCheckboxCircleLine />
                                            </div>
                                            <span>Establish exchange programs with leading defense universities worldwide</span>
                                        </li>
                                        <li class="flex items-start">
                                            <div class="w-5 h-5 flex items-center justify-center text-primary mt-0.5 mr-2">
                                                <RiCheckboxCircleLine />
                                            </div>
                                            <span>Participate in international defense education forums and initiatives</span>
                                        </li>
                                        <li class="flex items-start">
                                            <div class="w-5 h-5 flex items-center justify-center text-primary mt-0.5 mr-2">
                                                <RiCheckboxCircleLine />
                                            </div>
                                            <span>Host international conferences on regional security challenges</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="objective-card bg-white border-l-4 border-primary rounded-lg p-6 shadow-md transition-all duration-300">
                        <div class="flex items-start gap-4">
                            <div class="w-10 h-10 flex items-center justify-center bg-primary text-white rounded-full flex-shrink-0 font-bold">5</div>
                            <div>
                                <h3 class="text-xl font-semibold text-gray-800 mb-2">Infrastructure & Technology Enhancement</h3>
                                <p class="text-gray-600 mb-3">Modernize our facilities and technological capabilities to provide a world-class learning environment for our students and faculty.</p>
                                <div class="bg-gray-50 p-4 rounded">
                                    <ul class="space-y-2 text-gray-700">
                                        <li class="flex items-start">
                                            <div class="w-5 h-5 flex items-center justify-center text-primary mt-0.5 mr-2">
                                                <RiCheckboxCircleLine />
                                            </div>
                                            <span>Upgrade simulation centers with state-of-the-art training technologies</span>
                                        </li>
                                        <li class="flex items-start">
                                            <div class="w-5 h-5 flex items-center justify-center text-primary mt-0.5 mr-2">
                                                <RiCheckboxCircleLine />
                                            </div>
                                            <span>Develop digital learning platforms to enhance educational delivery</span>
                                        </li>
                                        <li class="flex items-start">
                                            <div class="w-5 h-5 flex items-center justify-center text-primary mt-0.5 mr-2">
                                                <RiCheckboxCircleLine />
                                            </div>
                                            <span>Expand and modernize research facilities and laboratories</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="mt-12 text-center">
                    <p class="text-gray-700 mb-6">These strategic objectives are supported by detailed implementation plans with specific metrics to track progress and ensure accountability. They reflect our commitment to continuous improvement and institutional excellence.</p>
                    <div class="inline-block bg-gray-200 rounded-lg p-6">
                        <h4 class="text-xl font-semibold text-gray-800 mb-3">Progress Monitoring</h4>
                        <p class="text-gray-600">Our Strategic Planning Committee conducts quarterly reviews of objective implementation, with annual comprehensive assessments presented to university leadership and stakeholders.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Strategy
