import React from 'react'
import { BiMenuAltRight } from "react-icons/bi";
import { AiFillSignal } from "react-icons/ai";
import Navbar from './Navbar';

const Header = ({setModalNav}) => {
  return (
    <header className='flex py-2 sm:py-4 gap-2 justify-between items-center text-white'>
        {/* name and logo */}
        <div className='flex gap-1'>
            <span className=''><AiFillSignal/></span>
            <h1 className='text-sm font-semibold'>Sourav</h1>
        </div>

        {/* burger */}
        <button onClick={() => setModalNav(true)} className='text-xl sm:hidden'>
          <BiMenuAltRight />
        </button>

        {/* navs */}
        <div className='hidden sm:block'>
          <Navbar setModalNav={setModalNav}/>
        </div>

    </header>
  )
}

export default Header