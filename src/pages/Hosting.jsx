import React from 'react'
import { FaCheckCircle, FaCloud, FaDatabase, FaServer } from 'react-icons/fa'
import { FaArrowRightLong } from 'react-icons/fa6'
import { assets } from '../assets/assets'

function Hosting() {
  return (
    <div className='py-14 bg-white'>
      <div className='container mx-auto px-6'>
        <div className='text-center mb-16'>
          <h1 className='text-4xl md:text-5xl text-dark font-bold mb-4 mt-20'>Web Hosting Solution</h1>
          <p className='text-dark/80'>Find the perfect hosting plan for your website needs∂</p>
        </div>
        <div className='flex flex-col md:flex-row items-center mb-16'>
          <div className='w-full md:h-1/2 p-8'>
            <FaServer className='text-3xl text-primary mb-6' />
            <h1 className='text-3xl text-dark font-bold mb-6'>Shard Hosting</h1>
            <p className='text-xl text-dark/80 mb-6'>Perfect for beginners and small websites. Get started with our affordable shared hosting plans.</p>
            <ul className='space-y-4'>
              <li className='flex items-center gap-2'>
                <FaCheckCircle className='inline text-primary' />
                <span>Easy-to-use control panel</span>
              </li>
              <li className='flex items-center gap-2'>
                <FaCheckCircle className='inline text-primary' />
                <span>One-click WordPress install</span>
              </li>
              <li className='flex items-center gap-2'>
                <FaCheckCircle className='inline text-primary' />
                <span>Free website migration</span>
              </li>
            </ul>
            <a href="#" className='text-dark font-bold flex items-center gap-3 mt-6'>
              View Details
              <FaArrowRightLong className='inline' />
            </a>
          </div>

          <div className='w-full md:w-1/2'>
            <img src={assets.sharedDomainImg} alt="" />
          </div>
        </div>

        <div className='flex flex-col md:flex-row items-center mb-16'>
          <div className='w-full md:w-1/2'>
            <img src={assets.sharedDomainImg} alt="" />
          </div>
          
          <div className='w-full md:h-1/2 p-8'>
            <FaCloud className='text-3xl text-primary mb-6' />
            <h1 className='text-3xl text-dark font-bold mb-6'>Vps Hosting</h1>
            <p className='text-xl text-dark/80 mb-6'>Get more power and flexibility with our Virtual Private Server solutions.</p>
            <ul className='space-y-4'>
              <li className='flex items-center gap-2'>
                <FaCheckCircle className='inline text-primary' />
                <span>Dedicated resources</span>
              </li>
              <li className='flex items-center gap-2'>
                <FaCheckCircle className='inline text-primary' />
                <span>Full root access</span>
              </li>
              <li className='flex items-center gap-2'>
                <FaCheckCircle className='inline text-primary' />
                <span>Scalable resources</span>
              </li>
            </ul>
            <a href="#" className='text-dark font-bold flex items-center gap-3 mt-6'>
              View Details
              <FaArrowRightLong className='inline' />
            </a>
          </div>
        </div>

        <div className='flex flex-col md:flex-row items-center mb-16'>
          <div className='w-full md:h-1/2 p-8'>
            <FaDatabase className='text-3xl text-primary mb-6' />
            <h1 className='text-3xl text-dark font-bold mb-6'>Dedicated Server</h1>
            <p className='text-xl text-dark/80 mb-6'>Maximum performance and security with your own dedicated server.</p>
            <ul className='space-y-4'>
              <li className='flex items-center gap-2'>
                <FaCheckCircle className='inline text-primary' />
                <span>Entire server resources</span>
              </li>
              <li className='flex items-center gap-2'>
                <FaCheckCircle className='inline text-primary' />
                <span>Enhanced security</span>
              </li>
              <li className='flex items-center gap-2'>
                <FaCheckCircle className='inline text-primary' />
                <span>24/7 monitoring</span>
              </li>
            </ul>
            <a href="#" className='text-dark font-bold flex items-center gap-3 mt-6'>
              View Details
              <FaArrowRightLong className='inline' />
            </a>
          </div>

          <div className='w-full md:w-1/2'>
            <img src={assets.serverDomainImg} alt="" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hosting