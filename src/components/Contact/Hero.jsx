import React from 'react'
import {  RiArrowLeftLine, RiMailSendLine,  RiCalendarLine } from 'react-icons/ri';

const Hero = () => {
  return (
    <div class="bg-primary text-white py-12">
    <div class="container mx-auto px-4">
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
                <a href="https://readdy.ai/home/8bdbc17c-e111-4a89-a243-ff9feb1636d9/584c54a6-170f-4a7d-9d88-08e559923ece" data-readdy="true" class="inline-flex items-center text-white mb-4 hover:underline">
                    <div class="w-5 h-5 flex items-center justify-center mr-1">
                        <RiArrowLeftLine />
                    </div>
                    Back to Original Page
                </a>
                <h1 class="text-3xl md:text-4xl font-bold mb-2">Contact Us</h1>
                <p class="text-lg text-white/80">Get in touch with Ethiopian Defense University</p>
            </div>
            <div class="mt-6 md:mt-0 flex flex-col sm:flex-row gap-4">
                <a href="#contact-form" class="bg-white text-primary px-6 py-3 rounded-[8px] whitespace-nowrap font-medium flex items-center justify-center">
                    <div class="w-5 h-5 flex items-center justify-center mr-2">
                        <RiMailSendLine />
                    </div>
                    Send Message
                </a>
                <a href="#schedule-appointment" class="bg-primary border border-white text-white px-6 py-3 rounded-[8px] whitespace-nowrap font-medium flex items-center justify-center">
                    <div class="w-5 h-5 flex items-center justify-center mr-2">
                        <RiCalendarLine />
                    </div>
                    Schedule Appointment
                </a>
            </div>
        </div>
    </div>
</div>
  )
}

export default Hero
