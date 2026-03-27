import { assets } from '@/assets/assets'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div className='header-container'>
                <Link href='/'>
                  <Image src={assets.logo} width={180} alt='logo' className='logo-icon'/>
                 </Link> 
                  <Link href={'/admin'} className='header-get-start-btn'>Get started <Image src={assets.arrow} alt='arrow'/></Link>
                
              </div>
  )
}

export default Navbar
