import React from 'react'
import { RiEyeLine, RiFlagLine } from 'react-icons/ri';

const Statement = () => {
  return (
    <section class="py-16 bg-white">
        <div class="container mx-auto px-4">
            <div class="max-w-4xl mx-auto">
                <div class="bg-gray-50 rounded-lg p-8 mb-16 shadow-md">
                    <div class="flex flex-col md:flex-row items-center md:items-start gap-8">
                        <div class="w-20 h-20 flex items-center justify-center bg-gray-200 rounded-full flex-shrink-0">
                            <RiFlagLine className="text-primary text-3xl" />
                        </div>
                        <div>
                            <h2 class="text-3xl font-bold text-gray-800 mb-4">Our Mission</h2>
                            <div class="text-lg font-medium text-primary mb-6 border-l-4 border-primary pl-4 italic">
                                "To develop ethical, innovative, and strategically minded defense leaders through excellence in education, research, and training that advances national security and promotes peace."
                            </div>
                            <p class="text-gray-600 mb-4">The Ethiopian Defense University is committed to providing world-class military and academic education that equips our students with the knowledge, skills, and character needed to lead Ethiopia's defense forces with integrity and excellence.</p>
                            <p class="text-gray-600 mb-4">Our mission guides every aspect of our operations, from curriculum development to faculty selection, research initiatives, and leadership training programs. We strive to balance theoretical knowledge with practical experience, ensuring our graduates are prepared to address complex security challenges in an ever-changing global environment.</p>
                            <p class="text-gray-600">Through our mission, we serve not only the defense forces but also contribute to Ethiopia's broader national development goals by fostering a culture of excellence, innovation, and ethical leadership.</p>
                        </div>
                    </div>
                </div>
                
                <div class="bg-primary/5 rounded-lg p-8 mb-16 shadow-md">
                    <div class="flex flex-col md:flex-row items-center md:items-start gap-8">
                        <div class="w-20 h-20 flex items-center justify-center bg-gray-200 rounded-full flex-shrink-0">
                            <RiEyeLine className="text-primary text-3xl" />
                        </div>
                        <div>
                            <h2 class="text-3xl font-bold text-gray-800 mb-4">Our Vision</h2>
                            <div class="text-lg font-medium text-primary mb-6 border-l-4 border-primary pl-4 italic">
                                "To be Africa's premier defense university, recognized globally for excellence in military education, innovative research, and developing leaders who uphold the highest standards of professionalism and service to nation."
                            </div>
                            <p class="text-gray-600 mb-4">Ethiopian Defense University aspires to be a center of excellence that sets the standard for military education across Africa. We envision a future where our institution is internationally recognized for its academic rigor, research contributions, and the exceptional quality of its graduates.</p>
                            <p class="text-gray-600 mb-4">Our vision encompasses becoming a hub for defense and security knowledge that attracts outstanding faculty, researchers, and students from Ethiopia and beyond. We aim to foster international partnerships that enhance our educational offerings and research capabilities.</p>
                            <p class="text-gray-600">By realizing this vision, we will strengthen Ethiopia's defense capabilities while contributing to regional stability and peace through the development of professional, ethical, and strategically minded military leaders.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Statement
