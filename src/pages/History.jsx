import React from 'react'
import Breadcrumb from '../components/History/Breadcrumb'
import Hero from '../components/History/Hero'
import Overview from '../components/History/Overview'
import Timeline from '../components/History/Timeline'
import Contribution from '../components/History/Contribution'
import Gallery from '../components/History/Gallery'

const History = () => {
  return (
    <main>
        <Breadcrumb />
        <Hero />
        <Overview />
        <Timeline />
        <Contribution />
        <Gallery />
    </main>
  )
}

export default History
