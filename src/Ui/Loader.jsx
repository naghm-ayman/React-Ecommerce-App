
export default function Loader() {
  return (
    <div className="flex h-40 w-full items-center justify-center">
      <div className="relative h-16 w-16">
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-gray-200 border-t-secondary"></div>
        <div className="absolute inset-2 rounded-full bg-white"></div>
      </div>
    </div>
  )
}
