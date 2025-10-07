import type { Optional } from '../@types/optional'

export const TASKS_KEY = '@tasks'

export const TaskState = {
  Creating: 'creating',
  Created: 'created',
} as const

export type TaskState = (typeof TaskState)[keyof typeof TaskState]

export interface TaskConstructor {
  id: string
  title: string
  concluded?: boolean
  state?: TaskState
}

export type TaskCreate = Optional<TaskConstructor, 'id'>
export type TaskUpdate = Omit<Partial<TaskConstructor>, 'id'>

export class Task {
  private _id: string
  private _title: string
  private _concluded: boolean
  private _state: TaskState

  private constructor(props: TaskConstructor) {
    this._id = props.id
    this._title = props.title
    this._concluded = props.concluded ?? false
    this._state = props.state ? TaskState.Created : TaskState.Creating
  }

  public static create(props: TaskCreate): Task {
    const id = props.id ?? this.createId()
    return new Task({
      ...props,
      id,
    })
  }

  public static createBlank(): Task {
    return new Task({
      id: this.createId(),
      title: '',
      state: TaskState.Creating,
    })
  }

  public static restore(props: TaskConstructor): Task {
    return new Task(props)
  }

  private static createId(): string {
    return Math.random().toString(36).slice(2, 9)
  }

  get id(): string {
    return this._id
  }

  get title(): string {
    return this._title
  }

  get concluded(): boolean {
    return this._concluded
  }

  get state(): TaskState | undefined {
    return this._state
  }

  public update(props: TaskUpdate): void {
    this._title = props.title ?? this._title
    this._concluded = props.concluded ?? this._concluded
    this._state = props.state ?? this._state
  }

  public toObject() {
    return {
      id: this._id,
      title: this._title,
      concluded: this._concluded,
      state: this._state,
    }
  }
}
