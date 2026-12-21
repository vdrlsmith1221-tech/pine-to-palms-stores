"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";

function ManageProductsContent() {
  const params = useSearchParams();
  const storeId = params.get("storeId") || "";
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Apparel");

  const load = () => {
    if (!storeId) return;
    fetch(`/api/products?storeId=${storeId}`)
      .then((r) => r.json())
      .then(setProducts)
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, [storeId]);

  const add = async (e) => {
    e.preventDefault();
    await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ storeId, name, price, category }),
    });
    setName("");
    setPrice("");
    load();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-3xl mx-auto px-6 py-4">
          <Link href="/admin" className="text-sm text-gray-600 hover:underline">← Back to Admin</Link>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-semibold mb-6">Manage Products</h1>
        {!storeId && <p className="text-gray-500">No store selected.</p>}

        {storeId && (
          <>
            <form onSubmit={add} className="bg-white border rounded-lg p-6 space-y-3 mb-8">
              <div>
                <label className="block text-sm font-medium">Product Name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium">Price</label>
                  <input
                    type="number"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
                  >
                    <option>Apparel</option>
                    <option>Workwear</option>
                    <option>Drinkware</option>
                    <option>Headwear</option>
                    <option>Gift</option>
                  </select>
                </div>
              </div>
              <button className="bg-gray-900 text-white px-5 py-2 rounded text-sm">Add Product</button>
            </form>

            <div className="bg-white border rounded-lg divide-y">
              {products.length === 0 && <div className="p-4 text-sm text-gray-500">No products yet.</div>}
              {products.map((p) => (
                <div key={p.id} className="p-4 flex justify-between">
                  <div>
                    <div className="font-medium">{p.name}</div>
                    <div className="text-sm text-gray-500">{p.category}</div>
                  </div>
                  <div className="font-medium">${Number(p.price).toFixed(2)}</div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default function ManageProductsPage() {
  return (
    <Suspense fallback={<div className="p-10">Loading...</div>}>
      <ManageProductsContent />
    </Suspense>
  );
}
