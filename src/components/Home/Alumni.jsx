import React from 'react'
import { RiDoubleQuotesL, RiUserLine } from 'react-icons/ri';

const Alumni = () => {
  return (
    <section class="py-16">
        <div class="container mx-auto px-4">
            <h2 class="text-3xl font-bold text-center mb-12 text-gray-800">What Our Alumni Say</h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div class="bg-white p-6 rounded-lg shadow-md">
                    <div class="flex items-center mb-4">
                        <div class="w-4 h-4 flex items-center justify-center text-secondary">
                            <RiDoubleQuotesL />
                        </div>
                    </div>
                    <p class="text-gray-600 mb-6">My education at ETDU provided me with both the theoretical knowledge and practical skills needed to excel in my military career. The leadership training I received has been invaluable throughout my service.</p>
                    <div class="flex items-center">
                        <div class="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mr-4">
                            <div class="w-6 h-6 flex items-center justify-center text-primary">
                                <RiUserLine />
                            </div>
                        </div>
                        <div>
                            <div class="font-semibold">Colonel Abebe Tadesse</div>
                            <div class="text-sm text-gray-500">Class of 2015</div>
                        </div>
                    </div>
                </div>
                
                <div class="bg-white p-6 rounded-lg shadow-md">
                    <div class="flex items-center mb-4">
                        <div class="w-4 h-4 flex items-center justify-center text-secondary">
                            <RiDoubleQuotesL />
                        </div>
                    </div>
                    <p class="text-gray-600 mb-6">The international security program at ETDU gave me a comprehensive understanding of global defense challenges. The professors bring real-world experience that enriches the academic curriculum.</p>
                    <div class="flex items-center">
                        <div class="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mr-4">
                            <div class="w-6 h-6 flex items-center justify-center text-primary">
                                <RiUserLine />
                            </div>
                        </div>
                        <div>
                            <div class="font-semibold">Major Tigist Bekele</div>
                            <div class="text-sm text-gray-500">Class of 2018</div>
                        </div>
                    </div>
                </div>
                
                <div class="bg-white p-6 rounded-lg shadow-md">
                    <div class="flex items-center mb-4">
                        <div class="w-4 h-4 flex items-center justify-center text-secondary">
                            <RiDoubleQuotesL />
                        </div>
                    </div>
                    <p class="text-gray-600 mb-6">ETDU's cyber defense program prepared me for the evolving threats in the digital landscape. The hands-on training in the cyber lab gave me practical experience that I use daily in my current role.</p>
                    <div class="flex items-center">
                        <div class="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mr-4">
                        
                            <div class="w-6 h-6 flex items-center justify-center text-primary">
                                <RiUserLine />
                            </div>
                        </div>
                        <div>
                            <div class="font-semibold">Captain Dawit Haile</div>
                            <div class="text-sm text-gray-500">Class of 2020</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Alumni
