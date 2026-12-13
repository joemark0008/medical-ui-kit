// Mock operations: swap the bodies for your backend calls and keep the names and return types.
// Also used by the overview.
import type { Task } from '@/lib/medkit'
import { LATENCY, sleep } from '@/data/delay'
import { tasks } from '@/data/store'

export async function listTasks(): Promise<Task[]> {
  await sleep(LATENCY)
  return [...tasks]
}

export async function setTaskDone(id: string, done: boolean): Promise<void> {
  await sleep(LATENCY)
  const task = tasks.find((t) => t.id === id)
  if (!task) return
  task.status = done ? 'done' : 'pending'
  task.completedAt = done ? new Date().toISOString() : undefined
}
