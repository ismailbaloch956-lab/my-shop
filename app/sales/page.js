"use client";

import { useEffect, useState } from "react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

export default function Sales() {
  const [sales, setSales] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dataError, setDataError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [customer, setCustomer] = useState("");
  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unitPrice, setUnitPrice] = useState("");
  const [saleDate, setSaleDate] = useState("");
  const [status, setStatus] = useState("pending");
  const [notes, setNotes] = useState("");
  const [showProductForm, setShowProductForm] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: "",
    image: "",
    detail: "",
    price: "",
    category: "General",
  });
  const [productError, setProductError] = useState("");
  const [savingProduct, setSavingProduct] = useState(false);

  useEffect(() => {
    let mounted = true;
    const fetchData = async () => {
      try {
        const [salesRes, customersRes, productsRes] = await Promise.all([
          fetch("/api/sales"),
          fetch("/api/customers"),
          fetch("/api/products"),
        ]);

        const [salesData, customersData, productsData] = await Promise.all([
          salesRes.json(),
          customersRes.json(),
          productsRes.json(),
        ]);

        if (!mounted) return;

        if (salesData.success) setSales(salesData.data);
        if (customersData.success) setCustomers(customersData.data);
        if (productsData.success && Array.isArray(productsData.data)) {
          setProducts(productsData.data);
        } else {
          setDataError(productsData.error || "Could not load products.");
        }
      } catch (error) {
        if (mounted) {
          console.error("Failed to fetch data:", error);
          setDataError("Could not load sale data. Please refresh and try again.");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchData();
    return () => {
      mounted = false;
    };
  }, []);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setProductError("");
    if (!newProduct.name.trim() || !newProduct.image.trim() || !newProduct.detail.trim() || !newProduct.price || !newProduct.category.trim()) {
      setProductError("Fill in all product fields before saving.");
      return;
    }
    setSavingProduct(true);

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newProduct,
          price: Number(newProduct.price),
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Could not add product.");
      }

      setProducts((current) => [data.data, ...current]);
      setProduct(data.data._id);
      setNewProduct({ name: "", image: "", detail: "", price: "", category: "General" });
      setShowProductForm(false);
    } catch (error) {
      setProductError(error.message || "Could not add product.");
    } finally {
      setSavingProduct(false);
    }
  };

  const handleAddSale = async (e) => {
    e.preventDefault();
    if (!customer || !product || !quantity || !unitPrice || !saleDate) return;

    try {
      const res = await fetch("/api/sales", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer,
          product,
          quantity: Number(quantity),
          unitPrice: Number(unitPrice),
          saleDate,
          status,
          notes,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSales([data.data, ...sales]);
        setCustomer("");
        setProduct("");
        setQuantity("");
        setUnitPrice("");
        setSaleDate("");
        setStatus("pending");
        setNotes("");
        setShowForm(false);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-b from-cyan-50 to-white">
      <Navbar />

      <section className="px-4 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight mb-4 bg-gradient-to-r from-cyan-600 to-blue-500 bg-clip-text text-transparent">
              Sales
            </h1>
            <p className="text-gray-600 text-lg">
              Manage your sales orders and revenue.
            </p>
          </div>

          <div className="flex justify-end mb-6">
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-cyan-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-cyan-700 transition-colors"
            >
              {showForm ? "Cancel" : "Add Sale"}
            </button>
          </div>

          {showForm && (
            <div className="bg-white rounded-xl shadow-sm border border-cyan-100 p-8 mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Sale</h2>
              <form onSubmit={handleAddSale} className="grid md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Customer</label>
                  <select
                    value={customer}
                    onChange={(e) => setCustomer(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                    required
                  >
                    <option value="">Select customer</option>
                    {customers.map((c) => (
                      <option key={c._id} value={c._id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Product</label>
                  <select
                    value={product}
                    onChange={(e) => setProduct(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                    required
                  >
                    <option value="">Select product</option>
                    {products.map((p) => (
                      <option key={p._id} value={p._id}>{p.name}</option>
                    ))}
                  </select>
                  {!loading && products.length === 0 && (
                    <p className="mt-2 text-sm text-amber-700">
                      {dataError || "No products found. Add a product before creating a sale."}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowProductForm((visible) => !visible)}
                    className="mt-2 text-sm font-medium text-cyan-700 hover:text-cyan-800"
                  >
                    {showProductForm ? "Cancel adding product" : "＋ Add a product"}
                  </button>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="1"
                    min="1"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Unit Price (PKR)</label>
                  <input
                    type="number"
                    value={unitPrice}
                    onChange={(e) => setUnitPrice(e.target.value)}
                    placeholder="0"
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Sale Date</label>
                  <input
                    type="date"
                    value={saleDate}
                    onChange={(e) => setSaleDate(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                  >
                    <option value="pending">Pending</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div className="md:col-span-3">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Optional notes"
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                  />
                </div>
                {showProductForm && (
                  <div className="md:col-span-3 rounded-lg border border-cyan-200 bg-cyan-50 p-5">
                    <h3 className="mb-4 font-semibold text-gray-900">Add product to inventory</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <input aria-label="Product name" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} placeholder="Product name" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2" required />
                      <input aria-label="Category" value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })} placeholder="Category" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2" required />
                      <input aria-label="Image URL" type="url" value={newProduct.image} onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })} placeholder="Image URL (https://...)" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2" required />
                      <input aria-label="Selling price in PKR" type="number" min="0" step="0.01" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} placeholder="Selling price (PKR)" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2" required />
                      <textarea aria-label="Product details" value={newProduct.detail} onChange={(e) => setNewProduct({ ...newProduct, detail: e.target.value })} placeholder="Product details" rows={2} className="md:col-span-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-2" required />
                    </div>
                    {productError && <p role="alert" className="mt-3 text-sm text-red-700">{productError}</p>}
                    <button type="button" onClick={handleAddProduct} disabled={savingProduct} className="mt-4 rounded-lg bg-cyan-600 px-5 py-2 font-medium text-white hover:bg-cyan-700 disabled:opacity-60">
                      {savingProduct ? "Saving product..." : "Save product and select it"}
                    </button>
                  </div>
                )}
                <button
                  type="submit"
                  className="md:col-span-3 bg-cyan-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-cyan-700 transition-colors"
                >
                  Add Sale
                </button>
              </form>
            </div>
          )}

          {loading && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-cyan-500 border-t-transparent" />
              <p className="mt-4 text-gray-600">Loading sales...</p>
            </div>
          )}

          {!loading && sales.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Sale List ({sales.length})
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full bg-white rounded-lg shadow-sm border border-cyan-100 overflow-hidden">
                  <thead className="bg-cyan-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase border-b border-gray-200">Date</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase border-b border-gray-200">Customer</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase border-b border-gray-200">Product</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase border-b border-gray-200">Qty</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase border-b border-gray-200">Unit Price (PKR)</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase border-b border-gray-200">Total (PKR)</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase border-b border-gray-200">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {sales.map((sale) => (
                      <tr key={sale._id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 text-gray-900">
                          {new Date(sale.saleDate).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-gray-600">
                          {sale.customer?.name || "N/A"}
                        </td>
                        <td className="px-6 py-4 text-gray-600">
                          {sale.product?.name || "N/A"}
                        </td>
                        <td className="px-6 py-4 text-gray-600 font-mono">{sale.quantity}</td>
                        <td className="px-6 py-4 text-gray-600 font-mono">
                          PKR {Number(sale.unitPrice).toLocaleString("en-PK")}
                        </td>
                        <td className="px-6 py-4 text-gray-600 font-mono font-bold">
                          PKR {Number(sale.totalAmount).toLocaleString("en-PK")}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              sale.status === "delivered"
                                ? "bg-emerald-100 text-emerald-700"
                                : sale.status === "cancelled"
                                ? "bg-red-100 text-red-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {sale.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {!loading && sales.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600">No sales yet. Add your first sale above.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
