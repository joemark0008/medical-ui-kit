// Mock operations: swap the bodies for your backend calls and keep the names and return types.
// Also used by the ward overview.
import type { Task } from '@/lib/medkit'
import { sleep } from '@/data/delay'
import { tasksByWard } from '@/data/tasks'

export async function listTasks(options: { wardId: string }): Promise<Task[]> {
  await sleep(150)
  return tasksByWard[options.wardId] ?? []
}

export async function setTaskDone(wardId: string, taskId: string, done: boolean): Promise<void> {
  await sleep(100)
  const task = (tasksByWard[wardId] ?? []).find((t) => t.id === taskId)
  if (!task) return
  task.status = done ? 'done' : 'pending'
  task.completedAt = done ? new Date().toISOString() : undefined
}
