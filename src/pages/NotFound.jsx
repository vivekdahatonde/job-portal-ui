import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="text-6xl font-black text-gray-900 dark:text-white">404</h1>
      <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
        We could not find the page you were looking for.
      </p>
      <Link
        to="/"
        className="mt-8 rounded-lg bg-primary-600 px-6 py-3 font-semibold text-white hover:bg-primary-700"
      >
        Back to home
      </Link>
    </div>
  )
}

export default NotFound
