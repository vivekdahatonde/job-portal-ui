import { createContext, useContext, useEffect, useState } from 'react'
import { readStoredConsent, useConsent } from './ConsentContext'

const ThemeContext = createContext()

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light')
  const [isInitialized, setIsInitialized] = useState(false)
  const { preferencesAllowed } = useConsent()

  useEffect(() => {
    // Only read a saved theme if the user has consented to preference storage
    const saved = readStoredConsent()?.preferences
      ? localStorage.getItem('job-portal-theme')
      : null
    const initialTheme = saved === 'dark' ? 'dark' : 'light'
    console.log('Initializing theme:', initialTheme)
    setTheme(initialTheme)
    setIsInitialized(true)
  }, [])

  useEffect(() => {
    if (!isInitialized) return

    const root = document.documentElement
    console.log('Applying theme:', theme)
    
    // Remove both classes first
    root.classList.remove('light', 'dark')
    
    // Add the current theme class
    root.classList.add(theme)
    
    // Persist only with consent; otherwise the theme lasts for this visit only
    if (preferencesAllowed) {
      localStorage.setItem('job-portal-theme', theme)
    } else {
      localStorage.removeItem('job-portal-theme')
    }

    console.log('DOM classes after update:', root.className)
  }, [theme, isInitialized, preferencesAllowed])

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    console.log('Toggling theme from', theme, 'to', newTheme)
    setTheme(newTheme)
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isInitialized }}>
      {children}
    </ThemeContext.Provider>
  )
}