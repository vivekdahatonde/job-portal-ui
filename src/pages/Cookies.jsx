import { Link } from 'react-router-dom'
import LegalPage, { LegalSection } from '../components/LegalPage'
import { useConsent } from '../context/ConsentContext'

const STORAGE_ITEMS = [
  {
    name: 'jobPortalUser, authToken',
    category: 'Essential',
    purpose: 'Keeps you signed in.',
    duration: 'Until you sign out',
  },
  {
    name: 'registeredUsers',
    category: 'Essential',
    purpose: 'Stores the accounts created in this browser so you can sign in again.',
    duration: 'Until you clear browser data',
  },
  {
    name: 'Applications, saved jobs, posted jobs, profile and contact messages',
    category: 'Essential',
    purpose: 'Stores the data you create while using the app, so it is there when you come back.',
    duration: 'Until you clear browser data',
  },
  {
    name: 'cookieConsent',
    category: 'Essential',
    purpose: 'Remembers your answer to the cookie banner so we do not ask on every visit.',
    duration: 'Until you clear browser data',
  },
  {
    name: 'job-portal-theme',
    category: 'Preferences',
    purpose: 'Remembers whether you chose the light or dark theme.',
    duration: 'Until you clear browser data or withdraw consent',
  },
]

const Cookies = () => {
  const { openSettings, hasDecided, preferencesAllowed } = useConsent()

  return (
    <LegalPage
      title="Cookie Policy"
      lastUpdated="December 18, 2026"
      intro="This page explains what JobPortal stores in your browser and how you can control it."
    >
      <LegalSection heading="What we store">
        <p>
          JobPortal does not set cookies. It uses your browser's <code>localStorage</code>, which
          works in a similar way and is covered by this policy. We do not use advertising or analytics
          storage.
        </p>
      </LegalSection>

      <LegalSection heading="Categories">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-gray-300 dark:border-gray-600">
                <th className="py-2 pr-4 font-semibold text-gray-900 dark:text-white">Item</th>
                <th className="py-2 pr-4 font-semibold text-gray-900 dark:text-white">Category</th>
                <th className="py-2 pr-4 font-semibold text-gray-900 dark:text-white">Purpose</th>
                <th className="py-2 font-semibold text-gray-900 dark:text-white">Lasts</th>
              </tr>
            </thead>
            <tbody>
              {STORAGE_ITEMS.map((item) => (
                <tr key={item.name} className="border-b border-gray-200 align-top dark:border-gray-700">
                  <td className="py-2 pr-4">{item.name}</td>
                  <td className="py-2 pr-4">{item.category}</td>
                  <td className="py-2 pr-4">{item.purpose}</td>
                  <td className="py-2">{item.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          <span className="font-semibold">Essential</span> items are needed for the app to work and
          are always on. <span className="font-semibold">Preferences</span> items are only stored if
          you allow them.
        </p>
      </LegalSection>

      <LegalSection heading="Your choices">
        <p>
          {hasDecided
            ? `Your current choice: preferences storage is ${preferencesAllowed ? 'allowed' : 'not allowed'}.`
            : 'You have not made a choice yet.'}{' '}
          If you withdraw consent, the stored theme is removed from your browser right away.
        </p>
        <button
          type="button"
          onClick={openSettings}
          className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700"
        >
          Change cookie settings
        </button>
        <p>
          You can also clear this site's data in your browser settings at any time. That signs you out
          and removes everything listed above.
        </p>
      </LegalSection>

      <LegalSection heading="More information">
        <p>
          See our{' '}
          <Link to="/privacy" className="font-semibold text-primary-600 underline dark:text-primary-400">
            Privacy Policy
          </Link>{' '}
          for how we handle your information in general.
        </p>
      </LegalSection>
    </LegalPage>
  )
}

export default Cookies
