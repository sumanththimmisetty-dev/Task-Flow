import React, { useState, useEffect } from 'react'
import axios from 'axios'

const KanbanBoard = ({ projectId }) => {
  const [tasks, setTasks] = useState([])
  const [statuses] = useState(['todo', 'in_progress', 'review', 'done'])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTasks()
  }, [projectId])

  const fetchTasks = async () => {
    try {
      const res = await axios.get(`/api/projects/${projectId}/tasks/`)
      const taskData = res.data.results || res.data
      setTasks(Array.isArray(taskData) ? taskData : [])
      setLoading(false)
    } catch (error) {
      console.error('Error fetching tasks:', error)
      setLoading(false)
    }
  }

  const updateTaskStatus = async (taskId, newStatus) => {
    try {
      const res = await axios.patch(`/api/tasks/${taskId}/`, { status: newStatus })
      setTasks(tasks.map(t => t.id === taskId ? res.data : t))
    } catch (error) {
      console.error('Error updating task:', error)
    }
  }

  if (loading) return <div className="text-center py-8">Loading tasks...</div>

  return (
    <div className="grid grid-cols-4 gap-4">
      {statuses.map(status => (
        <div key={status} className="bg-gray-100 p-3 rounded min-h-[400px]">
          <h3 className="font-bold text-sm mb-2 capitalize text-gray-700">
            {status.replace('_', ' ')}
          </h3>
          {tasks.filter(t => t.status === status).map(task => (
            <div 
              key={task.id} 
              className="bg-white p-3 rounded mb-2 shadow-sm cursor-move border"
            >
              <p className="font-medium text-sm">{task.title}</p>
              {task.priority && (
                <span className="text-xs text-gray-500">{task.priority}</span>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export default KanbanBoard