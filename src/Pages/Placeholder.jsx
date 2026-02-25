import { Link } from "react-router";
import MotionEffect from "../Ui/MotionEffect";

export default function Placeholder() {
  return (
    <MotionEffect>

    <div className="flex w-full flex-col items-center justify-center p-4 mt-10 md:mt-20 text-center">
      <h1 className="text-8xl font-extrabold text-gray-800 mb-4">COMING SOON!</h1>
      <p className="text-gray-500 mb-8 max-w-md">
      The page you are looking for is still under development, so we appreciate your patience.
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
