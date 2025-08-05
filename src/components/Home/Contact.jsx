import React from 'react'
import { RiMapPinLine, RiPhoneLine, RiMailLine } from 'react-icons/ri';


const Contact = () => {
  return (
    <section class="py-20">
        <div class="container mx-auto px-4">
            <h2 class="text-3xl md:text-4xl font-bold text-center mb-12">Contact Us</h2>
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div class="bg-white p-8 rounded-lg shadow-custom">
                    <h3 class="text-2xl font-bold mb-6">Get in Touch</h3>
                    <form>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div>
                                <label for="name" class="block font-medium mb-2">Full Name</label>
                                <input 
                                    type="text" 
                                    id="name" 
                                    placeholder="Your name"
                                    class="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary focus:ring-0 focus:shadow-focus transition-all"
                                />
                            </div>
                            <div>
                                <label for="email" class="block font-medium mb-2">Email Address</label>
                                <input 
                                    type="email" 
                                    id="email" 
                                    placeholder="Your email"
                                    class="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary focus:ring-0 focus:shadow-focus transition-all"
                                />
                            </div>
                        </div>
                        <div class="mb-6">
                            <label for="subject" class="block font-medium mb-2">Subject</label>
                            <input 
                                type="text" 
                                id="subject" 
                                placeholder="Subject"
                                class="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary focus:ring-0 focus:shadow-focus transition-all"
                            />
                        </div>
                        <div class="mb-6">
                            <label for="message" class="block font-medium mb-2">Message</label>
                            <textarea 
                                id="message" 
                                rows="5" 
                                placeholder="Your message"
                                class="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary focus:ring-0 focus:shadow-focus transition-all min-h-[120px]"
                            ></textarea>
                        </div>
                        <button 
                            type="submit" 
                            class="bg-primary text-white px-6 py-3 rounded-lg border-2 border-primary font-medium hover:bg-[#093354] hover:border-[#093354] transition-colors"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
                <div class="bg-white p-8 rounded-lg shadow-custom h-full">
                    <h3 class="text-2xl font-bold mb-6">Our Location</h3>
                    <div class="h-64 bg-gray-100 rounded-lg overflow-hidden mb-8">
                        <div 
                            class="w-full h-full bg-[url('/img/map.png')] bg-cover bg-center"
                        ></div>
                    </div>
                    <div class="space-y-6">
                        <div class="flex">
                            <RiMapPinLine className='text-primary text-xl mt-1 mr-4'/>
                            <div>
                                <h4 class="font-bold">Address</h4>
                                <p class="text-gray-600 text-sm mt-1">
                                    Ethiopian Defense University<br></br>
                                    Bishoftu Road, Addis Ababa<br></br>
                                    Ethiopia
                                </p>
                            </div>
                        </div>
                        <div class="flex">
                            <RiPhoneLine className='text-primary text-xl mt-1 mr-4'/>
                            <div>
                                <h4 class="font-bold">Phone</h4>
                                <p class="text-gray-600 text-sm mt-1">+251 111 234 567</p>
                            </div>
                        </div>
                        <div class="flex">
                            <RiMailLine className='text-primary text-xl mt-1 mr-4'/>
                            <div>
                                <h4 class="font-bold">Email</h4>
                                <p class="text-gray-600 text-sm mt-1">info@etdu.edu.et</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Contact
