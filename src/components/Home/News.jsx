import React from 'react'
import { RiCalendarLine } from 'react-icons/ri';

const News = () => {
  return (
    <section class="py-16 bg-white">
        <div class="container mx-auto px-5">
            <div class="flex flex-wrap justify-between items-center mb-10">
                <div>
                    <h2 class="text-3xl font-bold text-gray-800 mb-2">News & Announcements</h2>
                    <p class="text-gray-600">Stay updated with the latest happenings at ETDU</p>
                </div>
                <a href="#" class="text-primary font-medium flex items-center hover:underline transition-all">
                    View All News <i class="ri-arrow-right-line ml-1"></i>
                </a>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div class="bg-white rounded-lg shadow-md overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lg">
                    <div class="h-48 overflow-hidden">
                        <img src="/img/news-1.png" alt="Graduation Ceremony" class="w-full h-full object-cover object-top" />
                    </div>
                    <div class="p-6">
                        <div class="flex items-center text-gray-500 text-sm mb-3">
                            <RiCalendarLine className="mr-1" />
                            <span>April 20, 2025</span>
                        </div>
                        <h3 class="text-xl font-semibold text-gray-800 mb-2">ETDU Celebrates 250 New Graduates at Annual Ceremony</h3>
                        <p class="text-gray-600 mb-4">The Ethiopian Defense University proudly celebrated its annual graduation ceremony, honoring 250 new officers who completed various programs.</p>
                        <a href="#" class="text-primary font-medium hover:underline transition-all">Read More</a>
                    </div>
                </div>
                
                <div class="bg-white rounded-lg shadow-md overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lg">
                    <div class="h-48 overflow-hidden">
                        <img src="/img/news-2.png" alt="Research Partnership" class="w-full h-full object-cover object-top" />
                    </div>
                    <div class="p-6">
                        <div class="flex items-center text-gray-500 text-sm mb-3">
                            <RiCalendarLine className="mr-1" />
                            <span>April 15, 2025</span>
                        </div>
                        <h3 class="text-xl font-semibold text-gray-800 mb-2">New Research Partnership with International Defense Academy</h3>
                        <p class="text-gray-600 mb-4">ETDU has established a new research partnership with the International Defense Academy to collaborate on cybersecurity initiatives.</p>
                        <a href="#" class="text-primary font-medium hover:underline transition-all">Read More</a>
                    </div>
                </div>
                
                <div class="bg-white rounded-lg shadow-md overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lg">
                    <div class="h-48 overflow-hidden">
                        <img src="/img/news-3.png" alt="Training Exercise" class="w-full h-full object-cover object-top" />
                    </div>
                    <div class="p-6">
                        <div class="flex items-center text-gray-500 text-sm mb-3">
                            <RiCalendarLine className="mr-1" />
                            <span>April 10, 2025</span>
                        </div>
                        <h3 class="text-xl font-semibold text-gray-800 mb-2">Annual Joint Training Exercise Successfully Completed</h3>
                        <p class="text-gray-600 mb-4">The university's annual joint training exercise was successfully completed with participation from multiple defense units.</p>
                        <a href="#" class="text-primary font-medium hover:underline transition-all">Read More</a>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default News
