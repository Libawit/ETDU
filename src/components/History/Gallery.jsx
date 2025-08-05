import React from 'react'

const Gallery = () => {
  return (
    <section class="py-16 bg-white">
        <div class="container mx-auto px-4">
            <div class="text-center mb-12">
                <h2 class="text-3xl font-bold text-gray-800 mb-4">Photo Gallery</h2>
                <p class="text-gray-600 max-w-3xl mx-auto">A visual journey through the history and evolution of Ethiopian Defense University.</p>
            </div>
            <div class="max-w-6xl mx-auto">
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div class="gallery-item overflow-hidden rounded-lg shadow-md transition-all duration-300">
                        <img src="/img/g-1.jpg" alt="Historical Photo 1" class="w-full h-64 object-cover" />
                        <div class="p-4 bg-white">
                            <h4 class="font-medium text-gray-800">First Cadet Class (1954)</h4>
                            <p class="text-gray-600 text-sm">The inaugural class of officer cadets at the Imperial Military Academy during a formal parade.</p>
                        </div>
                    </div>
                    <div class="gallery-item overflow-hidden rounded-lg shadow-md transition-all duration-300">
                        <img src="/img/g-2.jpg" alt="Historical Photo 1" class="w-full h-64 object-cover" />
                        <div class="p-4 bg-white">
                            <h4 class="font-medium text-gray-800">Tactical Training (1960s)</h4>
                            <p class="text-gray-600 text-sm">Officers receiving tactical instruction at the expanded Military Academy facilities.</p>
                        </div>
                    </div>
                    <div class="gallery-item overflow-hidden rounded-lg shadow-md transition-all duration-300">
                        <img src="/img/g-3.jpg" alt="Historical Photo 1" class="w-full h-64 object-cover" />
                        <div class="p-4 bg-white">
                            <h4 class="font-medium text-gray-800">Graduation Ceremony (1970)</h4>
                            <p class="text-gray-600 text-sm">Officer cadets receiving their commissions during a formal graduation ceremony.</p>
                        </div>
                    </div>
                    <div class="gallery-item overflow-hidden rounded-lg shadow-md transition-all duration-300">
                        <img src="/img/g-4.jpg" alt="Historical Photo 1" class="w-full h-64 object-cover" />
                        <div class="p-4 bg-white">
                            <h4 class="font-medium text-gray-800">Field Training (1980s)</h4>
                            <p class="text-gray-600 text-sm">Military academy students participating in field exercises during the revolutionary period.</p>
                        </div>
                    </div>
                    <div class="gallery-item overflow-hidden rounded-lg shadow-md transition-all duration-300">
                        <img src="/img/g-5.jpg" alt="Historical Photo 1" class="w-full h-64 object-cover" />
                        <div class="p-4 bg-white">
                            <h4 class="font-medium text-gray-800">Modern Education (1990s)</h4>
                            <p class="text-gray-600 text-sm">The transition to modern educational methods with the introduction of computer technology.</p>
                        </div>
                    </div>
                    <div class="gallery-item overflow-hidden rounded-lg shadow-md transition-all duration-300">
                        <img src="/img/g-6.jpg" alt="Historical Photo 1" class="w-full h-64 object-cover" />
                        <div class="p-4 bg-white">
                            <h4 class="font-medium text-gray-800">Defense College Inauguration (2002)</h4>
                            <p class="text-gray-600 text-sm">The official inauguration ceremony of the Ethiopian Defense College facilities.</p>
                        </div>
                    </div>
                    <div class="gallery-item overflow-hidden rounded-lg shadow-md transition-all duration-300">
                        <img src="/img/g-7.jpg" alt="Historical Photo 1" class="w-full h-64 object-cover" />
                        <div class="p-4 bg-white">
                            <h4 class="font-medium text-gray-800">Research Facilities (2010)</h4>
                            <p class="text-gray-600 text-sm">Modern research facilities established as part of the university's academic expansion.</p>
                        </div>
                    </div>
                    <div class="gallery-item overflow-hidden rounded-lg shadow-md transition-all duration-300">
                        <img src="/img/g-8.jpg" alt="Historical Photo 1" class="w-full h-64 object-cover" />
                        <div class="p-4 bg-white">
                            <h4 class="font-medium text-gray-800">International Conference (2015)</h4>
                            <p class="text-gray-600 text-sm">Ethiopian Defense University hosting an international defense and security conference.</p>
                        </div>
                    </div>
                    <div class="gallery-item overflow-hidden rounded-lg shadow-md transition-all duration-300">
                        <img src="/img/g-9.jpg" alt="Historical Photo 1" class="w-full h-64 object-cover" />
                        <div class="p-4 bg-white">
                            <h4 class="font-medium text-gray-800">Modern Campus (2020)</h4>
                            <p class="text-gray-600 text-sm">Aerial view of the expanded Ethiopian Defense University campus and facilities.</p>
                        </div>
                    </div>
                </div>
                <div class="mt-8 text-center">
                    <a href="#" class="inline-block bg-primary hover:bg-primary/90 text-white font-medium py-3 px-8 rounded shadow-lg transition-all whitespace-nowrap !rounded-button">
                    View Complete Gallery
                    </a>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Gallery
