import React from 'react'
import SkillCard from './SkillCard'

const Skills = () => {
  return (
    <div id="skills" className='mt-8 sm:mt-16'>
      <div  className='flex  gap-2 justify-between items-center'>
      <div className='flex gap-2 sm:gap-4 justify-around items-center'>
        <h1 className='tracking-widest'><span className='text-secondary'>#</span>skills</h1>
        <div className="h-[1px] w-32 sm:w-64 bg-secondary"></div>
      </div>

      
    </div>

    <div>
      {/* patterns */}
      

      {/* skills */}
      <div className='flex gap-1 mt-4 sm:mt-8 sm:gap-2 justify-end items-start'>
          <div className="flex flex-col gap-1 sm:gap-2">
            <SkillCard skillKey="Languages"/>
          </div>
          <div className="flex flex-col gap-1 sm:gap-2">
            <SkillCard skillKey="Databases"/>
            <SkillCard skillKey="Other"/>
          </div>
          <div className="flex flex-col gap-1 sm:gap-2">
            <SkillCard skillKey="Tools"/>
            <SkillCard skillKey="Frameworks"/>
          </div>
      </div>
    </div>
    </div>
  )
}

export default Skills