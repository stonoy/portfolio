import React, { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import Typewriter from 'typewriter-effect';
import { shortNote, about } from "../utils";

const About = () => {
  

  return (
    <div id="about"  className='mt-8 sm:mt-16'>
      <div className='flex gap-2 justify-between items-center'>
        <div className='flex gap-2 sm:gap-4 justify-around items-center'>
          <h1 className='tracking-widest'>
            <span className='text-secondary'>#</span>About
          </h1>
          <div className="h-[1px] w-32 sm:w-64 bg-secondary"></div>
        </div>
      </div>

      <div className='flex mt-4 sm:mt-6 flex-col sm:flex-row gap-2'>
        <div className='text-xs text-primary sm:w-1/2'>
          <h1>Hi, I am Sourav Ghosh!</h1>
          <p className='my-2 sm:my-4'>{shortNote}</p>
          <p>{about}</p>

          {/* {start && (
            <Typewriter
              onInit={(tw) => {
                tw.typeString(about)
                  .start();
              }}
              options={{
                cursor: '|',
                delay: 40
              }}
            />
          )} */}
        </div>

        <div className='w-full sm:w-1/2'>
          <img
            src="/AboutSvj.svg"
            alt="About Illustration"
            className="w-80 h-auto mt-8 sm:mt-0 sm:ml-20"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
