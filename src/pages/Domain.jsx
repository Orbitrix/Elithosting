import React from 'react'
import { FaArrowRightLong } from 'react-icons/fa6'
import { assets } from '../assets/assets'

function Domain() {


  const domainData = [
      {
          image: assets.onlineImg,
          content: 'Think about why buy domain name in the first place',
          price : '$6.99'
      },
      {
          image: assets.comImg,
          content: 'Think about why buy domain name in the first place',
          price : '$6.99'
      },
      {
          image: assets.orgImg,
          content: 'Think about why buy domain name in the first place',
          price : '$6.99'
      },
      {
          image: assets.netImg,
          content: 'Think about why buy domain name in the first place',
          price : '$6.99'
      },
      {
          image: assets.shopImg,
          content: 'Think about why buy domain name in the first place',
          price : '$6.99'
      },
      {
          image: assets.xyzImg,
          content: 'Think about why buy domain name in the first place',
          price : '$6.99'
      },
      {
          image: assets.proImg,
          content: 'Think about why buy domain name in the first place',
          price : '$6.99'
      },
      {
          image: assets.clubImg,
          content: 'Think about why buy domain name in the first place',
          price : '$6.99'
      },
  ]


  return (
    <div className='py-40 bg-white'>
      <div className='container mx-auto px-6'>
        <div className='text-center mb-16'>
          <h1 className='text-xl md:text-5xl text-dark font-bold mb-6'>Find Best Unique Domains Checker!</h1>
          <p className='text-xl text-dark/80'>Web Hosting, Domain Name and Hosting Center Solutions</p>
        </div>
        <div className='bg-white rounded-xl max-w-3xl mx-auto p-8 mb-16'>
          <div className='flex flex-col md:flex-row'>
            <input
              className='flex-grow px-4 py-3 border border-primary rounded-l-md outline-none'
              placeholder='Search for your domain'
              type="text" />
            <select className='px-4 py-3 border border-primary border-1-0 outline-none'>
              <option>.com</option>
              <option>.in</option>
              <option>.net</option>
              <option>.org</option>
              <option>.co</option>
              <option>.io</option>
            </select>
            <button className='bg-primary text-white px-6 py-3 rounded-r-md font-medium cursor-pointer'>Search</button>
          </div>
        </div>
        <div className='mt-40 text-center'>
          <h1 className='max-w-2xl mx-auto text-4xl md:text-5xl text-dark font-bold'>OzenxHost Straight forward Domain Pricing</h1>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-4 mt-16 gap-8'>

          {
            domainData.map(
              (domain, index)=>{
                return <div key={index} className='p-10 border border-primary rounded-2xl'>
            <img src={domain.image} className='mb-6' alt="" />
            <p className='text-dark/80 mb-6'>{domain.content}</p>
            <h1 className='text-dark text-xl font-bold mb-6'>{domain.price}</h1>
            <a href="#" className='text-primary font-bold flex items-center gap-2 hover:underline'>
              Get Offer
              <FaArrowRightLong />
            </a>
          </div>
              }
            )
          }

          
        </div>
      </div>
    </div>
  )
}

export default Domain