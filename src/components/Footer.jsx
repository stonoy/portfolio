import React from 'react'
import { AiFillSignal, AiFillCopyrightCircle  } from 'react-icons/ai'
import { FaGithub } from "react-icons/fa6";
import { RiMailFill } from "react-icons/ri";
import { PiPhoneCallFill } from "react-icons/pi";

const Footer = () => {
  return (
    <div className='mt-8 py-2 sm:mt-16 text-xs border-t border-secondary'>
      <div className='flex max-w-3xl mx-auto px-4 sm:px-2 py-1 gap-2 justify-between items-center'>
        <div>
        {/* name and logo */}
        <div className='flex gap-1'>
            <span className=''><AiFillSignal/></span>
            <h1 className='font-semibold'>Sourav</h1>
        </div>

        <p className='text-primary my-2'>Web Designer and Front end Developer</p>
      </div>

    <div>
      <h1>Connect</h1>
      <div className='flex gap-1 my-2'>
        <a href='https://github.com/stonoy' target="_blank" rel="noopener noreferrer"><FaGithub/></a>
        <a href='mailto:sowrabh2013@gmail.com?subject=Hello&body=Hi, I saw your portfolio...' ><RiMailFill/></a>
        <a href="tel:+918617340755" target="_blank" rel="noopener noreferrer"><PiPhoneCallFill/></a>
      </div>
    </div>
      </div>

      <h1 className='text-primary w-fit mx-auto flex gap-1 items-center'>
        <span className=''><AiFillCopyrightCircle/></span>
        <span>copyright 2025, made by sourav</span>
      </h1>
    </div>
  )
}

export default Footer