import React from 'react'

const Overview = () => {
  return (
    <section class="py-16 bg-white">
        <div class="container mx-auto px-4">
            <div class="max-w-3xl mx-auto">
                <div class="text-center mb-12">
                    <h2 class="text-3xl font-bold text-gray-800 mb-4">Historical Overview</h2>
                    <p class="text-gray-600">The Ethiopian Defense University has evolved through significant historical periods, transforming from a military training academy to a comprehensive defense education institution.</p>
                </div>
                <div class="bg-gray-50 rounded-lg p-8 shadow-md">
                    <div class="flex flex-col md:flex-row items-start gap-8">
                        <div class="w-full md:w-1/3">
                            <img src="/img/history-2.jpg" alt="Founding of Ethiopian Defense University" class="w-full h-auto rounded-lg shadow-md object-cover" />
                        </div>
                        <div class="w-full md:w-2/3">
                           <h3 class="text-2xl font-bold text-gray-800 mb-3">From Humble Beginnings</h3>
                           <p class="text-gray-600 mb-4">The Ethiopian Defence University (EDU) was established in 1993 E.C. (2000/2001 G.C.) as a premier military higher education institution under the Ministry of Defence.</p>
                           <p class="text-gray-600 mb-4">Its creation was part of Ethiopia’s broader military reform and modernization efforts, aimed at strengthening the professional capacity of the country’s armed forces through advanced education, research, and leadership training.</p>
                           <p class="text-gray-600">The EDU was founded to consolidate various military training academies and colleges under a unified university system, ensuring standardized and high-quality military education. It was designed to produce well-trained officers capable of addressing Ethiopia’s national security challenges with strategic, operational, and tactical expertise.</p>
                        </div>
                    </div>
                </div>
           </div>
        </div>
    </section>
  )
}

export default Overview
