"use client";

import { useEffect, useState } from "react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

export default function Brands() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [logo, setLogo] = useState("");
  const [description, setDescription] = useState("");
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    let mounted = true;
    fetch("/api/brands")
      .then((res) => res.json())
      .then((data) => {
        if (mounted && data.success) setBrands(data.data);
      })
      .catch(() => {})
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  const handleAddBrand = async (e) => {
    e.preventDefault();
    if (!name) return;
    try {
      const res = await fetch("/api/brands", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, logo, description }),
      });
      const data = await res.json();
      if (data.success) {
        setBrands([data.data, ...brands]);
        setName("");
        setLogo("");
        setDescription("");
        setShowForm(false);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-b from-amber-50 to-white">
      <Navbar />

      <section className="px-4 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight mb-4 bg-gradient-to-r from-amber-600 to-orange-500 bg-clip-text text-transparent">
              Brands
            </h1>
            <p className="text-gray-600 text-lg">
              Explore our trusted brand partners.
            </p>
          </div>

          <div className="flex justify-end mb-6">
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-amber-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-amber-700 transition-colors"
            >
              {showForm ? "Cancel" : "Add Brand"}
            </button>
          </div>

          {showForm && (
            <div className="bg-white rounded-xl shadow-sm border border-amber-100 p-8 mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Brand</h2>
              <form onSubmit={handleAddBrand} className="grid md:grid-cols-3 gap-6 items-end">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Brand Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Apple"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Logo Emoji</label>
                  <input
                    type="text"
                    value={logo}
                    onChange={(e) => setLogo(e.target.value)}
                    placeholder="🍎"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Brand description"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-amber-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-amber-700 transition-colors"
                >
                  Add Brand
                </button>
              </form>
            </div>
          )}

          {loading && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-amber-500 border-t-transparent" />
              <p className="mt-4 text-gray-600">Loading brands...</p>
            </div>
          )}

          {!loading && brands.length > 0 && (
            <div className="grid md:grid-cols-3 gap-6">
              {brands.map((brand) => (
                <div
                  key={brand._id}
                  className="bg-white rounded-2xl shadow-sm border border-amber-100 p-8 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="text-5xl mb-4">{brand.logo || "🏷️"}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{brand.name}</h3>
                  <p className="text-gray-500 text-sm">{brand.description || "No description"}</p>
                </div>
              ))}
            </div>
          )}

          {!loading && brands.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600">No brands yet. Add your first brand above.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
