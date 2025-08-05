import React from 'react'
import { RiArrowRightLine, RiTimeLine, RiMapPinLine } from 'react-icons/ri';

const Event = () => {
  return (
    <section class="py-20">
        <div class="container mx-auto px-4 max-w-6xl">
            <h2 class="text-3xl font-bold mb-12">Upcoming Events</h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                <div class="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 ease-in-out hover:shadow-lg flex">
                    <div class="bg-primary text-white p-4 min-w-[80px] flex flex-col justify-center items-center">
                        <div class="text-3xl font-bold leading-none">30</div>
                        <div class="text-xs uppercase tracking-wider">April</div>
                    </div>
                    <div class="p-5 flex-1">
                        <h3 class="text-lg font-bold mb-4">Open House for Prospective Students</h3>
                        <div class="flex items-center text-gray-700 text-sm mb-2">
                            <RiTimeLine className="mr-2" />
                            <span>10:00 AM - 3:00 PM</span>
                        </div>
                        <div class="flex items-center text-gray-700 text-sm mb-4">
                            <RiMapPinLine className="mr-2" />
                            <span>Main Campus, Addis Ababa</span>
                        </div>
                        <a href="#" class="text-primary font-medium text-sm flex items-center hover:underline">
                            Register Now <RiArrowRightLine className="ml-1"/>
                        </a>
                    </div>
                </div>
                
                <div class="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 ease-in-out hover:shadow-lg flex">
                    <div class="bg-primary text-white p-4 min-w-[80px] flex flex-col justify-center items-center">
                        <div class="text-3xl font-bold leading-none">15</div>
                        <div class="text-xs uppercase tracking-wider">May</div>
                    </div>
                    <div class="p-5 flex-1">
                        <h3 class="text-lg font-bold mb-4">International Security Conference</h3>
                        <div class="flex items-center text-gray-700 text-sm mb-2">
                            <RiTimeLine className="mr-2" />
                            <span>9:00 AM - 5:00 PM</span>
                        </div>
                        <div class="flex items-center text-gray-700 text-sm mb-4">
                            <RiMapPinLine className="mr-2" />
                            <span>Conference Center, ETDU</span>
                        </div>
                        <a href="#" class="text-primary font-medium text-sm flex items-center hover:underline">
                            Register Now <RiArrowRightLine className="ml-1"/>
                        </a>
                    </div>
                </div>
                
                <div class="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 ease-in-out hover:shadow-lg flex">
                    <div class="bg-primary text-white p-4 min-w-[80px] flex flex-col justify-center items-center">
                        <div class="text-3xl font-bold leading-none">22</div>
                        <div class="text-xs uppercase tracking-wider">May</div>
                    </div>
                    <div class="p-5 flex-1">
                        <h3 class="text-lg font-bold mb-4">Military Leadership Seminar</h3>
                        <div class="flex items-center text-gray-700 text-sm mb-2">
                            <RiTimeLine className="mr-2" />
                            <span>1:00 PM - 4:30 PM</span>
                        </div>
                        <div class="flex items-center text-gray-700 text-sm mb-4">
                            <RiMapPinLine className="mr-2" />
                            <span>Strategic Studies Building, ETDU</span>
                        </div>
                        <a href="#" class="text-primary font-medium text-sm flex items-center hover:underline">
                            Register Now <RiArrowRightLine className="ml-1"/>
                        </a>
                    </div>
                </div>
            </div>
            <div class="text-center mt-12">
                <a href="#" class="bg-primary text-white px-6 py-3 rounded-[8px] whitespace-nowrap hover:bg-primary/90 transition">View All Events</a>
            </div>
        </div>
    </section>
  )
}

export default Event
