import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl -top-24 -left-24 animate-blob" />
        <div className="absolute top-0 left-1/2 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl -top-24 animate-blob" style={{ animationDelay: "2s" }} />
        <div className="absolute top-0 left-3/4 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl -top-24 animate-blob" style={{ animationDelay: "4s" }} />
      </div>

      <Navbar />

      <section className="relative z-10 flex-1 px-4 pt-20 pb-32 sm:py-28">
        <div className="mx-auto max-w-6xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-5 py-2 text-sm font-semibold text-indigo-700 mb-8 backdrop-blur-sm border border-indigo-200/50">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Trusted by 500+ businesses
          </div>
          <h1 className="text-6xl font-extrabold tracking-tight text-gray-900 sm:text-8xl mb-8 leading-tight">
            Build your electronics{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-rose-500">
              empire
            </span>{" "}
            with confidence
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl leading-8 text-gray-600 mb-10">
            Keep products, suppliers, customers, sales, and purchase orders together in one powerful, beautiful platform.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
            <Link href="/dashboard" className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl text-lg font-bold shadow-xl shadow-indigo-300 hover:shadow-2xl hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2">
              <span>🚀</span> Open Dashboard
            </Link>
            <Link href="/products" className="px-8 py-4 border-2 border-indigo-200 bg-white rounded-2xl text-lg font-bold text-indigo-700 hover:bg-indigo-50 hover:border-indigo-300 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2">
              <span>📦</span> Browse Products
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto opacity-90">
            <div className="p-6 rounded-2xl bg-white/50 backdrop-blur-sm border border-white/30 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600 mb-4 text-2xl">📦</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Products</h3>
              <p className="text-sm text-gray-500">Manage your entire product catalog</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/50 backdrop-blur-sm border border-white/30 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600 mb-4 text-2xl">💰</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Sales</h3>
              <p className="text-sm text-gray-500">Track all your sales and revenue</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/50 backdrop-blur-sm border border-white/30 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-pink-100 flex items-center justify-center text-pink-600 mb-4 text-2xl">📊</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Inventory</h3>
              <p className="text-sm text-gray-500">Monitor stock levels in real time</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
