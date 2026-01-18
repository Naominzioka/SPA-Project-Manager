import React from 'react'
import { useState } from 'react'
import './ProjectForm.css'

function ProjectForm({ onProjectFormSubmit }) {

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")

  function handleSubmit(event) {
    event.preventDefault()

    const newProject = {
      id: Date.now(),
      title: title,
      description: description,
      image: "https://picsum.photos/200"
    }
    onProjectFormSubmit(newProject)
    setTitle("")
    setDescription("")
  }



  return (
    <form onSubmit={handleSubmit}>
      <div className='form-container'>
        <label htmlFor='title-input'>Title</label>
        <input id="title-input" value={title} onChange={(event) => setTitle(event.target.value)} />
        <label htmlFor='desc-input'>Description</label>
        <textarea id='desc-input' value={description} onChange={(event) => setDescription(event.target.value)} />
        <button type='submit'>Add</button>
      </div>
    </form>

  )
}

export default ProjectForm
