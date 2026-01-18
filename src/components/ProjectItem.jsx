import React from 'react'
import './ProjectItem.css'

function ProjectItem({ project }) {
  return (

    <div className='project-container'>
      <img src={project.image} alt={project.title} />
      <div className='project-detail'>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </div>
  )
}

export default ProjectItem
