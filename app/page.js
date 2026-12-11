import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-b from-indigo-50 via-white to-purple-50">
      <Navbar />
      <section className="flex-1 px-4 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-4 font-semibold uppercase tracking-[0.2em] text-indigo-600">Khan Electronics</p>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            Manage your electronics business with confidence.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            Keep products, suppliers, customers, and purchase orders together in one place.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/dashboard" className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700">
              Open Dashboard
            </Link>
            <Link href="/products" className="rounded-lg border border-indigo-200 bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50">
              Manage Products
            </Link>
          </div>
          <p className="mt-6 text-sm text-gray-500">
            Need to sign in? <Link href="/login" className="font-medium text-indigo-600 hover:underline">Go to login</Link>
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
