import React from 'react'
import { navLinks } from '../utils'
import { HashLink } from 'react-router-hash-link';

const Navbar = ({setModalNav}) => {
  return (
    <nav className='flex mt-8 sm:mt-0 flex-col sm:flex-row gap-4 sm:gap-2 justify-around items-start  text-2xl sm:text-sm'>
        {
            navLinks.map(nav => {
                return (
                    <HashLink  
                    key={nav?.id}
                    smooth
                    to={nav?.path} 
                    className="text-primary"
                    // onClick={() => setModalNav(false)}
                    >
                        <span className='text-secondary'>#</span> {nav?.text}
                    </HashLink>
                )
            })
        }
    </nav>
  )
}

export default Navbar