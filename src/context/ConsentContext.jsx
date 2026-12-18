import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const ConsentContext = createContext()

// Storing the consent choice itself is strictly necessary: without it the banner
// could never remember that the user already answered.
export const CONSENT_STORAGE_KEY = 'cookieConsent'

// Keys that are removed from the browser when the user withholds consent for them.
const PREFERENCE_KEYS = ['job-portal-theme']

export const useConsent = () => {
  const context = useContext(ConsentContext)
  if (context === undefined) {
    throw new Error('useConsent must be used within a ConsentProvider')
  }
  return context
}

// Safe to call outside React (e.g. from a one-off effect). Returns null if the
// user has not decided yet or the stored value is unreadable.
export const readStoredConsent = () => {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return typeof parsed?.preferences === 'boolean' ? parsed : null
  } catch {
    return null
  }
}

export const ConsentProvider = ({ children }) => {
  const [consent, setConsent] = useState(readStoredConsent)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)

  const save = useCallback((preferences) => {
    const next = { preferences, decidedAt: new Date().toISOString() }
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next))
    if (!preferences) {
      PREFERENCE_KEYS.forEach((key) => localStorage.removeItem(key))
    }
    setConsent(next)
    setIsSettingsOpen(false)
  }, [])

  const acceptAll = useCallback(() => save(true), [save])
  const rejectNonEssential = useCallback(() => save(false), [save])
  const savePreferences = useCallback((preferences) => save(Boolean(preferences)), [save])
  const openSettings = useCallback(() => setIsSettingsOpen(true), [])
  const closeSettings = useCallback(() => setIsSettingsOpen(false), [])

  const value = useMemo(
    () => ({
      consent,
      hasDecided: consent !== null,
      preferencesAllowed: consent?.preferences === true,
      isBannerVisible: consent === null || isSettingsOpen,
      acceptAll,
      rejectNonEssential,
      savePreferences,
      openSettings,
      closeSettings,
    }),
    [consent, isSettingsOpen, acceptAll, rejectNonEssential, savePreferences, openSettings, closeSettings]
  )

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>
}
