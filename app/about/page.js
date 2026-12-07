import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

export default function About() {
  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-b from-purple-50 to-white">
      <Navbar />

      <section className="px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              About Khan Electronics
            </h1>
            <p className="text-gray-600 text-lg">
              Helping businesses grow online since day one.
            </p>
          </div>

          <div className="space-y-12">
            <div className="bg-white p-8 rounded-xl border border-indigo-100 shadow-sm hover:shadow-md transition-shadow">
              <h2 className="text-2xl font-semibold mb-4 text-indigo-600">Our mission</h2>
              <p className="text-gray-600 leading-relaxed">
                We believe every business deserves a fast, secure, and beautiful
                online presence. Khan Electronics gives you the tools to launch and scale
                without the complexity.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-purple-100 shadow-sm hover:shadow-md transition-shadow">
              <h2 className="text-2xl font-semibold mb-4 text-purple-600">What we value</h2>
              <ul className="space-y-3 text-gray-600 leading-relaxed list-disc pl-5">
                <li>Simplicity first</li>
                <li>Performance that matters</li>
                <li>Security by default</li>
                <li>Support you can count on</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
