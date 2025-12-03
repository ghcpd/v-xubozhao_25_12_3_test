import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const FeedbackContext = createContext(undefined)
const STORAGE_KEY = 'mdc_feedbacks_v1'

const loadInitial = () => {
  if (typeof window === 'undefined') return {}
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : {}
  } catch (err) {
    console.warn('Failed to parse feedback storage', err)
    return {}
  }
}

export function FeedbackProvider({ children }) {
  const [feedbacks, setFeedbacks] = useState(loadInitial)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(feedbacks))
    } catch (err) {
      console.warn('Failed to persist feedback storage', err)
    }
  }, [feedbacks])

  const addFeedback = (courseId, feedback) => {
    setFeedbacks((prev) => {
      const list = prev[courseId] ?? []
      return { ...prev, [courseId]: [feedback, ...list] }
    })
  }

  const value = useMemo(() => ({ feedbacks, addFeedback }), [feedbacks])

  return <FeedbackContext.Provider value={value}>{children}</FeedbackContext.Provider>
}

export function useFeedback() {
  const ctx = useContext(FeedbackContext)
  if (!ctx) throw new Error('useFeedback must be used inside FeedbackProvider')
  return ctx
}

export function selectFeedbackForCourse(feedbacks, courseId) {
  return feedbacks?.[courseId] ?? []
}
