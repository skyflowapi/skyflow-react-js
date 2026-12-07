/*
  Copyright (c) 2026 Skyflow, Inc.
*/
type Callback = (...args: unknown[]) => void

interface EventEntry {
  priority: boolean
  callback: Callback
}

class EventEmitter {
  events: Record<string, EventEntry[]>

  constructor() {
    this.events = {}
  }

  on(event: string, callback: Callback, priority = false): void {
    if (this.events[event]) {
      this.events[event].push({ priority, callback })
    } else {
      this.events[event] = [{ priority, callback }]
    }
  }

  off(event: string, callback: Callback): void {
    const eventCallbacks = this.events[event]

    if (!eventCallbacks) {
      return
    }

    const indexOfCallback = eventCallbacks.findIndex((iEvent) => iEvent.callback === callback)

    eventCallbacks.splice(indexOfCallback, 1)
  }

  _emit(event: string, ...args: unknown[]): void {
    const eventCallbacks = this.events[event]

    if (!eventCallbacks) {
      return
    }

    eventCallbacks.forEach((iEvent) => {
      iEvent.callback(...args)
    })
  }

  hasListener(event: string): boolean {
    const eventCallbacks = this.events[event]

    if (!eventCallbacks) {
      return false
    }

    return eventCallbacks.length > 0
  }

  resetEvents() {
    const tempEvents: Record<string, EventEntry[]> = {}
    Object.keys(this.events).forEach((eventName) => {
      const events = this.events[eventName]
      if (events && events.length > 0) {
        const newEvents: EventEntry[] = []
        events.forEach((event) => {
          if (event.priority) newEvents.push(event)
        })
        tempEvents[eventName] = newEvents
      }
    })

    this.events = tempEvents
  }
}

export default EventEmitter
