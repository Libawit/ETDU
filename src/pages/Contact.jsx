import React from 'react'
import Breadcrumb from '../components/Contact/Breadcrumb'
import Hero from '../components/Contact/Hero'
import ContactInfo from '../components/Contact/ContactInfo'
import ContactForm from '../components/Contact/ContactForm'
import SocialMedia from '../components/Contact/SocialMedia'

const Contact = () => {
  return (
    <main>
        <Breadcrumb />
        <Hero />
        <ContactInfo />
        <ContactForm />
        <SocialMedia />
    </main>
  )
}

export default Contact
