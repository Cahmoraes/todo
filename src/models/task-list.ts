import ExtendedSet from '@cahmoraes93/extended-set'

import { Observable } from './observable'
import { Task } from './task'

export class TaskList extends Observable {
  private readonly _tasks: ExtendedSet<Task>

  private constructor(tasks: Task[] | ExtendedSet<Task>) {
    super()
    this._tasks = new ExtendedSet(tasks)
  }

  public static from(tasks: Task[] | ExtendedSet<Task>): TaskList {
    return new TaskList(tasks)
  }

  public static empty(): TaskList {
    return new TaskList([])
  }

  get concluded(): number {
    return this._tasks.filter((task) => Boolean(task.concluded)).size
  }

  get count(): number {
    return this._tasks.filter((task) => task.state === 'created').size
  }

  get someCreating(): boolean {
    return this._tasks.some((task) => task.state === 'creating')
  }

  public append(task: Task): void {
    this._tasks.add(task)
    this.notify()
  }

  public clear(): void {
    this._tasks.clear()
    this.notify()
  }

  public notify(): void {
    super.notify(new ExtendedSet(this._tasks))
  }

  public get tasks(): Task[] {
    return this._tasks.toArray()
  }

  public update(other: Task): void {
    const task = this._tasks.find((task) => task.id === other.id)
    if (!task) return
    this.notify()
  }

  public delete(task: Task): void {
    if (!this._tasks.has(task)) return
    this._tasks.delete(task)
    this.notify()
  }

  public toString(): string {
    const tasksToArray = this._tasks.map((task) => task.toObject()).toArray()
    return JSON.stringify(tasksToArray)
  }
}
