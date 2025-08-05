import React from 'react'
import { RiArrowDownSLine, RiUploadCloudLine } from 'react-icons/ri';

const ContactForm = () => {
  return (
    <div id="contact-form" class="container mx-auto px-4 py-12">
    <div class="max-w-5xl mx-auto">
        <div class="text-center mb-10">
            <h2 class="text-3xl font-bold text-gray-900 mb-4">Get in Touch</h2>
            <p class="text-gray-600 max-w-2xl mx-auto">We're here to help and answer any questions you might have. Please feel free to contact us using the form below.</p>
        </div>
        <div class="bg-white rounded-lg shadow-md overflow-hidden">
            <div id="form-general" class="tab-content active p-6">
                <form>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label for="name-general" class="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                            <input type="text" id="name-general" class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" required />
                        </div>
                        <div>
                            <label for="email-general" class="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                            <input type="email" id="email-general" class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" required />
                        </div>
                        <div>
                            <label for="phone-general" class="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                            <input type="tel" id="phone-general" class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
                        </div>
                        <div>
                            <label for="department-general" class="block text-sm font-medium text-gray-700 mb-1">Department</label>
                            <div class="relative">
                                <select id="department-general" class="block w-full pl-4 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-primary focus:border-primary rounded appearance-none">
                                    <option value="" selected>Select Department</option>
                                    <option value="academic">Academic Affairs</option>
                                    <option value="admissions">Admissions</option>
                                    <option value="student">Student Services</option>
                                    <option value="research">Research Department</option>
                                    <option value="administration">Administration</option>
                                    <option value="other">Other</option>
                                </select>
                                <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                                    <div class="w-4 h-4 flex items-center justify-center">
                                        <RiArrowDownSLine />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="mb-6">
                        <label for="subject-general" class="block text-sm font-medium text-gray-700 mb-1">Subject *</label>
                        <input type="text" id="subject-general" class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" required />
                    </div>
                    <div class="mb-6">
                        <label for="message-general" class="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                        <textarea id="message-general" rows="5" class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" required></textarea>
                    </div>
                    <div class="mb-6">
                        <label for="file-general" class="block text-sm font-medium text-gray-700 mb-1">Attachment (Optional)</label>
                        <div class="flex items-center justify-center w-full">
                            <label for="file-general" class="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                                <div class="flex flex-col items-center justify-center pt-5 pb-6">
                                    <div class="w-10 h-10 flex items-center justify-center text-gray-400 mb-2">
                                        <RiUploadCloudLine className="text-2xl" />
                                    </div>
                                    <p class="mb-2 text-sm text-gray-500"><span class="font-semibold">Click to upload</span> or drag and drop</p>
                                    <p class="text-xs text-gray-500">PDF, DOC, DOCX, JPG or PNG (MAX. 5MB)</p>
                                </div>
                                <input id="file-general" type="file" class="hidden" />
                            </label>
                        </div>
                    </div>
                    <div class="mb-6">
                        <label class="custom-checkbox flex items-start">
                            <input type="checkbox" required />
                            <span class="checkmark mt-0.5 mr-2"></span>
                            <span class="text-sm text-gray-700">I agree to the <a href="#" class="text-primary hover:underline">Privacy Policy</a> and consent to the processing of my personal data as described therein. *</span>
                        </label>
                    </div>
                    <div class="flex justify-center">
                        <button type="submit" class="bg-primary text-white px-8 py-3 !rounded-[8px] whitespace-nowrap font-medium hover:bg-secondary transition-colors">
                            Submit Message
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</div>
  )
}

export default ContactForm
