import { Link } from 'react-router-dom'
import LegalPage, { LegalSection } from '../components/LegalPage'

const Terms = () => {
  return (
    <LegalPage
      title="Terms of Service"
      lastUpdated="December 18, 2026"
      intro="By using JobPortal you agree to these terms. If you do not agree, please do not use the app."
    >
      <LegalSection heading="Using JobPortal">
        <ul className="list-disc space-y-1 pl-6">
          <li>You must provide accurate information when you register and apply.</li>
          <li>You are responsible for activity under your account.</li>
          <li>Do not use the app to post misleading, unlawful or discriminatory content.</li>
        </ul>
      </LegalSection>

      <LegalSection heading="Job seekers">
        <p>
          Applying for a job shares your profile information with the employer who posted it. We do
          not guarantee that any employer will respond or that any application will succeed.
        </p>
      </LegalSection>

      <LegalSection heading="Employers">
        <p>
          You are responsible for the accuracy of the jobs you post and for how you treat the
          applicants you receive. Job postings must describe real opportunities.
        </p>
      </LegalSection>

      <LegalSection heading="Availability and changes">
        <p>
          The app is provided as is, without warranties of any kind. Because data is currently stored
          in your browser, it can be lost if you clear your browser data. We may change or remove
          features, and we may update these terms by changing the date at the top of this page.
        </p>
      </LegalSection>

      <LegalSection heading="Related policies">
        <p>
          See our{' '}
          <Link to="/privacy" className="font-semibold text-primary-600 underline dark:text-primary-400">
            Privacy Policy
          </Link>{' '}
          and{' '}
          <Link to="/cookies" className="font-semibold text-primary-600 underline dark:text-primary-400">
            Cookie Policy
          </Link>
          . For questions, use our{' '}
          <Link to="/contact" className="font-semibold text-primary-600 underline dark:text-primary-400">
            Contact page
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPage>
  )
}

export default Terms
