import React from 'react'
import { RiFacebookFill, RiTwitterXLine, RiLinkedinFill, RiYoutubeFill, RiMapPinLine, RiPhoneLine, RiMailLine } from 'react-icons/ri';

const Footer = () => {
  return (
    <footer class="bg-primary text-white pt-16 pb-8">
        <div class="container mx-auto px-5">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">

                <div>
                    <div class="flex items-center mb-6">
                        <div class="w-10 h-10 flex items-center justify-center bg-white rounded-full mr-2">
                            <span class="font-pacifico text-primary text-sm">logo</span>
                        </div>
                        <h3 class="text-lg font-poppins font-semibold">Ethiopian Defense University</h3>
                    </div>
                    <p class="text-gray-400 mb-6">
                        Developing Ethiopia's future defense leaders through excellence in education, research, and training.
                    </p>
                    <div class="flex gap-3">
                        <a href="#" class="w-8 h-8 flex items-center justify-center rounded-full bg-secondary bg-opacity-10 hover:bg-opacity-20 transition-all">
                            <RiFacebookFill />
                        </a>
                        <a href="#" class="w-8 h-8 flex items-center justify-center rounded-full bg-secondary bg-opacity-10 hover:bg-opacity-20 transition-all">
                            <RiTwitterXLine />
                        </a>
                        <a href="#" class="w-8 h-8 flex items-center justify-center rounded-full bg-secondary bg-opacity-10 hover:bg-opacity-20 transition-all">
                            <RiLinkedinFill />
                        </a>
                        <a href="#" class="w-8 h-8 flex items-center justify-center rounded-full bg-secondary bg-opacity-10 hover:bg-opacity-20 transition-all">
                            <RiYoutubeFill />
                        </a>
                    </div>
                </div>


                <div>
                    <h3 class="text-lg font-poppins font-semibold mb-6">Quick Links</h3>
                    <ul class="space-y-3">
                        <li><a href="#" class="text-gray-400 hover:text-white transition-colors">About Us</a></li>
                        <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Academic Programs</a></li>
                        <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Admissions</a></li>
                        <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Research</a></li>
                        <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Campus Life</a></li>
                        <li><a href="#" class="text-gray-400 hover:text-white transition-colors">News & Events</a></li>
                    </ul>
                </div>


                <div>
                    <h3 class="text-lg font-poppins font-semibold mb-6">Resources</h3>
                    <ul class="space-y-3">
                        <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Student Portal</a></li>
                        <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Faculty Portal</a></li>
                        <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Library Resources</a></li>
                        <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Career Services</a></li>
                        <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Alumni Network</a></li>
                        <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Support Services</a></li>
                    </ul>
                </div>


                <div>
                    <h3 class="text-lg font-poppins font-semibold mb-6">Contact Us</h3>
                    <ul class="space-y-3 mb-8">
                        <li class="flex items-start">
                            <RiMapPinLine className='ri-map-pin-line mr-3 mt-1'/>
                            <span class="text-gray-400">ETDU Campus, Addis Ababa, Ethiopia</span>
                        </li>
                        <li class="flex items-start">
                            <RiPhoneLine className='ri-map-pin-line mr-3 mt-1'/>
                            <span class="text-gray-400">+251 111 234 567</span>
                        </li>
                        <li class="flex items-start">
                            <RiMailLine className='ri-map-pin-line mr-3 mt-1'/>
                            <span class="text-gray-400">info@etdu.edu.et</span>
                        </li>
                    </ul>

                    <h3 class="text-lg font-poppins font-semibold mt-8 mb-4">Subscribe to Newsletter</h3>
                    <div class="flex">
                        <input 
                            type="email" 
                            placeholder="Your email" 
                            class="flex-1 bg-white bg-opacity-10 text-white px-4 py-2 rounded-l focus:outline-none"
                        />
                        <button class="bg-secondary text-white px-4 py-2 rounded-r hover:bg-opacity-90 transition-colors">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>

            <div class="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between">
                <p class="text-gray-400 text-sm mb-4 md:mb-0">
                    © 2025 Ethiopian Defense University. All rights reserved.
                </p>
                <div class="flex gap-4">
                    <a href="#" class="text-gray-400 text-sm hover:text-white transition-colors">Privacy Policy</a>
                    <a href="#" class="text-gray-400 text-sm hover:text-white transition-colors">Terms of Service</a>
                    <a href="#" class="text-gray-400 text-sm hover:text-white transition-colors">Sitemap</a>
                </div>
            </div>
        </div>
    </footer>
  )
}

export default Footer
