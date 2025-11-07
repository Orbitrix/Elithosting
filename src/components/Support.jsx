import React from 'react'
import { assets } from '../assets/assets'
import { FaCheckCircle } from 'react-icons/fa'

function Support() {

    const support = [
        {
            cantent: 'Ensure support is available 24/7, including weekends and holidays.'
        },
        {
            cantent: 'Implement a CDN to deliver content quickly to users worldwide.'
        },
        {
            cantent: 'Offer various support channels such as live chat, email, phone, and a ticketing system.'
        },
        {
            cantent: 'Aim for rapid response times to customer inquiries to minimize downtime and frustration.'
        },
    ]

    return (
        <div className='py-20 bg-white'>
            <div className='container mx-auto px-6'>
                <div className='flex flex-col md:flex-row items-center'>
                    <div className='w-full md:w-1/2 p-8 rounded-2xl overflow-hidden'>
                        <img src={assets.supportImg} alt="" />
                    </div>
                    <div className='w-full md:w-1/2 p-8 ml-16'>
                        <h1 className='text-4xl md:text-5xl text-dark font-bold mb-6'>24/7 Support for Your Success</h1>
                        <ul className='space-y-4'>

                            {
                                support.map(
                                    (sup, i) => {
                                        return <li key={i} className='flex items-center gap-4'>
                                            <FaCheckCircle className='text-xl text-primary mt-1' />
                                            <span className='block max-w-md'>{sup.cantent}</span>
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

export default Support