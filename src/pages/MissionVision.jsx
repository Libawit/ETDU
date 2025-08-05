import React from 'react'
import Breadcrumb from '../components/Mission_Vision/Breadcrumb'
import Hero from '../components/Mission_Vision/Hero'
import Statement from '../components/Mission_Vision/Statement'
import CoreValues from '../components/Mission_Vision/CoreValues'
import Strategy from '../components/Mission_Vision/Strategy'
import CTA from '../components/Mission_Vision/CTA'
import ContactInfo from '../components/Mission_Vision/ContactInfo'
import Message from '../components/Mission_Vision/Message'

const MissionVision = () => {
  return (
    <main>
        <Breadcrumb />
        <Hero />
        <Message />
        <Statement />
        <CoreValues />
        <Strategy />
        <CTA />
        <ContactInfo />
    </main>
  )
}

export default MissionVision
