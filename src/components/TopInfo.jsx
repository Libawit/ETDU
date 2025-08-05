import React from 'react'
import { RiFacebookFill, RiTwitterXLine, RiLinkedinFill, RiPhoneLine, RiMailLine } from 'react-icons/ri';


const TopInfo = () => {
  return (
    <div class="bg-white text-primary text-sm py-2">
        <div class="container mx-auto px-5 flex flex-wrap justify-between items-center">
            <div class="flex items-center space-x-4">
                <div class="flex items-center space-x-1">
                    <RiPhoneLine />
                    <span>+251 111 234 567</span>
                </div>
                <div class="flex items-center space-x-1">
                    <RiMailLine />
                    <span>info@etdu.edu.et</span>
                </div>
            </div>
            <div class="flex items-center space-x-4">
                <div class="flex space-x-2">
                    <a href="#" class="w-6 h-6 flex items-center justify-center rounded-full bg-primary bg-opacity-20 hover:bg-opacity-30 transition-colors">
                        <RiFacebookFill className='text-xs text-white'/>
                    </a>
                    <a href="#" class="w-6 h-6 flex items-center justify-center rounded-full bg-primary bg-opacity-20 hover:bg-opacity-30 transition-colors">
                        <RiTwitterXLine className='text-xs text-white'/>
                    </a>
                    <a href="#" class="w-6 h-6 flex items-center justify-center rounded-full bg-primary bg-opacity-20 hover:bg-opacity-30 transition-colors">
                        <RiLinkedinFill className='text-xs text-white'/>
                    </a>
                </div>
            </div>
        </div>
    </div>
  )
}

export default TopInfo
