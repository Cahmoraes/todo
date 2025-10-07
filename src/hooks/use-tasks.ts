import type ExtendedSet from '@cahmoraes93/extended-set'
import useLocalStorage from 'use-local-storage'

import { Task, TASKS_KEY } from '../models/task'
import { TaskList } from '../models/task-list'

const taskListRef = {
  instance: TaskList.empty(),
  hasInitialized: false,
}

export function useTasksList() {
  const [taskListState, setTaskList] = useLocalStorage<TaskList>(
    TASKS_KEY,
    TaskList.empty(),
    {
      serializer(taskList): string {
        return taskList?.toString() ?? ''
      },
      parser(tasksRaw: string): TaskList {
        const tasksJSON = JSON.parse(tasksRaw) as any[]
        const tasks = tasksJSON.map((taskJSON) => Task.restore(taskJSON))
        return TaskList.from(tasks)
      },
    },
  )

  initialize()

  function initialize(): void {
    defineCheckList()

    function defineCheckList(): void {
      if (taskListRef.hasInitialized) return
      taskListRef.instance = taskListState
      taskListRef.instance.subscribe((tasks: ExtendedSet<Task>) => {
        setTaskList(TaskList.from(tasks))
      })
      taskListRef.hasInitialized = true
    }
  }

  return {
    taskList: taskListRef.instance,
  }
}
