import React, { createContext, useContext, useState } from 'react'

export interface Reminder {
  time: string
}

export interface IEvent {
  id: number
  profilePhoto: string
  title: string
  date: string
  time: string
  description?: string
  reminders: Reminder[]
}

interface SharedForm {
  id: number
  profilePhoto: string
  title: string
  date: string
  time: string
  description?: string
  email: string
  reminders: Reminder[]
}

interface EventContextType {
  events: IEvent[]
  addEvent: (event: Omit<IEvent, 'id'>) => void
  updateEvent: (id: number, event: Omit<IEvent, 'id'>) => void
  deleteEvent: (id: number) => void
  sharedForms: SharedForm[]
  shareForm: (form: Omit<SharedForm, 'id'>, email: string) => void
  setReminderOnShared: (id: number, reminders: Reminder[]) => void
  broadcastPaths: { [eventId: number]: string }
  setBroadcastPath: (eventId: number, group: string) => void
}

const EventContext = createContext<EventContextType | undefined>(undefined)

export const EventProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [events, setEvents] = useState<IEvent[]>([])
  const [sharedForms, setSharedForms] = useState<SharedForm[]>([])
  const [broadcastPaths, setBroadcastPaths] = useState<{ [eventId: number]: string }>({})

  const addEvent = (event: Omit<IEvent, 'id'>) => {
    const newEvent = { ...event, id: Date.now() }
    setEvents((prev) => [...prev, newEvent])
  }

  const updateEvent = (id: number, updated: Omit<IEvent, 'id'>) => {
    setEvents((prev) =>
      prev.map((e) => (e.id === id ? { ...e, ...updated } : e))
    )
  }

  const deleteEvent = (id: number) => {
    setEvents((prev) => prev.filter((e) => e.id !== id))
  }

  const shareForm = (form: Omit<SharedForm, 'id'>, email: string) => {
    const newShared = { ...form, id: Date.now(), reminders: [], email }
    setSharedForms((prev) => [...prev, newShared])
  }

  const setReminderOnShared = (id: number, reminders: Reminder[]) => {
    setSharedForms((prev) =>
      prev.map((s) => (s.id === id ? { ...s, reminders } : s))
    )
    const shared = sharedForms.find((s) => s.id === id)
    if (shared) {
      addEvent({
        profilePhoto: shared.profilePhoto,
        title: shared.title,
        date: shared.date,
        time: shared.time,
        description: shared.description || '',
        reminders,
      })
    }
  }

  const setBroadcastPath = (eventId: number, group: string) => {
    setBroadcastPaths((prev) => ({ ...prev, [eventId]: group }))
  }

  return (
    <EventContext.Provider
      value={{
        events,
        addEvent,
        updateEvent,
        deleteEvent,
        sharedForms,
        shareForm,
        setReminderOnShared,
        broadcastPaths,
        setBroadcastPath,
      }}
    >
      {children}
    </EventContext.Provider>
  )
}

export const useEvents = () => {
  const context = useContext(EventContext)
  if (!context) {
    throw new Error('useEvents must be used within EventProvider')
  }
  return context
}