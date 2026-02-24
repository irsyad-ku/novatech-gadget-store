import Link from "next/link"

export default function Footer() {
  return (

    <footer className="bg-gray-50 border-t border-gray-200 mt-20">

      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center">

        {/* Left */}
        <p className="text-gray-600 text-sm">
          © 2026 NovaTech Store. Built for the Future.
        </p>

        {/* Right */}
        <div className="flex gap-6 text-sm text-gray-500 mt-3 md:mt-0">

          <Link href="#">Privacy</Link>

          <Link href="#">Terms</Link>

          <Link href="#">Cookie Policy</Link>

        </div>

      </div>

    </footer>

  )
}
