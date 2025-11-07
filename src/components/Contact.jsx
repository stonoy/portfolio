import React from 'react'
import { contactNote } from '../utils'
import { RiMailFill } from "react-icons/ri";
import { PiPhoneCallFill } from "react-icons/pi";

const Contact = () => {
  return (
    <div id='contact' className='mt-8 sm:mt-16'>
    <div  className='flex  gap-2 justify-between items-center'>
      <div className='flex gap-2 sm:gap-4 justify-around items-center'>
        <h1 className='tracking-widest'><span className='text-secondary'>#</span>Contact</h1>
        <div className="h-[1px] w-32 sm:w-64 bg-secondary"></div>
      </div> 
    </div>

    <div className='flex mt-4 sm:mt-6 flex-col sm:flex-row justify-between items-start gap-2'>
            {/* text */}
              <div className='text-xs text-primary sm:w-1/2'>
                <p>{contactNote}</p>
              </div>

              <div className='mt-4 sm:mt-0 border border-secondary text-xs p-1 sm:p-2'>
                <h1 className='font-semibold'>Message me here</h1>
                <p className='flex gap-2 my-2'>
                    <span><RiMailFill/></span>
                    sowrabh2013@gmail.com
                </p>
                <p className='flex gap-2'>
                    <span><PiPhoneCallFill/></span>
                    +91-8617340755
                </p>
              </div>
    </div>
      
    </div>
  )
}

export default Contact