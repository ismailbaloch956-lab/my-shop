"use client";

import { useEffect, useState } from "react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

export default function Purchases() {
  const [purchases, setPurchases] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dataError, setDataError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [supplier, setSupplier] = useState("");
  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unitPrice, setUnitPrice] = useState("");
  const [purchaseDate, setPurchaseDate] = useState("");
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
  const [uploadingProductImage, setUploadingProductImage] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const fetchData = async () => {
      try {
        const [purchasesRes, suppliersRes, productsRes] = await Promise.all([
          fetch("/api/purchases", { signal: controller.signal }),
          fetch("/api/suppliers", { signal: controller.signal }),
          fetch("/api/products", { signal: controller.signal }),
        ]);

        const [purchasesData, suppliersData, productsData] = await Promise.all([
          purchasesRes.json(),
          suppliersRes.json(),
          productsRes.json(),
        ]);

        if (purchasesData.success) setPurchases(purchasesData.data);
        if (suppliersData.success) setSuppliers(suppliersData.data);
        if (productsData.success && Array.isArray(productsData.data)) {
          setProducts(productsData.data);
        } else {
          setDataError(productsData.error || "Could not load products.");
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Failed to fetch data:", error);
          setDataError("Could not load purchase data. Please refresh and try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchData();
    return () => controller.abort();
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

  const handleProductImageUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setProductError("");
    setUploadingProductImage(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const response = await fetch("/api/upload", { method: "POST", body: formData });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Could not upload product image.");
      }
      setNewProduct((current) => ({ ...current, image: result.url }));
    } catch (error) {
      setProductError(error.message || "Could not upload product image.");
      event.target.value = "";
    } finally {
      setUploadingProductImage(false);
    }
  };

  const handleAddPurchase = async (e) => {
    e.preventDefault();
    if (!supplier || !product || !quantity || !unitPrice || !purchaseDate) return;

    try {
      const res = await fetch("/api/purchases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          supplier,
          product,
          quantity: Number(quantity),
          unitPrice: Number(unitPrice),
          purchaseDate,
          status,
          notes,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setPurchases([data.data, ...purchases]);
        setSupplier("");
        setProduct("");
        setQuantity("");
        setUnitPrice("");
        setPurchaseDate("");
        setStatus("pending");
        setNotes("");
        setShowForm(false);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50 to-white">
      <Navbar />

      <section className="px-4 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight mb-4 bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">
              Purchases
            </h1>
            <p className="text-gray-600 text-lg">
              Manage your purchase orders and inventory receiving.
            </p>
          </div>

          <div className="flex justify-end mb-6">
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-orange-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-700 transition-colors"
            >
              {showForm ? "Cancel" : "Add Purchase"}
            </button>
          </div>

          {showForm && (
            <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-8 mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Purchase</h2>
              <form onSubmit={handleAddPurchase} className="grid md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Supplier</label>
                  <select
                    value={supplier}
                    onChange={(e) => setSupplier(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                    required
                  >
                    <option value="">Select supplier</option>
                    {suppliers.map((s) => (
                      <option key={s._id} value={s._id}>{s.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Product</label>
                  <select
                    value={product}
                    onChange={(e) => setProduct(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                    required
                  >
                    <option value="">Select product</option>
                    {products.map((p) => (
                      <option key={p._id} value={p._id}>{p.name}</option>
                    ))}
                  </select>
                  {!loading && products.length === 0 && (
                    <p className="mt-2 text-sm text-amber-700">
                      {dataError || "No products found. Add a product before creating a purchase."}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowProductForm((visible) => !visible)}
                    className="mt-2 text-sm font-medium text-orange-700 hover:text-orange-800"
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
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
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
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Purchase Date</label>
                  <input
                    type="date"
                    value={purchaseDate}
                    onChange={(e) => setPurchaseDate(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  >
                    <option value="pending">Pending</option>
                    <option value="received">Received</option>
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
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  />
                </div>
                {showProductForm && (
                  <div className="md:col-span-3 rounded-lg border border-orange-200 bg-orange-50 p-5">
                    <h3 className="mb-4 font-semibold text-gray-900">Add product to inventory</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <input aria-label="Product name" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} placeholder="Product name" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2" required />
                      <input aria-label="Category" value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })} placeholder="Category" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2" required />
                      <label className="text-sm text-gray-700">
                        Product image
                        <input aria-label="Upload product image" type="file" accept="image/*" onChange={handleProductImageUpload} className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm" required={!newProduct.image} />
                        <span className="mt-1 block text-xs text-gray-500">{uploadingProductImage ? "Uploading image..." : newProduct.image ? "Image uploaded" : "Upload an image (max 5 MB)"}</span>
                      </label>
                      <input aria-label="Selling price in PKR" type="number" min="0" step="0.01" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} placeholder="Selling price (PKR)" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2" required />
                      <textarea aria-label="Product details" value={newProduct.detail} onChange={(e) => setNewProduct({ ...newProduct, detail: e.target.value })} placeholder="Product details" rows={2} className="md:col-span-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-2" required />
                    </div>
                    {productError && <p role="alert" className="mt-3 text-sm text-red-700">{productError}</p>}
                    <button type="button" onClick={handleAddProduct} disabled={savingProduct || uploadingProductImage || !newProduct.image} className="mt-4 rounded-lg bg-orange-600 px-5 py-2 font-medium text-white hover:bg-orange-700 disabled:opacity-60">
                      {savingProduct ? "Saving product..." : uploadingProductImage ? "Uploading image..." : "Save product and select it"}
                    </button>
                  </div>
                )}
                <button
                  type="submit"
                  className="md:col-span-3 bg-orange-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-700 transition-colors"
                >
                  Add Purchase
                </button>
              </form>
            </div>
          )}

          {loading && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-orange-500 border-t-transparent" />
              <p className="mt-4 text-gray-600">Loading purchases...</p>
            </div>
          )}

          {!loading && purchases.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Purchase List ({purchases.length})
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full bg-white rounded-lg shadow-sm border border-orange-100 overflow-hidden">
                  <thead className="bg-orange-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase border-b border-gray-200">Date</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase border-b border-gray-200">Supplier</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase border-b border-gray-200">Product</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase border-b border-gray-200">Qty</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase border-b border-gray-200">Unit Price (PKR)</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase border-b border-gray-200">Total (PKR)</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase border-b border-gray-200">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {purchases.map((purchase) => (
                      <tr key={purchase._id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 text-gray-900">
                          {new Date(purchase.purchaseDate).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-gray-600">
                          {purchase.supplier?.name || "N/A"}
                        </td>
                        <td className="px-6 py-4 text-gray-600">
                          {purchase.product?.name || "N/A"}
                        </td>
                        <td className="px-6 py-4 text-gray-600 font-mono">{purchase.quantity}</td>
                        <td className="px-6 py-4 text-gray-600 font-mono">
                          PKR {Number(purchase.unitPrice).toLocaleString("en-PK")}
                        </td>
                        <td className="px-6 py-4 text-gray-600 font-mono font-bold">
                          PKR {Number(purchase.totalAmount).toLocaleString("en-PK")}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              purchase.status === "received"
                                ? "bg-emerald-100 text-emerald-700"
                                : purchase.status === "cancelled"
                                ? "bg-red-100 text-red-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {purchase.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {!loading && purchases.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600">No purchases yet. Add your first purchase above.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
