import React from 'react'
import { RiBuildingLine, RiCheckboxCircleLine, RiUserLine, RiGroupLine, RiHeartPulseLine, RiStackLine } from 'react-icons/ri';
const CollegeCards = () => {
  return (
    <section class="py-16 bg-gray-50">
 <div class="container mx-auto px-4">
<div class="flex flex-col md:flex-row justify-between items-center mb-12">
<div>
<h2 class="text-3xl font-bold text-gray-800 mb-2">Explore Our Colleges</h2>
<p class="text-gray-600">Discover the academic units that make up Ethiopian Defense University</p>
</div>

</div>

<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

<div class="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300">
<div class="h-56 overflow-hidden">
<img src="/img/ce.jpg" alt="College of Engineering" class="w-full h-full object-cover object-top" />
</div>
<div class="p-6">
<div class="flex items-center mb-4">
<div class="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center mr-4">
<div class="w-6 h-6 flex items-center justify-center">
<RiBuildingLine className="text-primary" />
</div>
</div>
<h3 class="text-xl font-bold text-gray-800">College of Engineering</h3>
</div>
<p class="text-gray-600 mb-4">Offering specialized programs in military engineering, civil engineering, mechanical engineering, and electrical engineering with defense applications.</p>
<div class="mb-4">
<h4 class="text-sm font-semibold text-gray-700 mb-2">Key Programs:</h4>
<ul class="space-y-1">
<li class="flex items-center text-sm text-gray-600">
<div class="w-4 h-4 flex items-center justify-center mr-2 text-primary">
<RiCheckboxCircleLine />
</div>
Military Infrastructure Engineering
</li>
<li class="flex items-center text-sm text-gray-600">
<div class="w-4 h-4 flex items-center justify-center mr-2 text-primary">
<RiCheckboxCircleLine />
</div>
Defense Systems Engineering
</li>
<li class="flex items-center text-sm text-gray-600">
<div class="w-4 h-4 flex items-center justify-center mr-2 text-primary">
<RiCheckboxCircleLine />
</div>
Communications & Electronics
</li>
</ul>
</div>
<div class="flex justify-between items-center text-sm text-gray-500 mb-6">
<div class="flex items-center">
<div class="w-4 h-4 flex items-center justify-center mr-1">
<RiUserLine />
</div>
<span>45 Faculty Members</span>
</div>
<div class="flex items-center">
<div class="w-4 h-4 flex items-center justify-center mr-1">
<RiGroupLine />
</div>
<span>1:12 Faculty Ratio</span>
</div>
</div>
<a href="#" class="block text-center bg-primary hover:bg-primary/90 text-white py-2 rounded-[8px] whitespace-nowrap">Visit College</a>
</div>
</div>



<div class="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300">
<div class="h-56 overflow-hidden">
<img src="/img/ch.jpg" alt="College of Health Sciences" class="w-full h-full object-cover object-top" />
</div>
<div class="p-6">
<div class="flex items-center mb-4">
<div class="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center mr-4">
<div class="w-6 h-6 flex items-center justify-center">
<RiHeartPulseLine className="text-primary" />
</div>
</div>
<h3 class="text-xl font-bold text-gray-800">College of Health Sciences</h3>
</div>
<p class="text-gray-600 mb-4">Providing education in military medicine, emergency response, field medical operations, and healthcare management for defense contexts.</p>
<div class="mb-4">
<h4 class="text-sm font-semibold text-gray-700 mb-2">Key Programs:</h4>
<ul class="space-y-1">
<li class="flex items-center text-sm text-gray-600">
<div class="w-4 h-4 flex items-center justify-center mr-2 text-primary">
<RiCheckboxCircleLine />
</div>
Military Medicine
</li>
<li class="flex items-center text-sm text-gray-600">
<div class="w-4 h-4 flex items-center justify-center mr-2 text-primary">
<RiCheckboxCircleLine />
</div>
Combat Medical Support
</li>
<li class="flex items-center text-sm text-gray-600">
<div class="w-4 h-4 flex items-center justify-center mr-2 text-primary">
<RiCheckboxCircleLine />
</div>
Healthcare Administration
</li>
</ul>
</div>
<div class="flex justify-between items-center text-sm text-gray-500 mb-6">
<div class="flex items-center">
<div class="w-4 h-4 flex items-center justify-center mr-1">
<RiUserLine />
</div>
<span>38 Faculty Members</span>
</div>
<div class="flex items-center">
<div class="w-4 h-4 flex items-center justify-center mr-1">
<RiGroupLine />
</div>
<span>1:8 Faculty Ratio</span>
</div>
</div>
<a href="#" class="block text-center bg-primary hover:bg-primary/90 text-white py-2 rounded-[8px] whitespace-nowrap">Visit College</a>
</div>
</div>


<div class="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300">
<div class="h-56 overflow-hidden">
<img src="/img/cr.jpg" alt="College of Resource Management" class="w-full h-full object-cover object-top" />
</div>
<div class="p-6">
<div class="flex items-center mb-4">
<div class="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center mr-4">
<div class="w-6 h-6 flex items-center justify-center">
<RiStackLine className="text-primary" />
</div>
</div>
<h3 class="text-xl font-bold text-gray-800">College of Resource Management</h3>
</div>
<p class="text-gray-600 mb-4">Specializing in logistics, supply chain management, defense economics, and resource allocation for military operations.</p>
<div class="mb-4">
<h4 class="text-sm font-semibold text-gray-700 mb-2">Key Programs:</h4>
<ul class="space-y-1">
<li class="flex items-center text-sm text-gray-600">
<div class="w-4 h-4 flex items-center justify-center mr-2 text-primary">
<RiCheckboxCircleLine />
</div>
Military Logistics
</li>
<li class="flex items-center text-sm text-gray-600">
<div class="w-4 h-4 flex items-center justify-center mr-2 text-primary">
<RiCheckboxCircleLine />
</div>
Defense Economics
</li>
<li class="flex items-center text-sm text-gray-600">
<div class="w-4 h-4 flex items-center justify-center mr-2 text-primary">
<RiCheckboxCircleLine />
</div>
Supply Chain Management
</li>
</ul>
</div>
<div class="flex justify-between items-center text-sm text-gray-500 mb-6">
<div class="flex items-center">
<div class="w-4 h-4 flex items-center justify-center mr-1">
<RiUserLine />
</div>
<span>36 Faculty Members</span>
</div>
<div class="flex items-center">
<div class="w-4 h-4 flex items-center justify-center mr-1">
<RiGroupLine />
</div>
<span>1:16 Faculty Ratio</span>
</div>
</div>
<a href="#" class="block text-center bg-primary hover:bg-primary/90 text-white py-2 rounded-[8px] whitespace-nowrap">Visit College</a>
</div>
</div>

</div>
</div>
</section>
  )
}

export default CollegeCards
