import React from 'react'
import { RiBuildingLine, RiMapPinLine, RiPhoneLine, RiMailLine, RiTimeLine, RiQrCodeLine, RiTeamLine, RiArrowRightLine, RiAlarmWarningLine, RiInformationLine } from 'react-icons/ri';

const ContactInfo = () => {
  return (
    <div class="container mx-auto px-4 py-12">
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">

        <div class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div class="w-12 h-12 flex items-center justify-center bg-gray-200 text-primary rounded-full mb-4">
                <RiBuildingLine className="text-xl" />
            </div>
            <h3 class="text-xl font-semibold mb-4">Main Office</h3>
            <ul class="space-y-4">
                <li class="flex items-start">
                    <div class="w-5 h-5 flex items-center justify-center text-primary mt-0.5 mr-3">
                        <RiMapPinLine />
                    </div>
                    <span class="text-gray-700">Ethiopian Defense University<br></br>Addis Ababa, Ethiopia<br></br>P.O. Box 1176</span>
                </li>
                <li class="flex items-center">
                    <div class="w-5 h-5 flex items-center justify-center text-primary mr-3">
                        <RiPhoneLine />
                    </div>
                    <span class="text-gray-700">+251 111 234 567</span>
                </li>
                <li class="flex items-center">
                    <div class="w-5 h-5 flex items-center justify-center text-primary mr-3">
                        <RiMailLine />
                    </div>
                    <span class="text-gray-700">info@etdu.edu.et</span>
                </li>
                <li class="flex items-start">
                    <div class="w-5 h-5 flex items-center justify-center text-primary mt-0.5 mr-3">
                        <RiTimeLine />
                    </div>
                    <div>
                        <span class="text-gray-700">Office Hours:</span>
                        <p class="text-gray-600 mt-1">Monday - Friday: 8:00 AM - 5:00 PM<br></br>Saturday: 9:00 AM - 1:00 PM<br></br>Sunday: Closed</p>
                    </div>
                </li>
            </ul>
            <div class="mt-6 flex items-center">
                <div class="w-5 h-5 flex items-center justify-center text-primary mr-2">
                    <RiQrCodeLine />
                </div>
                <span class="text-sm text-gray-500">Scan QR code to save contact information</span>
            </div>
            <div class="mt-2 bg-gray-100 p-4 rounded-lg flex justify-center">
                <div class="w-24 h-24 bg-white p-2 rounded">
                    <div class="w-full h-full bg-gray-800 rounded"></div>
                </div>
            </div>
        </div>

        <div class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div class="w-12 h-12 flex items-center justify-center bg-gray-200 text-primary rounded-full mb-4">
                <RiTeamLine className="text-xl" />
            </div>
            <h3 class="text-xl font-semibold mb-4">Department Contacts</h3>
            <ul class="space-y-4">
                <li>
                    <h4 class="font-medium text-primary">Admissions Office</h4>
                    <p class="text-gray-600 mt-1">+251 111 234 568<br></br>admissions@etdu.edu.et</p>
                </li>
                <li>
                    <h4 class="font-medium text-primary">Academic Affairs</h4>
                    <p class="text-gray-600 mt-1">+251 111 234 569<br></br>academics@etdu.edu.et</p>
                </li>
                <li>
                    <h4 class="font-medium text-primary">Student Services</h4>
                    <p class="text-gray-600 mt-1">+251 111 234 570<br></br>studentservices@etdu.edu.et</p>
                </li>
                <li>
                    <h4 class="font-medium text-primary">Research Department</h4>
                    <p class="text-gray-600 mt-1">+251 111 234 571<br></br>research@etdu.edu.et</p>
                </li>
                <li>
                    <h4 class="font-medium text-primary">IT Support</h4>
                    <p class="text-gray-600 mt-1">+251 111 234 572<br></br>itsupport@etdu.edu.et</p>
                </li>
            </ul>
            <a href="#" class="inline-flex items-center text-primary mt-4 hover:underline">
                <span>View full directory</span>
                <div class="w-4 h-4 flex items-center justify-center ml-1">
                    <RiArrowRightLine />
                </div>
            </a>
        </div>

        <div class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div class="w-12 h-12 flex items-center justify-center bg-gray-200 text-primary rounded-full mb-4">
                <RiAlarmWarningLine className="text-xl" />
            </div>
            <h3 class="text-xl font-semibold mb-4">Emergency Contacts</h3>
            <ul class="space-y-4">
                <li>
                    <h4 class="font-medium text-red-600">Campus Security (24/7)</h4>
                    <p class="text-gray-600 mt-1">+251 111 234 911<br></br>security@etdu.edu.et</p>
                </li>
                <li>
                    <h4 class="font-medium text-red-600">Medical Services</h4>
                    <p class="text-gray-600 mt-1">+251 111 234 573<br></br>medical@etdu.edu.et</p>
                </li>
                <li>
                    <h4 class="font-medium text-red-600">Fire Emergency</h4>
                    <p class="text-gray-600 mt-1">+251 111 234 574</p>
                </li>
                <li>
                    <h4 class="font-medium text-primary">Maintenance</h4>
                    <p class="text-gray-600 mt-1">+251 111 234 575<br></br>maintenance@etdu.edu.et</p>
                </li>
                <li>
                    <h4 class="font-medium text-primary">International Student Office</h4>
                    <p class="text-gray-600 mt-1">+251 111 234 576<br></br>international@etdu.edu.et</p>
                </li>
            </ul>
            <div class="mt-4 p-3 bg-red-50 rounded-lg border border-red-100">
                <div class="flex items-center">
                    <div class="w-5 h-5 flex items-center justify-center text-red-500 mr-2">
                        <RiInformationLine />
                    </div>
                    <p class="text-sm text-red-700">For life-threatening emergencies, please dial the national emergency number 911 first.</p>
                </div>
            </div>
        </div>
    </div>
</div>
  )
}

export default ContactInfo
