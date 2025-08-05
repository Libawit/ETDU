import React from 'react'
import { RiStarFill } from 'react-icons/ri';

const Visitor = () => {
  return (
    <section class="py-12 bg-gray-50">
<div class="container mx-auto px-4">
<h2 class="text-3xl font-bold text-center mb-4">Visitor Experiences</h2>
<p class="text-gray-600 text-center max-w-3xl mx-auto mb-12">Hear what visitors and prospective students have to say about their campus tour experience at Ethiopian Defense University.</p>
<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
<div class="bg-white rounded-lg shadow-md p-6">
<div class="flex mb-4">
<RiStarFill className="text-yellow-400" />
<RiStarFill className="text-yellow-400" />
<RiStarFill className="text-yellow-400" />
<RiStarFill className="text-yellow-400" />
<RiStarFill className="text-yellow-400" />
</div>
<p class="text-gray-600 mb-6">"The virtual campus tour provided an excellent overview of ETDU's facilities. I was particularly impressed by the simulation center and tactical training areas. This tour helped me make my decision to apply."</p>
<div class="flex items-center">
<div class="w-12 h-12 rounded-full overflow-hidden mr-4">
<img src="/img/v-2.jpg" alt="Dawit Mekonnen" class="w-full h-full object-cover" />
</div>
<div>
<h4 class="font-medium">Dawit Mekonnen</h4>
<p class="text-sm text-gray-500">Prospective Student</p>
</div>
</div>
</div>
<div class="bg-white rounded-lg shadow-md p-6">
<div class="flex mb-4">
<RiStarFill className="text-yellow-400" />
<RiStarFill className="text-yellow-400" />
<RiStarFill className="text-yellow-400" />
<RiStarFill className="text-yellow-400" />
<RiStarFill className="text-yellow-400" />
</div>
<p class="text-gray-600 mb-6">"As a military attaché from a partner nation, I found the ETDU campus tour to be comprehensive and informative. The facilities are world-class, and the interactive elements of the tour were particularly engaging."</p>
<div class="flex items-center">
<div class="w-12 h-12 rounded-full overflow-hidden mr-4">
<img src="/img/v-1.jpg" alt="Colonel James Omondi" class="w-full h-full object-cover" />
</div>
<div>
<h4 class="font-medium">Colonel James Omondi</h4>
<p class="text-sm text-gray-500">Military Attaché, Kenya</p>
</div>
</div>
</div>
<div class="bg-white rounded-lg shadow-md p-6">
<div class="flex mb-4">
<RiStarFill className="text-yellow-400" />
<RiStarFill className="text-yellow-400" />
<RiStarFill className="text-yellow-400" />
<RiStarFill className="text-yellow-400" />
<i class="ri-star-half-fill text-yellow-400"></i>
</div>
<p class="text-gray-600 mb-6">"The 360° panoramic views were incredibly detailed and gave me a real sense of the campus environment. Major Tadesse's guided commentary was informative and answered many of my questions about student life."</p>
<div class="flex items-center">
<div class="w-12 h-12 rounded-full overflow-hidden mr-4">
<img src="/img/v-3.jpg" alt="Sara Hailu" class="w-full h-full object-cover" />
</div>
<div>
<h4 class="font-medium">Sara Hailu</h4>
<p class="text-sm text-gray-500">Graduate Applicant</p>
</div>
</div>
</div>
</div>
</div>
</section>
  )
}

export default Visitor
