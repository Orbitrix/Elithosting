import React, { useState } from 'react';
import { FaBars, FaServer } from 'react-icons/fa';
import { FaXmark } from 'react-icons/fa6';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {

  const location = useLocation()
  const [showMenu, setShoeMenu] = useState(false)

  const link = [
    {
      name: "Home",
      path: "/",
      loca: location.pathname === '/' ? "text-primary" : "",
      togle: () => setShoeMenu(!showMenu)

    },
    {
      name: "Hosting",
      path: "/hosting",
      loca: location.pathname === '/hosting' ? "text-primary" : "",
      togle: () => setShoeMenu(!showMenu)
    },
    {
      name: "Domain",
      path: "/domain",
      loca: location.pathname === '/domain' ? "text-primary" : "",
      togle: () => setShoeMenu(!showMenu)
    },
    {
      name: "About",
      path: "/about",
      loca: location.pathname === '/about' ? "text-primary" : "",
      togle: () => setShoeMenu(!showMenu)
    },
    {
      name: "Contact",
      path: "/contact",
      loca: location.pathname === '/contact' ? "text-primary" : "",
      togle: () => setShoeMenu(!showMenu)
    },
  ]

  return (
    <div className="w-full bg-white fixed z-50 shadow">
      <div className="flex items-center justify-between px-6 sm:px-12 md:px-24 py-8">
        <div className="flex items-center space-x-6">
          <Link to={'/'}>
            <div className="flex items-center gap-2">

              <FaServer className="text-primary text-2xl" />
              <span className="text-2xl font-bold text-dark">OzenX Hosting</span>

            </div>
          </Link>
          <div className='hidden md:flex items-center space-x-6 font-semibold text-dark ml-6'>
            {
              link.map(
                (d, i) => {
                  return <Link className={`${d.loca} cursor-pointer`} to={d.path}>{d.name}</Link>
                }
              )
            }
          </div>
        </div>
        {/* Auth button */}
        <div className='hidden md:flex items-center space-x-6'>
          <Link className='text-dark font-semibold rounded cursor-pointer' to={'/auth'}>Login</Link>
          <Link className='px-6 py-2.5 bg-primary text-white font-semibold rounded cursor-pointer' to={'/auth'}>Sign up</Link>
        </div>
        {/* mobile version */}
        <div className='md:hidden z-20'>
          {showMenu ?
            <FaXmark onClick={() => setShoeMenu(!showMenu)} className='text-white text-2xl cursor-pointer' /> :
            <FaBars onClick={() => setShoeMenu(!showMenu)} className='text-dark text-2xl cursor-pointer' />
          }
        </div>
      </div>

      {
        showMenu && (
          <>
            <div className='md:hidden flex flex-col items-center justify-center space-y-6 text-xl font-semibold text-white fixed w-[70%] h-screen bg-primary top-0 right-0'>
              {
                link.map(
                  (d, i) => {
                    return <Link onClick={d.togle} to={d.path}>{d.name}</Link>
                  }
                )
              }

            </div>
            <div className='flex space-x-6 items-center flex-row justify-center fixed top-[72%] right-5 text-xl'>
              <Link className='px-6 py-2.5 text-white font-semibold rounded cursor-pointer' to={'/auth'}>Login</Link>
              <Link className='px-6 py-2.5 bg-white text-dark/80 font-semibold rounded cursor-pointer' to={'/auth'}>Sign up</Link>
            </div>
          </>
        )

      }
    </div>
  );
}

export default Navbar;
