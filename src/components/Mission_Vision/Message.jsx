import React from 'react'

const Message = () => {
  return (
    <section class="py-16 bg-primary/5">
  <div class="container mx-auto px-4">
    <div class="max-w-5xl mx-auto">
      <div class="flex flex-col md:flex-row gap-8 items-center">
        <div class="md:w-1/3">
          <div class="rounded-full overflow-hidden w-64 h-64 mx-auto shadow-lg border-4 border-white">
            <img src="/img/message.jpg" alt="University President" class="w-full h-full object-cover" />
          </div>
        </div>
        <div class="md:w-2/3">
          <h2 class="text-3xl font-bold text-gray-800 mb-6">Message from the President</h2>
          <div class="bg-white p-6 rounded-lg shadow-md">
            <p class="text-gray-600 mb-4 italic">"As President of Ethiopian Defense University, I am honored to lead an institution dedicated to developing the next generation of military and civilian leaders who will shape the future of our nation. Our commitment to academic excellence, character development, and service to country drives everything we do."</p>
            <p class="text-gray-600 mb-6 italic">"At ETDU, we blend rigorous academic programs with practical military training to prepare our students for the complex challenges they will face. We are proud of our tradition of excellence and our contributions to national security and development. I invite you to explore all that our university has to offer and join us in our mission."</p>
            <div class="flex items-center">
              <div>
                <h4 class="font-bold text-gray-800">Major General Abebe Tekle</h4>
                <p class="text-gray-600 text-sm">President, Ethiopian Defense University</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
  )
}

export default Message
