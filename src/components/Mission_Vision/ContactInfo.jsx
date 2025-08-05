import React from 'react'
import { RiMapPinLine, RiPhoneLine, RiMailLine } from 'react-icons/ri';

const ContactInfo = () => {
  return (
    <section class="py-12 bg-gray-50">
        <div class="container mx-auto px-4">
            <div class="max-w-4xl mx-auto">
                <div class="bg-white rounded-lg shadow-md p-8">
                    <h3 class="text-2xl font-semibold text-gray-800 mb-6 text-center">For More Information</h3>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div class="text-center">
                            <div class="w-12 h-12 flex items-center justify-center bg-gray-200 rounded-full mx-auto mb-4">
                                <RiMailLine className='text-primary text-xl'/>
                            </div>
                            <h4 class="font-medium text-gray-800 mb-2">Email Us</h4>
                            <p class="text-gray-600">mission@etdu.edu.et</p>
                            <p class="text-gray-600">info@etdu.edu.et</p>
                        </div>
                        <div class="text-center">
                            <div class="w-12 h-12 flex items-center justify-center bg-gray-200 rounded-full mx-auto mb-4">
                                <RiPhoneLine className='text-primary text-xl'/>
                            </div>
                            <h4 class="font-medium text-gray-800 mb-2">Call Us</h4>
                            <p class="text-gray-600">+251 111 234 567</p>
                            <p class="text-gray-600">+251 111 234 568</p>
                        </div>
                        <div class="text-center">
                            <div class="w-12 h-12 flex items-center justify-center bg-gray-200 rounded-full mx-auto mb-4">
                                <RiMapPinLine className='text-primary text-xl'/>
                            </div>
                            <h4 class="font-medium text-gray-800 mb-2">Visit Us</h4>
                            <p class="text-gray-600">Ethiopian Defense University</p>
                            <p class="text-gray-600">Addis Ababa, Ethiopia</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default ContactInfo
