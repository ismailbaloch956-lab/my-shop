"use client";

import { useEffect, useState } from "react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import ProductCard from "@/app/components/Product";

const emptyProduct = { name: "", image: "", detail: "", price: "", category: "General" };

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(emptyProduct);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const controller = new AbortController();

    const loadProducts = async () => {
      try {
        const response = await fetch("/api/products", { signal: controller.signal });
        const result = await response.json();
        if (!response.ok || !result.success || !Array.isArray(result.data)) {
          throw new Error(result.error || "Could not load products.");
        }
        setProducts(result.data);
      } catch (error) {
        if (error.name !== "AbortError") {
          setLoadError(error.message || "Could not load products.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    loadProducts();
    return () => controller.abort();
  }, []);

  const handleAddProduct = async (event) => {
    event.preventDefault();
    setSaveError("");
    setSaving(true);

    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, price: Number(form.price) }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Could not save product.");
      }

      setProducts((current) => [result.data, ...current]);
      setForm(emptyProduct);
    } catch (error) {
      setSaveError(error.message || "Could not save product. Check your database connection and try again.");
    } finally {
      setSaving(false);
    }
  };

  const categories = ["All", ...new Set(products.map((item) => item.category))];
  const filtered = selectedCategory === "All"
    ? products
    : products.filter((item) => item.category === selectedCategory);

  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-b from-pink-50 to-white">
      <Navbar />
      <section className="px-4 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight mb-4 bg-gradient-to-r from-pink-600 to-rose-500 bg-clip-text text-transparent">Products</h1>
            <p className="text-gray-600 text-lg">Add products to your inventory and use them in purchase orders.</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-pink-100 p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Product</h2>
            <form onSubmit={handleAddProduct} className="grid md:grid-cols-2 gap-4">
              <input aria-label="Product name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Product name" className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900" required />
              <input aria-label="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Category" className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900" required />
              <input aria-label="Image URL" type="url" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="Image URL (https://...)" className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900" required />
              <input aria-label="Selling price" type="number" min="0" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="Selling price" className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900" required />
              <textarea aria-label="Product details" value={form.detail} onChange={(e) => setForm({ ...form, detail: e.target.value })} placeholder="Product details" rows={3} className="md:col-span-2 w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900" required />
              {saveError && <p role="alert" className="md:col-span-2 text-sm text-red-700">{saveError}</p>}
              <button type="submit" disabled={saving} className="md:col-span-2 justify-self-start rounded-lg bg-pink-600 px-6 py-2 font-medium text-white hover:bg-pink-700 disabled:opacity-60">
                {saving ? "Saving product..." : "Save product"}
              </button>
            </form>
          </div>

          {loading && <p className="py-8 text-center text-gray-600">Loading products...</p>}
          {!loading && loadError && <p role="alert" className="py-8 text-center text-red-700">{loadError}</p>}
          {!loading && !loadError && products.length === 0 && <p className="py-8 text-center text-gray-600">No saved products yet. Add one above; it will then be available in Purchases.</p>}

          {!loading && !loadError && products.length > 0 && (
            <>
              <div className="flex flex-wrap justify-center gap-2 mb-8">
                {categories.map((category) => (
                  <button key={category} onClick={() => setSelectedCategory(category)} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedCategory === category ? "bg-pink-600 text-white" : "bg-white text-gray-700 border hover:bg-pink-50"}`}>
                    {category}
                  </button>
                ))}
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {filtered.map((item) => (
                  <ProductCard key={item._id} name={item.name} src={item.image} detail={item.detail} category={item.category} price={item.price} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}
