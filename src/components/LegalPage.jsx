const LegalPage = ({ title, lastUpdated, intro, children }) => {
  return (
    <div className="bg-gray-50 py-12 dark:bg-gray-900">
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-black text-gray-900 dark:text-white">{title}</h1>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Last updated: {lastUpdated}</p>
        {intro && <p className="mt-6 text-lg text-gray-700 dark:text-gray-300">{intro}</p>}
        <div className="mt-8 space-y-8 text-gray-700 dark:text-gray-300">{children}</div>
      </article>
    </div>
  )
}

export const LegalSection = ({ heading, children }) => (
  <section>
    <h2 className="mb-3 text-2xl font-bold text-gray-900 dark:text-white">{heading}</h2>
    <div className="space-y-3 leading-relaxed">{children}</div>
  </section>
)

export default LegalPage
