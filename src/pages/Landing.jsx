import React from 'react'
import { About, Contact, Hero, Projects, Quotation, Skills } from '../components'

const Landing = () => {
  return (
    <div>
      <Hero/>
      <Quotation />
      <Projects/>
      <Skills/>
      <About/>
      <Contact/>
    </div>
  )
}

export default Landing