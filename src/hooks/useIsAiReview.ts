import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/** True when the form was opened from an AI review button. The prerendered page always says false. */
export const useIsAiReview = () =>
  useSyncExternalStore(
    subscribe,
    () => new URLSearchParams(window.location.search).get('for') === 'ai-review',
    () => false,
  )
