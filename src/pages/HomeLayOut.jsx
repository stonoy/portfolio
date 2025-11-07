import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Footer, Header, ModalNav } from '../components'

const HomeLayOut = () => {
  const [modalNav, setModalNav] = useState(false)

  return (
    <main className='bg-background'>
      <section className='max-w-3xl text-heading tracking-wide min-h-screen mx-auto px-4 sm:px-2'>
        {
          modalNav ?
          <ModalNav setModalNav={setModalNav}/>
          :
          <Header setModalNav={setModalNav}/>
        }
        <Outlet />
        
      </section>
      <Footer />
    </main>
  )
}

export default HomeLayOut