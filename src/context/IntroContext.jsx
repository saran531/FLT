import { createContext, useContext } from 'react'

export const IntroContext = createContext({
  showIntro: false,
})

export function useIntro() {
  return useContext(IntroContext)
}
