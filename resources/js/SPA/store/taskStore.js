// taskStore.js
import { defineStore } from 'pinia'
import { fetchTask,
    fetchAllTasks,
    markAsCompleteTask,
    reorderTasks as reorderTasksApi } from '@/domain/tasks/taskAPI';
export const useTaskStore = defineStore('task', {
  state: () => ({
      tasks: [],
       taskCache: {},
    selectedTaskId: null,
    selectedTask: null,
    loading: false
  }),
  actions: {
    async loadTasks({ showAll = false } = {}) {
  this.loading = true
  try {
    const allTasks = await fetchAllTasks({ showAll })
    this.tasks = allTasks

    // Populate cache
    allTasks.forEach(task => {
      this.taskCache[task.id] = task
    })

    // Auto-select first task if none selected
    if (allTasks.length && !this.selectedTaskId) {
      await this.selectTask(allTasks[0].id)
    }
  } catch (err) {
    console.error('Failed to load tasks', err)
    this.tasks = []
  } finally {
    this.loading = false
  }
}
,


    async selectTask(id) {
  this.selectedTaskId = id
  this.loading = true

  try {
    if (this.taskCache[id]) {
      // Task is already cached
      this.selectedTask = this.taskCache[id]
      console.log('Loaded from cache:', id)
    } else {
      // Fetch from API
      const task = await fetchTask(id)
      this.selectedTask = task
      this.taskCache[id] = task
      console.log('Fetched from API:', id)
    }
  } catch (err) {
    console.error('Failed to load task', err)
    this.selectedTask = null
  } finally {
    this.loading = false
  }
},

    async updateTaskStatus(taskId, newStatus) {
      if (!taskId) return
      try {
        if (newStatus === 'done') await markAsCompleteTask(taskId)

        // Update selected task if it's the same
        if (this.selectedTask?.id === taskId) this.selectedTask.status = newStatus

        // Update task in array
        const index = this.tasks.findIndex(t => t.id === taskId)
        if (index !== -1) this.tasks[index].status = newStatus

        // Update cache
        if (this.taskCache[taskId]) this.taskCache[taskId].status = newStatus
      } catch (err) {
        console.error(`Failed to update task ${taskId} status`, err)
      }
    }
,  async reorderTasks(newOrder) {
      // Optimistic update
      this.tasks = [...newOrder]

      const payload = newOrder.map((task, index) => ({
        id: task.id,
        position: index + 1
      }))

      try {
        await reorderTasksApi(payload)
      } catch (err) {
        console.error('Failed to reorder tasks', err)
        // optional: reload from backend if it fails
        await this.loadTasks()
      }
    }
  }
})
