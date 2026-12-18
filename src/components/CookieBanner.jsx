import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useConsent } from '../context/ConsentContext'

const CookieBanner = () => {
  const {
    isBannerVisible,
    hasDecided,
    preferencesAllowed,
    acceptAll,
    rejectNonEssential,
    savePreferences,
    closeSettings,
  } = useConsent()

  const [showManage, setShowManage] = useState(false)
  const [preferencesChoice, setPreferencesChoice] = useState(false)

  // Reopening the banner from the footer or the Cookie Policy page should start
  // on the "Manage" view with the user's saved choice pre-selected.
  useEffect(() => {
    if (isBannerVisible && hasDecided) {
      setShowManage(true)
      setPreferencesChoice(preferencesAllowed)
    }
    if (!isBannerVisible) {
      setShowManage(false)
    }
  }, [isBannerVisible, hasDecided, preferencesAllowed])

  if (!isBannerVisible) return null

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      className="fixed inset-x-0 bottom-0 z-50 p-4"
    >
      <div className="mx-auto max-w-4xl rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl dark:border-gray-700 dark:bg-gray-800">
        <h2 id="cookie-banner-title" className="text-lg font-bold text-gray-900 dark:text-white">
          Your privacy choices
        </h2>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
          We store a small amount of data in your browser. Some of it is essential, such as keeping
          you signed in. Other data, such as your theme choice, is optional. Read our{' '}
          <Link to="/cookies" className="font-semibold text-primary-600 underline dark:text-primary-400">
            Cookie Policy
          </Link>{' '}
          and{' '}
          <Link to="/privacy" className="font-semibold text-primary-600 underline dark:text-primary-400">
            Privacy Policy
          </Link>
          .
        </p>

        {showManage && (
          <div className="mt-4 space-y-3 rounded-xl bg-gray-50 p-4 dark:bg-gray-900/50">
            <label className="flex items-start gap-3">
              <input type="checkbox" checked disabled className="mt-1 h-4 w-4" />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                <span className="font-semibold">Essential</span> (always on). Keeps you signed in and
                remembers your cookie choice.
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={preferencesChoice}
                onChange={(e) => setPreferencesChoice(e.target.checked)}
                className="mt-1 h-4 w-4"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                <span className="font-semibold">Preferences</span>. Remembers your light or dark theme
                between visits.
              </span>
            </label>
          </div>
        )}

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-end">
          {showManage ? (
            <>
              {hasDecided && (
                <button
                  type="button"
                  onClick={closeSettings}
                  className="rounded-lg px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                >
                  Cancel
                </button>
              )}
              <button
                type="button"
                onClick={() => savePreferences(preferencesChoice)}
                className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700"
              >
                Save choices
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setShowManage(true)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-700"
              >
                Manage
              </button>
              <button
                type="button"
                onClick={rejectNonEssential}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-700"
              >
                Reject non-essential
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700"
              >
                Accept all
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default CookieBanner
