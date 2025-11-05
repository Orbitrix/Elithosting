import React from 'react'
import { FaArrowRightLong } from 'react-icons/fa6'
import { assets } from '../assets/assets'

function Feasture() {

    const provide = [
        {
            image: assets.sharedHosting,
            title: 'Shared Hosting',
            paragraph: 'Shared Hosting The most popular hosting plan available and comes at one of the most.'
        },
        {
            image: assets.wordpressHosting,
            title: 'Wordpress Hosting',
            paragraph: 'WordPress Hosting gives you speed and performance with a full of features.'
        },
        {
            image: assets.cloudHosting,
            title: 'Clout Hosting',
            paragraph: 'Earn additional revenue or support your customers with easy-to-use reseller.'
        },
    ]

    return (
        <div className='py-20 bg-gray-50'>
            <div className='container mx-auto px-6'>
                <div className='text-center'>
                    <h1 className='text-3xl md:text-4xl text-daek font-bold mb-4'>
                        We Provide Hosting Solution
                    </h1>
                    <p className='text-dark/80 max-w-xl mx-auto'>
                        select your solution and we will help you narrow down. our best hig-speed options to fit your needs.</p>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mt-8'>

                   {
                    provide.map(
                        (d,i)=>{
                            return <div key={i} className='bg-white p-12 rounded-2xl border border-primary'>
                                        <img className='mb-6' src={d.image} alt="" />
                                        <h3 className='text-xl text-dark font-bold mb-4'>
                                            {d.title}
                                        </h3>
                                        <p className='text-dark/80b mb-6'>
                                          {d.paragraph}
                                        </p>
                                        <a href="#" className='flex items-center gap-2'>
                                            View Details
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

export default Feasture