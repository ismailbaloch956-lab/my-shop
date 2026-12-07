import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

export default function Contact() {
  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-b from-emerald-50 to-white">
      <Navbar />

      <section className="px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight mb-4 bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
              Contact
            </h1>
            <p className="text-gray-600 text-lg">
              Get in touch with us.
            </p>
          </div>
          <p className="text-center text-gray-600">Contact form coming soon.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
