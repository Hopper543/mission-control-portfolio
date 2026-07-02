import { createContext, useContext } from 'react'

/** Whether the hero may render — false only mid-launch-sequence. */
export const LaunchContext = createContext({ heroVisible: true })

export const useLaunch = () => useContext(LaunchContext)
