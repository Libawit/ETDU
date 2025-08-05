import React from 'react'
import { RiArrowRightSLine } from 'react-icons/ri';

const Breadcrumb = () => {
  return (
    <div class="bg-gray-100 py-3">
        <div class="container mx-auto px-4">
            <div class="flex items-center text-sm">
                <a href="/" data-readdy="true" class="text-gray-600 hover:text-primary">Home</a>
                <div class="mx-2 text-gray-400">
                    <RiArrowRightSLine />
                </div>
                <a href="#" class="text-gray-600 hover:text-primary">About Us</a>
                <div class="mx-2 text-gray-400">
                    <RiArrowRightSLine />
                </div>
                <span class="text-primary font-medium">Mission & Vision</span>
            </div>
        </div>
    </div>
  )
}

export default Breadcrumb
