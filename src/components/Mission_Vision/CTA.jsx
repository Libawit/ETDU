import React from 'react'

const CTA = () => {
  return (
    <section class="py-16 bg-primary">
        <div class="container mx-auto px-4">
            <div class="max-w-4xl mx-auto text-center">
                <h2 class="text-3xl font-bold text-white mb-4">Join Us in Fulfilling Our Mission</h2>
                <p class="text-white/90 text-lg mb-8">Ethiopian Defense University invites qualified individuals to be part of our journey as we work to develop the next generation of defense leaders who will secure Ethiopia's future.</p>
                <div class="flex flex-wrap justify-center gap-4">
                    <a href="#" class="bg-white text-primary hover:bg-gray-100 font-medium py-3 px-8 rounded shadow-lg transition-all whitespace-nowrap !rounded-button">
                        Explore Programs
                    </a>
                    <a href="https://readdy.ai/home/c221c916-3901-499c-aef9-f3bc5e60b682/64fe3439-13bb-47a3-a3aa-aae004feb781" data-readdy="true" class="bg-transparent border-2 border-white text-white hover:bg-white/10 font-medium py-3 px-8 rounded shadow-lg transition-all whitespace-nowrap !rounded-button">
                        Return to Home
                    </a>
                </div>
            </div>
        </div>
    </section>
  )
}

export default CTA
