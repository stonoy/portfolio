import React from 'react'
import ProjectCard from "../components/ProjectCard"
import {projectDetails, small_projects} from "../utils"

const Project_Skill = () => {
  return (
    <div>
      <div className='mt-4 sm:mt-8'>
        <h1 className='tracking-widest font-semibold'>
          <span className='text-secondary'>/</span>
          projects
        </h1>
        <p className='text-xs mt-1 text-primary'>List all of my projects</p>
      </div>

      {/* main projects */}
      <div  className='flex mt-4 sm:mt-8 gap-2 justify-between items-center'>
          <div className='flex gap-2 sm:gap-4 justify-around items-center'>
            <h1 className='tracking-widest'><span className='text-secondary'>#</span>my_projects</h1>
          </div> 
        </div>

        <div className='mt-4 sm:mt-8 flex sm:flex-wrap justify-start gap-1 overflow-x-scroll sm:overflow-hidden'>
      {
        projectDetails.map(project => {
          return (
            <ProjectCard key={project.id} {...project} />
          )
        })
      }
    </div>

      {/* small projects */}
      <div  className='flex mt-4 sm:mt-8 gap-2 justify-between items-center'>
          <div className='flex gap-2 sm:gap-4 justify-around items-center'>
            <h1 className='tracking-widest'><span className='text-secondary'>#</span>small_projects</h1>
          </div> 
        </div>

        <div className='mt-4 sm:mt-8 flex sm:flex-wrap justify-start gap-1 overflow-x-scroll sm:overflow-hidden'>
      {
        small_projects.map(project => {
          return (
            <ProjectCard key={project.id} {...project} full_project={false}/>
          )
        })
      }
    </div>
    </div>
  )
}

export default Project_Skill