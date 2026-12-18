import { Link } from 'react-router-dom'
import LegalPage, { LegalSection } from '../components/LegalPage'

const Privacy = () => {
  return (
    <LegalPage
      title="Privacy Policy"
      lastUpdated="December 18, 2026"
      intro="This policy explains what information JobPortal handles when you use the app, why, and what control you have over it."
    >
      <LegalSection heading="What we collect">
        <p>When you use JobPortal, the app handles the following information:</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>Account details you provide when you register, such as your name, email address and role.</li>
          <li>Profile information you add, such as your phone number, skills, experience and portfolio link.</li>
          <li>Activity in the app, such as jobs you apply to, jobs you save and jobs you post as an employer.</li>
          <li>Messages you send through the Contact form.</li>
          <li>Your cookie and theme preferences.</li>
        </ul>
      </LegalSection>

      <LegalSection heading="Where your data is stored">
        <p>
          This version of JobPortal has no server. The information above is stored in your own browser
          (using <code>localStorage</code>) and is not sent to us or to anyone else. Clearing your
          browser data removes it. It also means your data is not available on other devices or
          browsers.
        </p>
      </LegalSection>

      <LegalSection heading="How we use it">
        <ul className="list-disc space-y-1 pl-6">
          <li>To sign you in and keep you signed in.</li>
          <li>To show you your applications, saved jobs and posted jobs.</li>
          <li>To let employers see applicants for jobs they posted.</li>
          <li>To remember your preferences, if you allow it.</li>
        </ul>
        <p>We do not use your information for advertising or analytics, and we do not sell it.</p>
      </LegalSection>

      <LegalSection heading="Cookies and browser storage">
        <p>
          Details of what we store in your browser, and how to change your choices, are in our{' '}
          <Link to="/cookies" className="font-semibold text-primary-600 underline dark:text-primary-400">
            Cookie Policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection heading="Your choices">
        <ul className="list-disc space-y-1 pl-6">
          <li>You can edit your profile information from your Profile page.</li>
          <li>You can change your cookie choices at any time from the Cookie Policy page.</li>
          <li>You can remove all stored data by clearing this site's data in your browser settings.</li>
        </ul>
      </LegalSection>

      <LegalSection heading="Changes to this policy">
        <p>
          If this policy changes, we will update the date at the top of this page. If the app later
          starts sending data to a server, this policy will be updated before that happens.
        </p>
      </LegalSection>

      <LegalSection heading="Questions">
        <p>
          If you have any questions about this policy, please use our{' '}
          <Link to="/contact" className="font-semibold text-primary-600 underline dark:text-primary-400">
            Contact page
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPage>
  )
}

export default Privacy
