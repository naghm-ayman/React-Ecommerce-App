import { Link } from "react-router";
import MotionEffect from "../Ui/MotionEffect";

export default function PageNotFound() {
  return (
    <MotionEffect>

    <div className="flex w-full flex-col items-center justify-center p-4 mt-10 md:mt-20 text-center">
      <h1 className="text-8xl font-extrabold text-gray-800 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-gray-700 mb-6">
        Oops! Page not found
      </h2>
      <p className="text-gray-500 mb-8 max-w-md">
        The page you’re looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link
        to="/"
        className="rounded bg-secondary px-6 py-3 text-white font-medium shadow-lg transition hover:bg-secondary/90"
      >
        Go Back Home
      </Link>
    </div>
    </MotionEffect>
  )
}
