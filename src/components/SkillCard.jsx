import React from 'react'
import { skills } from '../utils'

const SkillCard = ({skillKey}) => {
  return (
    <article className='border border-secondary text-xs'>
        <h1 className='p-1 text-white border-b border-secondary'>{skillKey}</h1>

        <div className='p-1 sm:w-40 flex flex-wrap'>
            {
                skills[skillKey]?.map((item, i) => {
                    return (
                        <span key={i} className='m-1 text-primary'>{item}</span>
                    )
                })
            }
        </div>

    </article>
  )
}

export default SkillCard