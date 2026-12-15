import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-b from-indigo-50 via-white to-purple-50">
      <Navbar />
      <section className="flex-1 px-4 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-2 text-sm font-medium text-indigo-700">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            Trusted by businesses worldwide
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 sm:text-7xl leading-tight">
            Manage your electronics business{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              with confidence
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            Keep products, suppliers, customers, and purchase orders together in one powerful platform.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/dashboard" className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-4 font-semibold text-white shadow-lg shadow-indigo-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-200">
              Open Dashboard
            </Link>
            <Link href="/products" className="rounded-xl border border-gray-200 bg-white px-8 py-4 font-semibold text-gray-700 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
              Browse Products
            </Link>
          </div>
          <p className="mt-8 text-sm text-gray-500">
            Need to sign in?{" "}
            <Link href="/login" className="font-medium text-indigo-600 hover:underline">
              Go to login
            </Link>
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
