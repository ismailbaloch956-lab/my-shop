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
  const [uploadingImage, setUploadingImage] = useState(false);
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

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setSaveError("");
    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const response = await fetch("/api/upload", { method: "POST", body: formData });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Could not upload image.");
      }
      setForm((current) => ({ ...current, image: result.url }));
    } catch (error) {
      setSaveError(error.message || "Could not upload image.");
      event.target.value = "";
    } finally {
      setUploadingImage(false);
    }
  };

  const categories = ["All", ...new Set(products.map((item) => item.category))];
  const filtered = selectedCategory === "All"
    ? products
    : products.filter((item) => item.category === selectedCategory);

  return (
    <main className="min-h-screen flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl -top-40 -left-20 animate-blob" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl -top-40 -right-20 animate-blob" style={{ animationDelay: "2s" }} />
      </div>

      <Navbar />

      <section className="relative z-10 px-4 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-pink-100 px-4 py-1.5 text-xs font-semibold text-pink-700 mb-6 backdrop-blur-sm border border-pink-200/50 uppercase tracking-wider">
              Product Catalog
            </div>
            <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl mb-6 leading-tight">
              Discover Amazing{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-rose-500">
                Products
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-gray-600">
              Explore our curated collection of premium electronics and accessories.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-lg rounded-3xl border border-white/50 p-8 shadow-xl mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Product</h2>
            <form onSubmit={handleAddProduct} className="grid md:grid-cols-4 gap-4 items-end">
              <div className="col-span-4 md:col-span-1">
                <label className="block text-sm font-medium text-gray-500 mb-2 uppercase tracking-wider">Product Name</label>
                <input
                  aria-label="Product name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. AirPods Pro"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 bg-gray-50"
                  required
                />
              </div>
              <div className="col-span-4 md:col-span-1">
                <label className="block text-sm font-medium text-gray-500 mb-2 uppercase tracking-wider">Category</label>
                <input
                  aria-label="Category"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  placeholder="e.g. iPhone Accessories"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 bg-gray-50"
                  required
                />
              </div>
              <div className="col-span-4 md:col-span-1">
                <label className="block text-sm font-medium text-gray-500 mb-2 uppercase tracking-wider">Product Image</label>
                <input
                  aria-label="Upload product image"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 bg-gray-50"
                />
                <p className="mt-1 text-xs text-gray-500">{uploadingImage ? "Uploading image…" : form.image ? "Image uploaded to Cloudinary" : "Choose an image to upload (max 5 MB)."}</p>
              </div>
              <div className="col-span-4 md:col-span-1">
                <label className="block text-sm font-medium text-gray-500 mb-2 uppercase tracking-wider">Price (PKR)</label>
                <input
                  aria-label="Selling price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  placeholder="0.00"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 bg-gray-50"
                  required
                />
              </div>
              <div className="col-span-4">
                <label className="block text-sm font-medium text-gray-500 mb-2 uppercase tracking-wider">Details</label>
                <textarea
                  aria-label="Product details"
                  value={form.detail}
                  onChange={(e) => setForm({ ...form, detail: e.target.value })}
                  placeholder="Describe your product..."
                  rows={3}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 bg-gray-50"
                  required
                />
              </div>
              {saveError && (
                <p className="col-span-4 md:col-span-4 text-sm text-red-600 bg-red-50 px-4 py-2 rounded-lg border border-red-100">
                  {saveError}
                </p>
              )}
              <button
                type="submit"
                disabled={saving || uploadingImage || !form.image}
                className="col-span-4 md:col-span-1 self-start rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-3 font-bold text-white shadow-lg shadow-indigo-200 hover:shadow-xl hover:-translate-y-0.5 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2"
              >
                {saving ? "Saving..." : "✨ Add Product"}
              </button>
            </form>
          </div>

          <div className="flex items-center justify-between mb-8">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center text-sm font-bold text-gray-500 shadow-sm">
                  {i}
                </div>
              ))}
              <span className="text-sm text-gray-500 ml-2">{filtered.length} products</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                    selectedCategory === category
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200"
                      : "bg-white text-gray-600 border border-gray-200 hover:bg-indigo-50 hover:text-indigo-600"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {!loading && loadError && (
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-red-50 border border-red-100 text-red-700 text-sm font-medium mb-8">
              ⚠️ {loadError}
            </div>
          )}

          {!loading && !loadError && products.length === 0 && (
            <div className="text-center py-20">
              <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center text-4xl mx-auto mb-6">📦</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No products yet</h3>
              <p className="text-gray-500 max-w-md mx-auto">Add your first product above to get started.</p>
            </div>
          )}

          {!loading && !loadError && products.length > 0 && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-child">
              {filtered.map((item) => (
                <ProductCard key={item._id} name={item.name} src={item.image} detail={item.detail} category={item.category} price={item.price} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
