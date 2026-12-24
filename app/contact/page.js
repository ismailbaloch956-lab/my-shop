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
          <div className="text-center text-gray-600 space-y-3">
            <p>
              Email: <a className="text-emerald-700 hover:underline" href="mailto:ismailbaloch956@gmail.com">ismailbaloch956@gmail.com</a>
            </p>
            <p>
              Phone: <a className="text-emerald-700 hover:underline" href="tel:03356537879">03356537879</a>
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
