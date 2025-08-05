import React from 'react'

const Tour = () => {
  return (
    <section class="py-8">
        <div class="container mx-auto px-4">
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div class="lg:col-span-2">
                    <div class="bg-white rounded-lg shadow-md overflow-hidden mt-8">
                        <div class="p-6">
                            <h2 class="text-2xl font-semibold mb-4">Video Tour</h2>
                            <p class="text-gray-600 mb-6">Watch our comprehensive video tour of the Ethiopian Defense University campus, narrated by our university president.</p>
                        </div>
                        <div class="relative bg-gray-900 aspect-video">
                            <div class="absolute inset-0 flex items-center justify-center">
                                <button class="w-20 h-20 flex items-center justify-center bg-primary bg-opacity-80 rounded-full text-white hover:bg-opacity-100 transition-opacity">
                                    <i class="ri-play-fill text-4xl"></i>
                                </button>
                            </div>
                            <img src="/img/cv.jpg" alt="Video Thumbnail" class="w-full h-full object-cover opacity-70" />
                        </div>
                        <div class="p-6 border-t">
                            <div class="flex justify-between items-center">
                                <div>
                                    <h3 class="font-medium">Complete Campus Tour</h3>
                                    <p class="text-sm text-gray-500">Duration: 12:45 • Published: April 15, 2025</p>
                                </div>
                                <div class="flex space-x-3">
                                    <button class="flex items-center text-gray-700 hover:text-primary transition-colors">
                                        <div class="w-5 h-5 flex items-center justify-center mr-1">
                                            <i class="ri-download-line"></i>
                                        </div>
                                        <span>Download</span>
                                    </button>
                                    <button class="flex items-center text-gray-700 hover:text-primary transition-colors">
                                        <div class="w-5 h-5 flex items-center justify-center mr-1">
                                            <i class="ri-share-line"></i>
                                        </div>
                                        <span>Share</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="lg:col-span-1">
                    <div class="bg-white rounded-lg shadow-md overflow-hidden mb-8">
                        <div class="p-6">
                            <h2 class="text-xl font-semibold mb-4">Photo Gallery</h2>
                            <div class="grid grid-cols-2 gap-3">
                                <div class="rounded overflow-hidden">
                                    <img src="/img/cg-2.jpg" alt="Lecture Podium" class="w-full h-24 object-cover hover:scale-105 transition-transform cursor-pointer" />
                                </div>
                                <div class="rounded overflow-hidden">
                                    <img src="/img/cg-3.jpg" alt="Tactical Classroom" class="w-full h-24 object-cover hover:scale-105 transition-transform cursor-pointer" />
                                </div>
                                <div class="rounded overflow-hidden">
                                    <img src="/img/cg-4.jpg" alt="Library" class="w-full h-24 object-cover hover:scale-105 transition-transform cursor-pointer" />
                                </div>
                                <div class="rounded overflow-hidden">
                                    <img src="/img/cg-1.jpg" alt="Computer Lab" class="w-full h-24 object-cover hover:scale-105 transition-transform cursor-pointer" />
                                </div>
                            </div>
                            <div class="mt-4 text-center">
                                <button class="text-primary font-medium hover:underline">View All Photos</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Tour
