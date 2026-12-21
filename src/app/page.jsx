import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Pine to Palms Promotions"
              width={180}
              height={48}
              priority
            />
          </div>
          <div className="flex gap-4">
            <Link
              href="/login"
              className="text-sm font-medium text-gray-700 hover:text-gray-900"
            >
              Client Login
            </Link>
            <Link
              href="/admin"
              className="text-sm font-medium bg-gray-900 text-white px-4 py-2 rounded hover:bg-gray-800"
            >
              Admin
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Client & Employee Stores
          </h1>
          <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
            Branded portals for your clients. Reorder, fundraisers, employee programs, and gift campaigns — all in one place you control.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Link
              href="/stores"
              className="bg-gray-900 text-white px-6 py-3 rounded-md font-medium hover:bg-gray-800"
            >
              View Sample Store
            </Link>
            <Link
              href="/gift"
              className="border border-gray-300 text-gray-700 px-6 py-3 rounded-md font-medium hover:bg-gray-50"
            >
              Gift Campaign Demo
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="bg-white border-t border-gray-200">
          <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-10">
            <div>
              <h3 className="font-semibold text-lg">Unlimited Client Stores</h3>
              <p className="mt-2 text-gray-600 text-sm">
                No per-store fees. Create as many branded portals as you need.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Employee & Gift Programs</h3>
              <p className="mt-2 text-gray-600 text-sm">
                Give employees access or run “pick one” gift campaigns.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Self-Service Creation</h3>
              <p className="mt-2 text-gray-600 text-sm">
                Clients can spin up fundraiser stores (sports, music, etc.) themselves.
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 py-6 text-center text-sm text-gray-500">
        Pine to Palms Promotions — Client Stores Platform
      </footer>
    </div>
  );
}
