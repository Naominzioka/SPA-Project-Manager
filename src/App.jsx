import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import ProjectForm from './components/ProjectForm'
import ProjectList from './components/ProjectList'
import sampleProjects from './sample-data'

function App() {
  const [projects, setProjects] = useState(sampleProjects)
  
  function handleAddProject(newProject) {
    setProjects([...projects, newProject])
  };

  return (
    <div>
      <Header />
      <ProjectForm onProjectFormSubmit={handleAddProject} />
      <ProjectList projects={projects} />
    </div>
  )
}

export default App
