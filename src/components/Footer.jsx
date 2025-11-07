import React from 'react'
import { FaFacebook, FaGithub, FaInstagram, FaServer, FaTwitter } from 'react-icons/fa'
import { Link } from 'react-router-dom'

function Footer() {

  const services = [
    {
      list: 'Web Hosting'
    },
    {
      list: 'VPS Hosting'
    },
    {
      list: 'Dedicated Server'
    },
    {
      list: 'Domain Name'
    },
  ]

  const company = [
    {
      list: 'About us'
    },
    {
      list: 'Blog'
    },
    {
      list: 'Careers'
    },
    {
      list: 'Press'
    },
  ]
  const support = [
    {
      list: 'Help Center'
    },
    {
      list: 'Contact'
    },
    {
      list: 'Privacy Policy'
    },
    {
      list: 'Term of Service'
    },
  ]

  return (
    <div className='py-20 bg-gray-700'>
      <div className='container mx-auto px-6'>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-6'>
          <div className='flex flex-col items-start'>
            <div className='flex items-center gap-2 mb-6'>
              <FaServer className='text-2xl font-bold text-primary' />
              <span className='text-white font-bold text-2xl'>OzenX Hosting</span>
            </div>
            <p className='text-gray-400 mb-6'>Premium web hosting solutions with blazing fast speed and reliable performance.</p>
            <div className='flex items-center gap-4 text-gray-400'>
              <FaTwitter className='hover:text-white cursor-pointer' />
              <FaFacebook className='hover:text-white cursor-pointer' />
              <FaGithub className='hover:text-white cursor-pointer' />
              <FaInstagram className='hover:text-white cursor-pointer' />
            </div>
          </div>
          <div className='flex flex-col items-start'>
            <h3 className='text-2xl text-white font-bold mb-8'>
              Services
            </h3>
            <ul className='space-y-4 text-gray-400'>
              {
                services.map(
                  (s, i) => {
                    return <li key={i} className='hover:text-white'>
                      <Link>{s.list}</Link>
                    </li>
                  }
                )
              }

            </ul>
          </div>
          <div className='flex flex-col items-start'>
            <h3 className='text-2xl text-white font-bold mb-8'>
              Company
            </h3>
            <ul className='space-y-4 text-gray-400'>
              {
                company.map(
                  (c, i) => {
                    return <li key={i} className='hover:text-white'>
                      <Link>{c.list}</Link>
                    </li>
                  }
                )
              }

            </ul>
          </div>
          <div className='flex flex-col items-start'>
            <h3 className='text-2xl text-white font-bold mb-8'>
              Support
            </h3>
            <ul className='space-y-4 text-gray-400'>
              {
                support.map(
                  (p, i) => {
                    return <li key={i} className='hover:text-white'>
                      <Link>{p.list}</Link>
                    </li>
                  }
                )
              }

            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer