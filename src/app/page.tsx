import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-white">
        Welcome to School Management
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Link
          href="/addSchool"
          className="block bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition text-center"
        >
          <h2 className="text-xl font-semibold mb-2 text-gray-900">Add School</h2>
          <p className="text-gray-600">
            Create a new school entry with details and image.
          </p>
        </Link>

        <Link
          href="/showSchools"
          className="block bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition text-center"
        >
          <h2 className="text-xl font-semibold mb-2 text-gray-900">Show Schools</h2>
          <p className="text-gray-600">
            Browse all saved schools in a clean grid layout.
          </p>
        </Link>
      </div>
    </div>
  );
}
