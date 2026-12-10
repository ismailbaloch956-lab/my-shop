import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Link from "next/link";

const pages = [
  { name: "About", href: "/about", description: "Learn about our company and mission.", color: "from-indigo-500 to-purple-500" },
  { name: "Products", href: "/products", description: "Browse our featured products.", color: "from-pink-500 to-rose-500" },
  { name: "Suppliers", href: "/suppliers", description: "Manage your supplier contacts and balances.", color: "from-indigo-500 to-purple-500" },
  { name: "Customers", href: "/customers", description: "Manage your customer contacts and balances.", color: "from-blue-500 to-cyan-500" },
  { name: "Categories", href: "/categories", description: "Manage your product categories.", color: "from-purple-500 to-fuchsia-500" },
  { name: "Contact", href: "/contact", description: "Get in touch with us.", color: "from-emerald-500 to-teal-500" },
];

export default function Dashboard() {
  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-b from-indigo-50 to-white">
      <Navbar />

      <section className="px-4 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Dashboard
            </h1>
            <p className="text-gray-600 text-lg">
              Manage and navigate all your pages from here.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {pages.map((page) => (
              <Link
                key={page.name}
                href={page.href}
                className="group block p-6 rounded-xl border bg-white shadow-sm hover:shadow-md hover:border-indigo-300 transition-all"
              >
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${page.color} mb-4`} />
                <h2 className="text-xl font-semibold mb-2 text-gray-900 group-hover:text-indigo-600 transition-colors">
                  {page.name}
                </h2>
                <p className="text-gray-600 text-sm">{page.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
