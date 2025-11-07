import React from 'react'
import { MdOutlineCancel } from "react-icons/md";
import Navbar from './Navbar';
import { AiFillSignal } from 'react-icons/ai';

const ModalNav = ({setModalNav}) => {
  return (
    <header className='p-2 absolute top-0 left-0 w-full h-screen bg-background'>
        {/* name and logo */}
        <div className='flex justify-between items-center gap-2'>
            <div className='flex gap-1'>
            <span className=''><AiFillSignal/></span>
            <h1 className='text-sm font-semibold'>Sourav</h1>
        </div>

            {/* burger */}
            <button onClick={() => setModalNav(false)} className='text-xl sm:hidden'>
                <MdOutlineCancel />
            </button>
        </div>
        
        {/* navs */}
        <div className='block sm:hidden'>
          <Navbar/>
        </div>

        {/* social icons */}
    </header>
  )
}

export default ModalNav