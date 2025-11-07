import React from 'react'
import { Feasture, Hero, Pricing, Service } from '../components/index'
import Support from '../components/Support'

function Home() {
  return (
    <div>
      <Hero />
      <Feasture />
      <Pricing />
      <Service />
      <Support />
    </div>
  )
}

export default Home