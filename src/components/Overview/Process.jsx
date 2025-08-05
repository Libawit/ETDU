import React from 'react'

const Process = () => {
  return (
    <section class="py-16 bg-white">
    <div class="container mx-auto px-4">
        <h2 class="text-3xl font-bold mb-12 text-center text-gray-800">Application Process</h2>
        
        <div class="max-w-4xl mx-auto">
            <div class="relative pl-10 md:pl-0">
                <div class="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gray-200 transform -translate-x-1/2"></div>
                
                <div class="timeline-item mb-12 md:flex">
                    <div class="md:w-1/2 md:pr-12 md:text-right mb-6 md:mb-0">
                        <h3 class="text-xl font-semibold mb-2">Application Submission</h3>
                        <p class="text-gray-600">Complete and submit your application through our online portal or in person at the Admissions Office.</p>
                        <div class="mt-3 text-sm text-primary font-medium">Estimated time: 1-2 hours</div>
                    </div>
                    <div class="timeline-dot md:absolute md:left-1/2 md:transform md:-translate-x-1/2 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white mb-4 md:mb-0">
                        <span class="text-sm font-bold">1</span>
                    </div>
                    <div class="md:w-1/2 md:pl-12 hidden md:block"></div>
                </div>
                
                <div class="timeline-item mb-12 md:flex">
                    <div class="md:w-1/2 md:pr-12 hidden md:block"></div>
                    <div class="timeline-dot md:absolute md:left-1/2 md:transform md:-translate-x-1/2 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white mb-4 md:mb-0">
                        <span class="text-sm font-bold">2</span>
                    </div>
                    <div class="md:w-1/2 md:pl-12">
                        <h3 class="text-xl font-semibold mb-2">Document Verification</h3>
                        <p class="text-gray-600">Our admissions team will review your application and verify all submitted documents.</p>
                        <div class="mt-3 text-sm text-primary font-medium">Processing time: 2-3 weeks</div>
                    </div>
                </div>
                
                <div class="timeline-item mb-12 md:flex">
                    <div class="md:w-1/2 md:pr-12 md:text-right mb-6 md:mb-0">
                        <h3 class="text-xl font-semibold mb-2">Entrance Examinations</h3>
                        <p class="text-gray-600">Qualified applicants will be invited to take program-specific entrance exams testing academic aptitude and knowledge.</p>
                        <div class="mt-3 text-sm text-primary font-medium">Exam period: 1 day</div>
                    </div>
                    <div class="timeline-dot md:absolute md:left-1/2 md:transform md:-translate-x-1/2 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white mb-4 md:mb-0">
                        <span class="text-sm font-bold">3</span>
                    </div>
                    <div class="md:w-1/2 md:pl-12 hidden md:block"></div>
                </div>
                
                <div class="timeline-item mb-12 md:flex">
                    <div class="md:w-1/2 md:pr-12 hidden md:block"></div>
                    <div class="timeline-dot md:absolute md:left-1/2 md:transform md:-translate-x-1/2 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white mb-4 md:mb-0">
                        <span class="text-sm font-bold">4</span>
                    </div>
                    <div class="md:w-1/2 md:pl-12">
                        <h3 class="text-xl font-semibold mb-2">Physical Fitness Test</h3>
                        <p class="text-gray-600">Candidates must complete and pass a comprehensive physical fitness assessment and medical examination.</p>
                        <div class="mt-3 text-sm text-primary font-medium">Assessment period: 1-2 days</div>
                    </div>
                </div>
                
                <div class="timeline-item mb-12 md:flex">
                    <div class="md:w-1/2 md:pr-12 md:text-right mb-6 md:mb-0">
                        <h3 class="text-xl font-semibold mb-2">Interview</h3>
                        <p class="text-gray-600">Selected candidates will be invited for a personal interview with the admissions committee and faculty representatives.</p>
                        <div class="mt-3 text-sm text-primary font-medium">Interview duration: 30-45 minutes</div>
                    </div>
                    <div class="timeline-dot md:absolute md:left-1/2 md:transform md:-translate-x-1/2 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white mb-4 md:mb-0">
                        <span class="text-sm font-bold">5</span>
                    </div>
                    <div class="md:w-1/2 md:pl-12 hidden md:block"></div>
                </div>
                
                <div class="timeline-item md:flex">
                    <div class="md:w-1/2 md:pr-12 hidden md:block"></div>
                    <div class="timeline-dot md:absolute md:left-1/2 md:transform md:-translate-x-1/2 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white mb-4 md:mb-0">
                        <span class="text-sm font-bold">6</span>
                    </div>
                    <div class="md:w-1/2 md:pl-12">
                        <h3 class="text-xl font-semibold mb-2">Final Selection</h3>
                        <p class="text-gray-600">Admission decisions are made based on a holistic review of all application components. Successful candidates will receive an official offer letter.</p>
                        <div class="mt-3 text-sm text-primary font-medium">Decision timeframe: 2-4 weeks after interview</div>
                    </div>
                </div>
            </div>
            
            
        </div>
    </div>
</section>
  )
}

export default Process
