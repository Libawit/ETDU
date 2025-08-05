import React from 'react'
import Breadcrumb from '../components/Overview/Breadcrumb'
import Hero from '../components/Overview/Hero'
import KeyInfo from '../components/Overview/KeyInfo'
import Process from '../components/Overview/Process'
import Documents from '../components/Overview/Documents'

const Overview = () => {
  return (
    <main>
        <Breadcrumb />
        <Hero />
        <KeyInfo />
        <Process />
        <Documents />
    </main>
  )
}

export default Overview
