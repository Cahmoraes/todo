import ExtendedSet from '@cahmoraes93/extended-set'

export class Observable {
  protected readonly _subscribers: ExtendedSet<CallableFunction>

  constructor() {
    this._subscribers = new ExtendedSet()
  }

  public subscribe(subscriber: CallableFunction): () => void {
    this._subscribers.add(subscriber)
    return () => {
      this._subscribers.delete(subscriber)
    }
  }

  public unsubscribe(subscriber: CallableFunction): void {
    this._subscribers.delete(subscriber)
  }

  public clear(): void {
    this._subscribers.clear()
  }

  public notify(object: any): void {
    for (const subscriber of this._subscribers) {
      subscriber(object)
    }
  }
}
