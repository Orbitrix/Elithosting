import React from 'react'
import { assets } from '../assets/assets'

function Service() {


  const serviceData = [
    {
      image: assets.cpanel,
      title: "Free WHM & cPanel",
      content: "We guarantee it you don't have to worry about it."
    },
    {
      image: assets.performance,
      title: "Performance Optimized",
      content: "If your website is slow or down then you losing customers."
    },
    {
      image: assets.supereasy,
      title: "Super Easy to Use",
      content: "Our custom control panel to use and removes the headache"
    },
    {
      image: assets.expertSupport,
      title: "24/7 Expert Support",
      content: "Our custom control panel to use and removes the headache"
    },
  ]



  return (
    <div className='py-20 bg-white'>
      <div className='container mx-auto px-6'>
        <div className='text-center mb-16'>
          <h1 className='text-3xl md:text-4xl text-dark font-bold'>Why EliteHost</h1>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-8'>
          {
            serviceData.map(
              (service, index) => {
                return <div key={index} className='border border-primary/80 rounded-2xl shadow-2xl p-10'>
                  <div className='w-20 h-20 rounded-full bg-amber-600/20 flex items-center justify-center mb-6'>
                    <img className='object-center' src={service.image} alt="" />
                  </div>
                  <h3 className='text-xl text-dark font-bold mb-6'>{service.title}</h3> 
                  <p className='text-dark/80'>{service.content}</p>
                </div>
              }
            )
          }
        </div>
      </div>
    </div>
  )
}

export default Service