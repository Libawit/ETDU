import React from 'react'
import Hero from '../components/Colleges/Hero'
import Breadcrumb from '../components/Colleges/Breadcrumb'
import Overview from '../components/Colleges/Overview'
import CollegeCards from '../components/Colleges/CollegeCards'

const Colleges = () => {
  return (
    <main>
        <Breadcrumb />
        <Hero />
        <Overview />
        <CollegeCards />
    </main>
  )
}

export default Colleges
