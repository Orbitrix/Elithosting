import React from 'react'
import { assets } from '../assets/assets'

function About() {


  const teamData = [
    {
      image: assets.team1Img,
      name: "Jhon Doe",
      designation: "CEO"
    },
    {
      image: assets.team2Img,
      name: "Angila",
      designation: "Marketing"
    },
    {
      image: assets.team3Img,
      name: "Michel Anderson",
      designation: "Digital Marketer"
    },
  ]


  return (
    <div className='py-40 bg-white'>
      <div className='container mx-auto px-6'>
        <div className='text-center mb-16'>
          <h1 className='text-4xl md:text-5xl text-dark font-bold mb-4'>About Ozenxhostibg</h1>
          <p className='text-xl text-dark/80'>Learn about our story and mission to provide the best hosting experience</p>
        </div>

        <div className='flex flex-col md:flex-row items-center gap-12 mb-8'>
          <div className='w-full md:w-1/2'>
            <h1 className='text-3xl text-dark font-bold mb-6'>Our Story</h1>
            <p className='text-xl text-dark/80 mb-6'>Founded in 2010, Elithost started with a simple mission: to make web hosting accessible, reliable, and affordable for everyone.</p>
            <p className='text-xl text-dark/80 mb-6'>Founded in 2010, Elithost started with a simple mission: to make web hosting accessible, reliable, and affordable for everyone.</p>
            <p className='text-xl text-dark/80 mb-6'>Today, we continue to innovate and expand our services while maintaining the personal touch that sets us apart from larger corporations.</p>
          </div>

          <div className='w-full md:w-1/2'>
            <img src={assets.aboutImg} className='h-96 w-full object-cover' alt="" />
          </div>
        </div>

        <div className='text-center mb-16'>
          <h1 className='text-4xl md:text-5xl text-dark font-bold mb-6'> Part of our team</h1>
          <p className='text-xl text-dark/80 max-w-2xl mx-auto'>Over the last 19 years, Site Ground has grown to more than A considerable number of our people started working</p>
        </div>

        <div className='max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6'>

          {
            teamData.map(
              (team, index) => {
                return <div key={index} className='w-70 shadow rounded-2xl'>
                  <img src={team.image} className='object-cover w-full h-60' alt="" />
                  <div className='text-center p-8'>
                    <h1 className='text-2xl font-bold text-dark'>{team.name}</h1>
                    <p className='text-dark/60 font-bold'>{team.designation}</p>
                  </div>
                </div>
              }
            )
          }


        </div>
      </div>
    </div>
  )
}

export default About