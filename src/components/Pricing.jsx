import React from 'react'
import { FaCheckCircle } from 'react-icons/fa'

function Pricing() {

  const plan = [
    {
      title: 'Started',
      p: 'Perfect for small websites and blogs',
      pric: '$2.99',
      opction: [
        {
          opct: '1 Website'
        },
        {
          opct: '10 GB SSD Storage'
        },
        {
          opct: 'Unlimited Bandwidth'
        },
        {
          opct: 'Free SSL Certificate'
        }

      ]
    },
    {
      title: 'Business',
      p: 'Ideal for business growing',
      pric: '$5.99',
      pop: <div className='absolute py-2 bg-primary text-white px-6 rounded-tr-2xl rounded-bl-2xl top-0 right-0'>
        <span>Popular</span>
      </div>,
      class: 'bg-primary text-white font-semibold',
      opction: [
        {
          opct: 'Unlimited Websites'
        },
        {
          opct: '50 GB SSD Storage'
        },
        {
          opct: 'Unlimited Bandwidth'
        },
        {
          opct: 'Free SDL Certificate'
        }

      ]
    },
    {
      title: 'Enterprise',
      p: 'For high-traffic websites',
      pric: '$12.99',
      opction: [
        {
          opct: 'Unlimited Websites'
        },
        {
          opct: '200 GB SSD Storage'
        },
        {
          opct: 'Unlimited Bandwidth'
        },
        {
          opct: 'Free SDL Certificate'
        }

      ]
    },
  ]

  // const list = [
  //   {
  //     opction: [
  //       {
  //         opct: '1 Website'
  //       },
  //       {
  //         opct: '10 GB SSD Storage'
  //       },
  //       {
  //         opct: 'Unlimited Bandwidth'
  //       },
  //       {
  //         opct: 'Free SSL Certificate'
  //       }

  //     ]
  //   },
  //   {
  //     opction: [
  //       {
  //         opct: 'Unlimited Websites'
  //       },
  //       {
  //         opct: '50 GB SSD Storage'
  //       },
  //       {
  //         opct: 'Unlimited Bandwidth'
  //       },
  //       {
  //         opct: 'Free SDL Certificate'
  //       }

  //     ]
  //   },
  //   {
  //     opction: [
  //       {
  //         opct: 'Unlimited Websites'
  //       },
  //       {
  //         opct: '200 GB SSD Storage'
  //       },
  //       {
  //         opct: 'Unlimited Bandwidth'
  //       },
  //       {
  //         opct: 'Free SDL Certificate'
  //       }

  //     ]
  //   }

  // ]

  return (
    <div className='py-20 bg-gray-50'>
      <div className='container mx-auto px-6'>
        <div className='text-center mb-16'>
          <h1 className='text-3xl md:text-4xl text-dark font-bold mb-6'>
            Choose Hosting Plan
          </h1>
          <p className='text-dark/80 max-w-md mx-auto'>
            Globally incubate next-generation e-services via state of the art technology.
          </p>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>

          {
            plan.map(
              (d, i) => {
                return <div key={i} className='bg-white relative rounded-2xl shadow overflow-hidden p-10 border border-primary/70'>
                  {d.pop}
                  <h3 className='text-3xl text-dark font-bold'>
                    {d.title}
                  </h3>
                  <p className='text-dar/80 mb-6'>
                    {d.p}
                  </p>
                  <p className='text-dark/80 mb-8'>
                    <span className='text-3xl text-dark font-bold'>{d.pric}</span>
                    <span>/month</span>
                  </p>
                  <button className={`w-full px-6 py-2.5 bg-gray-200 rounded text-center cursor-pointer ${d.class}`}>
                    Get Started
                  </button>
                  <ul className='mt-8 space-y-4'>
                    {plan[i].opction.map((item, index) => (
                      <li key={index} className='flex items-center gap-2'>
                        <FaCheckCircle className='text-primary inline' />
                        <span className='text-dark/80'>{item.opct}</span>
                      </li>
                    ))}
                  </ul>

                </div>
              }
            )
          }


        </div>
      </div>
    </div>
  )
}

export default Pricing