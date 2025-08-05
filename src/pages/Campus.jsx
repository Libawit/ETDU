import React from 'react'
import Breadcrumb from '../components/Campus/Breadcrumb'
import Hero from '../components/Campus/Hero'
import Tour from '../components/Campus/Tour'
import Facilities from '../components/Campus/Facilities'
import Visitor from '../components/Campus/Visitor'


const Campus = () => {
  return (
    <main>
        <Breadcrumb />
        <Hero />
        <Tour />
        <Facilities />
        <Visitor />
    </main> 
  )
}

export default Campus
