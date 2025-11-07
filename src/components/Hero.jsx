import React, { useState } from 'react'
import { useInView } from 'react-intersection-observer';
import Typewriter from 'typewriter-effect';
import { about, intro } from '../utils';

const Hero = () => {
  const [start, setStart] = useState(false);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,  // adjust when you want it to start
  });

  // When inView becomes true, start the typewriter
  if (inView && !start) {
    setStart(true);
  }

  return (
    <div ref={ref} className='flex mt-4 sm:mt-28 flex-col sm:flex-row gap-2'>
      <div className='sm:w-1/2'>
          <h1 className='w-3/4 sm:w-full text-3xl font-semibold leading-[1.05] sm:leading-[1.1] sm:[word-spacing:0.3em]'>Sourav is a <span className='text-secondary'>Web developer</span> and <span className='text-secondary'>front_end developer</span></h1>
          {/* <p className='text-xs text-primary my-4 sm:my-5 leading-[1.05] sm:leading-[1.1] [word-spacing:0.25em]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni nulla fuga placeat qui nobis eius?</p> */}

          {start && (
            <div className='text-sm text-primary my-4 sm:my-5 leading-[1.05] sm:leading-[1.1] [word-spacing:0.25em]'>
              <Typewriter
              onInit={(tw) => {
                tw.typeString(intro)
                  .start();
              }}
              options={{
                cursor: '|',
                delay: 40
              }}
            />
            </div>
          )}
          
          <a className='inline-block text-xs py-1 px-2 border border-secondary' href='mailto:sowrabh2013@gmail.com?subject=Hello&body=Hi, I saw your portfolio...' >
            Contact me !!
          </a>
          
      </div>
      <div className='w-full sm:w-1/2'>
        <img
        src="/HeroSvj.svg"
        alt="Hero Illustration"
        className="w-80 h-auto mt-8 sm:mt-0 sm:ml-10"
      />
      </div>
    </div>
  )
}

export default Hero