"use client";

import { useEffect, useState } from "react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Product from "@/app/components/Product";

const fallbackProducts = [
  { _id: "1", name: "Premium Headphones", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80", detail: "Wireless noise-cancelling headphones with 30-hour battery life.", price: 299, category: "Electronics" },
  { _id: "2", name: "Smart Watch", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80", detail: "Fitness tracking smartwatch with heart rate and GPS.", price: 199, category: "Electronics" },
  { _id: "3", name: "Leather Backpack", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80", detail: "Durable leather backpack with laptop compartment.", price: 149, category: "Accessories" },
  { _id: "4", name: "Running Shoes", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80", detail: "Lightweight running shoes with cushioned sole.", price: 129, category: "Footwear" },
  { _id: "5", name: "Coffee Mug", image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&q=80", detail: "Ceramic coffee mug with ergonomic handle.", price: 25, category: "Home" },
  { _id: "6", name: "Desk Lamp", image: "https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=400&q=80", detail: "LED desk lamp with adjustable brightness.", price: 59, category: "Home" },
];

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/products", { signal: controller.signal })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data && data.data.length > 0) {
          setProducts(data.data);
        } else {
          setProducts(fallbackProducts);
        }
        setLoading(false);
      })
      .catch(() => {
        setProducts(fallbackProducts);
        setLoading(false);
      });
    return () => controller.abort();
  }, []);

  const categories = ["All", ...new Set(products.map((p) => p.category))];
  const filtered =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-b from-pink-50 to-white">
      <Navbar />

      <section className="px-4 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight mb-4 bg-gradient-to-r from-pink-600 to-rose-500 bg-clip-text text-transparent">
              Products
            </h1>
            <p className="text-gray-600 text-lg">
              Browse our collection of featured products.
            </p>
          </div>

          {!loading && (
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === cat
                      ? "bg-pink-600 text-white"
                      : "bg-white text-gray-700 border hover:bg-pink-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {loading && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-pink-500 border-t-transparent" />
              <p className="mt-4 text-gray-600">Loading products...</p>
            </div>
          )}

          {!loading && filtered.length > 0 && (
            <div className="grid md:grid-cols-3 gap-6">
              {filtered.map((product) => (
                <Product
                  key={product._id}
                  name={product.name}
                  src={product.image}
                  detail={product.detail}
                  category={product.category}
                  price={product.price}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
