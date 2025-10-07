import PlusIcon from '../assets/icons/plus.svg?react'
import { Button } from '../components/button'
import { useTasksList } from '../hooks/use-tasks'
import { Task } from '../models/task'
import { TaskItem } from './task-item'

export function TasksList() {
  const { taskList } = useTasksList()

  function handleNewTask() {
    taskList.append(Task.createBlank())
  }

  return (
    <>
      <section>
        <Button
          className="w-full"
          icon={PlusIcon}
          onClick={handleNewTask}
          disabled={taskList.someCreating}
        >
          Nova tarefa
        </Button>
      </section>
      <section className="space-y-2">
        {taskList.tasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </section>
    </>
  )
}
