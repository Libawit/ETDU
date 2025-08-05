import React from 'react'
import { RiArrowRightLine } from 'react-icons/ri';

const About = () => {
  return (
    <section class="py-16">
        <div class="container mx-auto px-4">
            <div class="flex flex-col md:flex-row items-center gap-12">
                <div class="md:w-1/2">
                    <img src="img/about-img.png" alt="About ETDU" class="rounded-lg shadow-md w-full h-auto object-cover"/>
                </div>
                <div class="md:w-1/2">
                    <h2 class="text-3xl font-bold mb-6 text-gray-800">About Ethiopian Defense University</h2>
                    <p class="text-gray-600 mb-4">Founded in 1987, Ethiopian Defense University (ETDU) has been at the forefront of defense education in East Africa for over three decades. Our institution combines rigorous academic training with military discipline to develop leaders who excel in both strategic thinking and tactical execution.</p>
                    <p class="text-gray-600 mb-6">We are committed to providing world-class education that prepares our graduates to address complex national security challenges while upholding the highest standards of professionalism and ethics.</p>
                    <div class="flex flex-wrap gap-4">
                        <a href="#" class="flex items-center text-primary font-medium hover:underline">
                            <span>Our Mission</span>
                            <div class="w-4 h-4 flex items-center justify-center ml-1">
                                <RiArrowRightLine />
                            </div>
                        </a>
                        <a href="#" class="flex items-center text-primary font-medium hover:underline">
                            <span>Our History</span>
                            <div class="w-4 h-4 flex items-center justify-center ml-1">
                                <RiArrowRightLine />
                            </div>
                        </a>
                        <a href="#" class="flex items-center text-primary font-medium hover:underline">
                            <span>Leadership</span>
                            <div class="w-4 h-4 flex items-center justify-center ml-1">
                                <RiArrowRightLine />
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default About
