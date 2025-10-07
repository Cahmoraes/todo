import { cx } from 'class-variance-authority'
import React, { useState } from 'react'

import CheckIcon from '../assets/icons/check.svg?react'
import PencilIcon from '../assets/icons/pencil.svg?react'
import TrashIcon from '../assets/icons/trash.svg?react'
import XIcon from '../assets/icons/x.svg?react'
import { ButtonIcon } from '../components/button-icon'
import { Card } from '../components/card'
import { InputCheckbox } from '../components/input-checkbox'
import { InputText } from '../components/input-text'
import { Text } from '../components/text'
import { useTasksList } from '../hooks/use-tasks'
import { Task, TaskState } from '../models/task'

export interface TaskItemProps {
  task: Task
}

export function TaskItem({ task }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(task.state === TaskState.Creating)
  const { taskList } = useTasksList()
  const [taskTitle, setTaskTitle] = useState(task.title ?? '')

  function handleChangeTaskTitle(e: React.ChangeEvent<HTMLInputElement>): void {
    setTaskTitle(e.target.value ?? '')
  }

  function handleEditTask(): void {
    setIsEditing(true)
  }

  function handleExitEditTask(): void {
    if (task.state === 'creating') {
      taskList.delete(task)
    }
    setIsEditing(false)
  }

  function handleChangeTaskStatus(): void {
    task.update({
      concluded: !task.concluded,
    })
    taskList.update(task)
  }

  function handleSaveTask(e: React.FormEvent<HTMLFormElement>): void {
    e.preventDefault()
    task.update({
      title: taskTitle,
    })
    taskList.update(task)
    setIsEditing(false)
  }

  function handleClickDeleteTask(): void {
    taskList.delete(task)
  }

  return (
    <Card size="md">
      {!isEditing ? (
        <div className="flex items-center gap-4">
          <InputCheckbox
            value={task.title}
            checked={task.concluded}
            onChange={handleChangeTaskStatus}
          />
          <Text
            className={cx('flex-1', {
              'line-through': task.concluded,
            })}
          >
            {task.title}
          </Text>
          <div className="flex gap-1">
            <ButtonIcon
              icon={TrashIcon}
              type="button"
              variant="tertiary"
              onClick={handleClickDeleteTask}
            />
            <ButtonIcon
              type="button"
              icon={PencilIcon}
              variant="tertiary"
              onClick={handleEditTask}
            />
          </div>
        </div>
      ) : (
        <form onSubmit={handleSaveTask} className="flex items-center gap-4">
          <InputText
            className="flex-1"
            onChange={handleChangeTaskTitle}
            required
            autoFocus
          />
          <div className="flex gap-1">
            <ButtonIcon
              type="button"
              icon={XIcon}
              variant="secondary"
              onClick={handleExitEditTask}
            />
            <ButtonIcon type="submit" icon={CheckIcon} variant="primary" />
          </div>
        </form>
      )}
    </Card>
  )
}
