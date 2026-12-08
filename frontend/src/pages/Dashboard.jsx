import React, { useState, useEffect } from 'react'
import axios from 'axios'
import KanbanBoard from '../components/KanbanBoard'

export default function Dashboard() {
  const [projects, setProjects] = useState([])
  const [selectedProject, setSelectedProject] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      const res = await axios.get('/api/projects/')
      const projectData = res.data.results || res.data
      setProjects(Array.isArray(projectData) ? projectData : [])
      setLoading(false)
    } catch (error) {
      console.error('Error fetching projects:', error)
      setLoading(false)
    }
  }

  const handleCreateProject = async () => {
    const name = prompt('Enter project name:', 'New Project')
    if (!name) return
    
    try {
      const res = await axios.post('/api/projects/', { name })
      setProjects([res.data, ...projects])
    } catch (error) {
      console.error('Error creating project:', error)
      alert('Error creating project')
    }
  }

  if (loading) return <div className="text-center py-20">Loading projects...</div>

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">TaskFlow</h1>
        <button
          onClick={handleCreateProject}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Create Project
        </button>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-3">
          <h2 className="font-bold mb-4 text-gray-800">My Projects</h2>
          {projects.length === 0 ? (
            <p className="text-gray-500">No projects yet</p>
          ) : (
            projects.map(project => (
              <div 
                key={project.id} 
                onClick={() => setSelectedProject(project)}
                className="p-3 border rounded hover:bg-gray-50 cursor-pointer mb-2 transition"
              >
                <p className="font-medium">{project.name}</p>
                <p className="text-xs text-gray-500">
                  Manager: {project.manager?.username || 'Unknown'}
                </p>
              </div>
            ))
          )}
        </div>
        
        <div className="md:col-span-9">
          {selectedProject ? (
            <div className="bg-gray-50 p-4 rounded">
              <h2 className="text-xl font-bold mb-4">{selectedProject.name}</h2>
              <KanbanBoard projectId={selectedProject.id} />
            </div>
          ) : (
            <div className="text-center py-20 text-gray-500 bg-white rounded">
              <p>Select a project to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}   