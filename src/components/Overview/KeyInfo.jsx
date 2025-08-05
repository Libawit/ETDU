import React from 'react'
import { RiCheckboxCircleLine, RiCalendarLine, RiUserSettingsLine, RiCustomerService2Line, RiMapPinLine, RiPhoneLine, RiMailLine, RiTimeLine} from 'react-icons/ri';

const KeyInfo = () => {
  return (
    <section class="py-16 bg-white">
    <div class="container mx-auto px-4">
        <h2 class="text-3xl font-bold mb-12 text-center text-gray-800">Key Information</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition">
                <div class="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-6 mx-auto">
                    <div class="w-8 h-8 flex items-center justify-center text-primary">
                        <RiCalendarLine className="text-2xl" />
                    </div>
                </div>
                <h3 class="text-xl font-semibold mb-4 text-center">Application Deadlines</h3>
                <ul class="space-y-4">
                    <li class="flex items-start">
                        <div class="w-5 h-5 flex items-center justify-center mr-3 mt-0.5 text-primary">
                            <RiCheckboxCircleLine />
                        </div>
                        <div>
                            <span class="font-medium">May 15, 2025</span>
                            <p class="text-gray-600 text-sm">Undergraduate Programs</p>
                        </div>
                    </li>
                    <li class="flex items-start">
                        <div class="w-5 h-5 flex items-center justify-center mr-3 mt-0.5 text-primary">
                            <RiCheckboxCircleLine />
                        </div>
                        <div>
                            <span class="font-medium">April 30, 2025</span>
                            <p class="text-gray-600 text-sm">Graduate Programs</p>
                        </div>
                    </li>
                    <li class="flex items-start">
                        <div class="w-5 h-5 flex items-center justify-center mr-3 mt-0.5 text-primary">
                            <RiCheckboxCircleLine />
                        </div>
                        <div>
                            <span class="font-medium">Rolling Admissions</span>
                            <p class="text-gray-600 text-sm">Short Courses & Professional Development</p>
                        </div>
                    </li>
                    <li class="flex items-start">
                        <div class="w-5 h-5 flex items-center justify-center mr-3 mt-0.5 text-primary">
                            <RiCheckboxCircleLine />
                        </div>
                        <div>
                            <span class="font-medium">September 5, 2025</span>
                            <p class="text-gray-600 text-sm">Fall Semester Begins</p>
                        </div>
                    </li>
                </ul>
            </div>
            
            <div class="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition">
                <div class="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-6 mx-auto">
                    <div class="w-8 h-8 flex items-center justify-center text-primary">
                        <RiUserSettingsLine className="text-2xl" />
                    </div>
                </div>
                <h3 class="text-xl font-semibold mb-4 text-center">Eligibility Requirements</h3>
                <ul class="space-y-4">
                    <li class="flex items-start">
                        <div class="w-5 h-5 flex items-center justify-center mr-3 mt-0.5 text-primary">
                            <RiCheckboxCircleLine />
                        </div>
                        <div>
                            <span class="font-medium">Ethiopian Citizenship</span>
                            <p class="text-gray-600 text-sm">Required for all military programs</p>
                        </div>
                    </li>
                    <li class="flex items-start">
                        <div class="w-5 h-5 flex items-center justify-center mr-3 mt-0.5 text-primary">
                            <RiCheckboxCircleLine />
                        </div>
                        <div>
                            <span class="font-medium">Age Requirements</span>
                            <p class="text-gray-600 text-sm">18-24 for undergraduate, 22-35 for graduate</p>
                        </div>
                    </li>
                    <li class="flex items-start">
                        <div class="w-5 h-5 flex items-center justify-center mr-3 mt-0.5 text-primary">
                            <RiCheckboxCircleLine />
                        </div>
                        <div>
                            <span class="font-medium">Academic Standing</span>
                            <p class="text-gray-600 text-sm">Minimum GPA of 3.0 or equivalent</p>
                        </div>
                    </li>
                    <li class="flex items-start">
                        <div class="w-5 h-5 flex items-center justify-center mr-3 mt-0.5 text-primary">
                            <RiCheckboxCircleLine />
                        </div>
                        <div>
                            <span class="font-medium">Physical Fitness</span>
                            <p class="text-gray-600 text-sm">Must pass physical fitness assessment</p>
                        </div>
                    </li>
                </ul>
            </div>
            
            <div class="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition">
                <div class="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-6 mx-auto">
                    <div class="w-8 h-8 flex items-center justify-center text-primary">
                        <RiCustomerService2Line className="text-2xl" />
                    </div>
                </div>
                <h3 class="text-xl font-semibold mb-4 text-center">Contact Information</h3>
                <ul class="space-y-4">
                    <li class="flex items-start">
                        <div class="w-5 h-5 flex items-center justify-center mr-3 mt-0.5 text-primary">
                            <RiMapPinLine />
                        </div>
                        <div>
                            <span class="font-medium">Office Location</span>
                            <p class="text-gray-600 text-sm">Admissions Office, Main Campus, Addis Ababa</p>
                        </div>
                    </li>
                    <li class="flex items-start">
                        <div class="w-5 h-5 flex items-center justify-center mr-3 mt-0.5 text-primary">
                            <RiPhoneLine />
                        </div>
                        <div>
                            <span class="font-medium">Phone</span>
                            <p class="text-gray-600 text-sm">+251 111 234 567</p>
                        </div>
                    </li>
                    <li class="flex items-start">
                        <div class="w-5 h-5 flex items-center justify-center mr-3 mt-0.5 text-primary">
                            <RiMailLine />
                        </div>
                        <div>
                            <span class="font-medium">Email</span>
                            <p class="text-gray-600 text-sm">admissions@etdu.edu.et</p>
                        </div>
                    </li>
                    <li class="flex items-start">
                        <div class="w-5 h-5 flex items-center justify-center mr-3 mt-0.5 text-primary">
                            <RiTimeLine />
                        </div>
                        <div>
                            <span class="font-medium">Office Hours</span>
                            <p class="text-gray-600 text-sm">Monday-Friday: 8:00 AM - 5:00 PM</p>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    </div>
</section>
  )
}

export default KeyInfo
