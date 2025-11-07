import React from 'react'
import { FaArrowRightLong } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import ProjectCard from './ProjectCard';
import { projectDetails } from '../utils';

const Projects = () => {
  return (
    <div id="projects" className='mt-8 sm:mt-16'>
      <div  className='flex  gap-2 justify-between items-center'>
      <div className='flex gap-2 sm:gap-4 justify-around items-center'>
        <h1 className='tracking-widest'><span className='text-secondary'>#</span>projects</h1>
        <div className="h-[1px] w-32 sm:w-64 bg-secondary"></div>
      </div>

      <Link to="/projects" className='flex gap-1 justify-center items-center text-xs'>
        <span>view all</span>
        <span><FaArrowRightLong /></span>
      </Link>
    </div>

    {/* projects */}
    <div className='mt-4 sm:mt-8 flex gap-1  overflow-x-scroll sm:overflow-hidden'>
      {
        projectDetails.slice(0,3).map(project => {
          return (
            <ProjectCard key={project.id} {...project} landing={true}/>
          )
        })
      }
    </div>
    </div>
  )
}

export default Projects