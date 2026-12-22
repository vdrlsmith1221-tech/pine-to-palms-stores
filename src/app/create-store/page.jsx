"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

const sampleProducts = [
  { id: 101, name: "Sample Polo", price: 32.0, category: "Apparel" },
  { id: 102, name: "Sample Tumbler", price: 18.5, category: "Drinkware" },
  { id: 103, name: "Sample Cap", price: 22.0, category: "Headwear" },
];

function StoresContent() {
  const [cart, setCart] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("Pay Later");
  const [products, setProducts] = useState(sampleProducts);
  const [storeName, setStoreName] = useState("Sample Store");
  const [placing, setPlacing] = useState(false);
  const router = useRouter();
  const params = useSearchParams();
  const storeId = params.get("storeId");

  useEffect(() => {
    if (storeId) {
      fetch(`/api/products?storeId=${storeId}`)
        .then((r) => r.json())
        .then((data) => {
          if (data && data.length > 0) setProducts(data);
        })
        .catch(() => {});
      fetch("/api/stores")
        .then((r) => r.json())
        .then((stores) => {
          const s = stores.find((x) => String(x.id) === String(storeId));
          if (s) setStoreName(s.name);
        })
        .catch(() => {});
    }
  }, [storeId]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const placeOrder = async () => {
    setPlacing(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          storeName: storeName,
          total: total,
          items: cart,
          itemCount: cart.reduce((n, i) => n + i.qty, 0),
          paymentMethod,
        }),
      });
      const order = await res.json();
      router.push(`/confirmation?total=${total.toFixed(2)}&items=${cart.reduce((n, i) => n + i.qty, 0)}&id=${order.id}`);
    } catch (e) {
      alert("Could not place order");
      setPlacing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-4">
          <Image src="/logo.png" alt="Pine to Palms" width={140} height={38} />
          <span className="text-sm text-gray-500">{storeName}</span>
          <div className="ml-auto flex items-center gap-4">
            <span className="text-sm font-medium">
              Cart: {cart.reduce((n, i) => n + i.qty, 0)} items (${total.toFixed(2)})
            </span>
            <Link href="/" className="text-sm text-gray-600 hover:underline">Home</Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-semibold mb-2">Available Products</h1>
        <p className="text-sm text-gray-500 mb-6">Employee store / fundraiser / client reorder example</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white border rounded-lg p-4 flex flex-col">
              <div className="h-36 bg-gray-100 rounded mb-3 flex items-center justify-center text-gray-400 text-sm">
                {product.category}
              </div>
              <div className="font-medium">{product.name}</div>
              <div className="text-sm text-gray-500">{product.category}</div>
              <div className="mt-2 font-semibold">${product.price.toFixed(2)}</div>
              <button
                onClick={() => addToCart(product)}
                className="mt-auto pt-3 w-full border border-gray-300 py-1.5 rounded text-sm hover:bg-gray-50"
              >
                Add to Order
              </button>
            </div>
          ))}
        </div>

        {cart.length > 0 && (
          <div className="mt-10 bg-white border rounded-lg p-6">
            <h2 className="font-semibold mb-4">Current Order</h2>
            <ul className="space-y-2 text-sm">
              {cart.map((item) => (
                <li key={item.id} className="flex justify-between">
                  <span>{item.name} × {item.qty}</span>
                  <span>${(item.price * item.qty).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-4 border-t flex justify-between font-semibold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium mb-1">Payment</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              >
                <option>Pay Later (Invoice)</option>
                <option>Credit Card (Stripe — coming soon)</option>
              </select>
            </div>
            <button
              onClick={placeOrder}
              disabled={placing}
              className="mt-4 bg-gray-900 text-white px-6 py-2 rounded text-sm hover:bg-gray-800 disabled:opacity-50"
            >
              {placing ? "Placing..." : "Place Order"}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default function StoresPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading store...</div>}>
      <StoresContent />
    </Suspense>
  );
}
