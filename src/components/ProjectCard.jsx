import React from 'react'
import { FaArrowRightLong } from "react-icons/fa6";
import { Link } from 'react-router-dom';

const ProjectCard = ({pic, stack, name, description, project_link, github_link, full_project=true, landing=false}) => {
  return (
    <article className={`flex-grow basis-[220px] min-w-40 ${landing ? "max-w-xl" : "max-w-44"} border border-secondary text-primary`}>
        {
            pic && <img src={pic} alt={name} className='w-full h-24 object-cover'/>
        }
        <div className='flex p-1 gap-1 truncate hover:overflow-x-scroll border-t border-b border-secondary'>
            {
                stack.map((item, i) => <span key={i} className='text-xs'>{item}</span>)
            }
        </div>

        <div className='p-1 sm:p-2'>
            <h1 className='text-white text-lg'>{name}</h1>
            <p className='my-1 sm:my-2 text-xs'>{description}</p>

            <div className='flex gap-2'>
                {full_project && <Link to={project_link} target="_blank" rel="noopener noreferrer" className='flex items-center gap-1 py-1 px-2 text-xs border border-secondary text-white'>Live <span><FaArrowRightLong/></span></Link>}
                <Link to={github_link} target="_blank" rel="noopener noreferrer" className='flex items-center gap-1 py-1 px-2 text-xs border border-white'>Github <span><FaArrowRightLong/></span></Link>
            </div>
        </div>

    </article>
  )
}

export default ProjectCard