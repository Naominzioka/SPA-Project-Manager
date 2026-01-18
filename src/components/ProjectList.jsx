import React from 'react'
import ProjectItem from './ProjectItem'
import './ProjectList.css'
import { useState } from 'react'

function ProjectList({ projects }) {

  const [search, setSearch] = useState("")
  const filteredProjects = projects.filter((project) => project.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className='list-container' >
      <div className='search-bar'>
        <input className='project-input'
          type='text'
          placeholder='Search Projects'
          value={search}
          onChange={(event) => setSearch(event.target.value)} />
      </div>
      <div>
        {filteredProjects.map((project) => (
          <ProjectItem key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}

export default ProjectList
