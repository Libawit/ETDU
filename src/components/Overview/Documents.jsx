import React from 'react'
import { RiCheckLine, RiInformationLine } from 'react-icons/ri';
const Documents = () => {
  return (
    <section class="py-16 bg-white">
    <div class="container mx-auto px-4">
        <h2 class="text-3xl font-bold mb-12 text-center text-gray-800">Required Documents</h2>
        
        <div class="max-w-4xl mx-auto">
            <div class="bg-white rounded-lg shadow-md overflow-hidden">
                <div class="p-8">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h3 class="text-xl font-semibold mb-6">Academic Documents</h3>
                            <ul class="space-y-4">
                                <li class="flex items-start">
                                    <div class="w-6 h-6 flex items-center justify-center bg-gray-200 rounded-full mr-3 mt-0.5 text-primary">
                                        <RiCheckLine />
                                    </div>
                                    <div>
                                        <span class="font-medium">Academic Transcripts</span>
                                        <p class="text-sm text-gray-600 mt-1">Official transcripts from all previously attended educational institutions</p>
                                    </div>
                                </li>
                                <li class="flex items-start">
                                    <div class="w-6 h-6 flex items-center justify-center bg-gray-200 rounded-full mr-3 mt-0.5 text-primary">
                                        <RiCheckLine />
                                    </div>
                                    <div>
                                        <span class="font-medium">Diploma/Degree Certificates</span>
                                        <p class="text-sm text-gray-600 mt-1">Copies of all earned diplomas or degree certificates</p>
                                    </div>
                                </li>
                                <li class="flex items-start">
                                    <div class="w-6 h-6 flex items-center justify-center bg-gray-200 rounded-full mr-3 mt-0.5 text-primary">
                                        <RiCheckLine />
                                    </div>
                                    <div>
                                        <span class="font-medium">Standardized Test Scores</span>
                                        <p class="text-sm text-gray-600 mt-1">English proficiency test results (TOEFL/IELTS) if applicable</p>
                                    </div>
                                </li>
                                <li class="flex items-start">
                                    <div class="w-6 h-6 flex items-center justify-center bg-gray-200 rounded-full mr-3 mt-0.5 text-primary">
                                        <RiCheckLine />
                                    </div>
                                    <div>
                                        <span class="font-medium">Research Proposal</span>
                                        <p class="text-sm text-gray-600 mt-1">For graduate programs only (3-5 pages)</p>
                                    </div>
                                </li>
                            </ul>
                            
                            <h3 class="text-xl font-semibold mb-6 mt-10">Personal Documents</h3>
                            <ul class="space-y-4">
                                <li class="flex items-start">
                                    <div class="w-6 h-6 flex items-center justify-center bg-gray-200 rounded-full mr-3 mt-0.5 text-primary">
                                        <RiCheckLine />
                                    </div>
                                    <div>
                                        <span class="font-medium">Identification</span>
                                        <p class="text-sm text-gray-600 mt-1">National ID card or passport (valid for at least 6 months)</p>
                                    </div>
                                </li>
                                <li class="flex items-start">
                                    <div class="w-6 h-6 flex items-center justify-center bg-gray-200 rounded-full mr-3 mt-0.5 text-primary">
                                        <RiCheckLine />
                                    </div>
                                    <div>
                                        <span class="font-medium">Photographs</span>
                                        <p class="text-sm text-gray-600 mt-1">Recent passport-sized photographs (4 copies)</p>
                                    </div>
                                </li>
                                <li class="flex items-start">
                                    <div class="w-6 h-6 flex items-center justify-center bg-gray-200 rounded-full mr-3 mt-0.5 text-primary">
                                        <RiCheckLine />
                                    </div>
                                    <div>
                                        <span class="font-medium">Birth Certificate</span>
                                        <p class="text-sm text-gray-600 mt-1">Original or certified copy</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        
                        <div>
                            <h3 class="text-xl font-semibold mb-6">Professional Documents</h3>
                            <ul class="space-y-4">
                                <li class="flex items-start">
                                    <div class="w-6 h-6 flex items-center justify-center bg-gray-200 rounded-full mr-3 mt-0.5 text-primary">
                                        <RiCheckLine />
                                    </div>
                                    <div>
                                        <span class="font-medium">Recommendation Letters</span>
                                        <p class="text-sm text-gray-600 mt-1">Two letters for undergraduate, three for graduate programs</p>
                                    </div>
                                </li>
                                <li class="flex items-start">
                                    <div class="w-6 h-6 flex items-center justify-center bg-gray-200 rounded-full mr-3 mt-0.5 text-primary">
                                        <RiCheckLine />
                                    </div>
                                    <div>
                                        <span class="font-medium">Resume/CV</span>
                                        <p class="text-sm text-gray-600 mt-1">Detailed professional history and qualifications</p>
                                    </div>
                                </li>
                                <li class="flex items-start">
                                    <div class="w-6 h-6 flex items-center justify-center bg-gray-200 rounded-full mr-3 mt-0.5 text-primary">
                                        <RiCheckLine />
                                    </div>
                                    <div>
                                        <span class="font-medium">Military Service Record</span>
                                        <p class="text-sm text-gray-600 mt-1">For current military personnel or veterans</p>
                                    </div>
                                </li>
                                <li class="flex items-start">
                                    <div class="w-6 h-6 flex items-center justify-center bg-gray-200 rounded-full mr-3 mt-0.5 text-primary">
                                        <RiCheckLine />
                                    </div>
                                    <div>
                                        <span class="font-medium">Security Clearance</span>
                                        <p class="text-sm text-gray-600 mt-1">Required for certain specialized programs</p>
                                    </div>
                                </li>
                            </ul>
                            
                            <h3 class="text-xl font-semibold mb-6 mt-10">Medical Documents</h3>
                            <ul class="space-y-4">
                                <li class="flex items-start">
                                    <div class="w-6 h-6 flex items-center justify-center bg-gray-200 rounded-full mr-3 mt-0.5 text-primary">
                                        <RiCheckLine />
                                    </div>
                                    <div>
                                        <span class="font-medium">Medical Examination Report</span>
                                        <p class="text-sm text-gray-600 mt-1">Comprehensive health assessment from approved medical facility</p>
                                    </div>
                                </li>
                                <li class="flex items-start">
                                    <div class="w-6 h-6 flex items-center justify-center bg-gray-200 rounded-full mr-3 mt-0.5 text-primary">
                                        <RiCheckLine />
                                    </div>
                                    <div>
                                        <span class="font-medium">Immunization Records</span>
                                        <p class="text-sm text-gray-600 mt-1">Proof of required vaccinations</p>
                                    </div>
                                </li>
                                <li class="flex items-start">
                                    <div class="w-6 h-6 flex items-center justify-center bg-gray-200 rounded-full mr-3 mt-0.5 text-primary">
                                        <RiCheckLine />
                                    </div>
                                    <div>
                                        <span class="font-medium">Vision & Hearing Test Results</span>
                                        <p class="text-sm text-gray-600 mt-1">From certified medical professional</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="mt-10 pt-6 border-t border-gray-200">
                        <h3 class="text-xl font-semibold mb-4">Document Submission Guidelines</h3>
                        <ul class="space-y-3">
                            <li class="flex items-start">
                                <div class="w-5 h-5 flex items-center justify-center mr-3 mt-0.5 text-primary">
                                    <RiInformationLine />
                                </div>
                                <span>All documents must be submitted in original form or as certified copies</span>
                            </li>
                            <li class="flex items-start">
                                <div class="w-5 h-5 flex items-center justify-center mr-3 mt-0.5 text-primary">
                                    <RiInformationLine />
                                </div>
                                <span>Documents in languages other than English or Amharic must be accompanied by certified translations</span>
                            </li>
                            <li class="flex items-start">
                                <div class="w-5 h-5 flex items-center justify-center mr-3 mt-0.5 text-primary">
                                    <RiInformationLine />
                                </div>
                                <span>Incomplete applications will not be processed</span>
                            </li>
                        </ul>
                        
                        
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
  )
}

export default Documents
