import React from 'react'
import { RiFacebookFill, RiTwitterXLine, RiLinkedinFill, RiMailLine, RiWhatsappLine } from 'react-icons/ri';


const SocialMedia = () => {
  return (
    <div class="bg-gray-50 py-12">
    <div class="container mx-auto px-4">
        <div class="max-w-4xl mx-auto">
            <div class="text-center mb-10">
                <h2 class="text-3xl font-bold text-gray-900 mb-4">Connect With Us</h2>
                <p class="text-gray-600 max-w-2xl mx-auto">Follow Ethiopian Defense University on social media for the latest news, events, and updates.</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <a href="#" class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow flex flex-col items-center">
                    <div class="w-16 h-16 flex items-center justify-center bg-blue-50 text-blue-600 rounded-full mb-4">
                        <RiFacebookFill className='text-3xl' />
                    </div>
                    <h3 class="text-xl font-semibold mb-2">Facebook</h3>
                    <p class="text-gray-600 text-center mb-4">Follow us for daily updates and community engagement</p>
                    <span class="text-blue-600 font-medium">@ETDUniversity</span>
                </a>
                <a href="#" class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow flex flex-col items-center">
                    <div class="w-16 h-16 flex items-center justify-center bg-blue-50 text-blue-600 rounded-full mb-4">
                        <RiTwitterXLine className='text-3xl' />
                    </div>
                    <h3 class="text-xl font-semibold mb-2">Twitter</h3>
                    <p class="text-gray-600 text-center mb-4">Stay informed with our latest news and announcements</p>
                    <span class="text-blue-600 font-medium">@ETDU_Official</span>
                </a>
                <a href="#" class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow flex flex-col items-center">
                    <div class="w-16 h-16 flex items-center justify-center bg-blue-50 text-blue-600 rounded-full mb-4">
                        <RiLinkedinFill className='text-3xl' />
                    </div>
                    <h3 class="text-xl font-semibold mb-2">LinkedIn</h3>
                    <p class="text-gray-600 text-center mb-4">Connect professionally and explore career opportunities</p>
                    <span class="text-blue-600 font-medium">Ethiopian Defense University</span>
                </a>
            </div>
            <div class="mt-10 bg-white rounded-lg shadow-md p-6">
                <h3 class="text-xl font-semibold mb-4 text-center">Share This Page</h3>
                <div class="flex justify-center space-x-4">
                    <a href="#" class="w-10 h-10 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">
                        <RiFacebookFill className='text-gray-700' />
                    </a>
                    <a href="#" class="w-10 h-10 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">
                        <RiTwitterXLine className='text-gray-700' />
                    </a>
                    <a href="#" class="w-10 h-10 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">
                        <RiLinkedinFill className='text-gray-700' />
                    </a>
                    <a href="#" class="w-10 h-10 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">
                        <RiMailLine className='text-gray-700' />
                    </a>
                    <a href="#" class="w-10 h-10 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">
                        <RiWhatsappLine className='text-gray-700' />
                    </a>
                </div>
            </div>
        </div>
    </div>
</div>
  )
}

export default SocialMedia
