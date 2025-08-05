import React from 'react'
import Hero from '../components/Home/Hero'
import Quick from '../components/Home/Quick'
import News from '../components/Home/News'
import Event from '../components/Home/Event'
import About from '../components/Home/About'
import Academic from '../components/Home/Academic'
import Campus from '../components/Home/Campus'
import Alumni from '../components/Home/Alumni'
import CTA from '../components/Home/CTA'
import Contact from '../components/Home/Contact'

const Home = () => {
  return (
    <main>
        <Hero />
        <Quick />
        <News />
        <Event />
        <About />
        <Academic />
        <Campus />
        <Alumni />
        <CTA />
        <Contact />
    </main>
  )
}

export default Home
