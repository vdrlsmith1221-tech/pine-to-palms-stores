"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminPage() {
  const [stores, setStores] = useState([]);
  const [orders, setOrders] = useState([]);

  const loadOrders = () => {
    fetch("/api/orders")
      .then((r) => r.json())
      .then(setOrders)
      .catch(() => {});
  };

  useEffect(() => {
    fetch("/api/stores")
      .then((r) => r.json())
      .then(setStores)
      .catch(() => {});
    loadOrders();
  }, []);

  const updateStatus = async (id, status) => {
    await fetch("/api/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    loadOrders();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold">Pine to Palms — Admin</h1>
          <Link href="/" className="text-sm text-gray-600 hover:underline">Home</Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-10">
        {/* Summary */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white border rounded-lg p-4">
            <div className="text-2xl font-semibold">{stores.length}</div>
            <div className="text-sm text-gray-500">Stores</div>
          </div>
          <div className="bg-white border rounded-lg p-4">
            <div className="text-2xl font-semibold">{orders.length}</div>
            <div className="text-sm text-gray-500">Total Orders</div>
          </div>
          <div className="bg-white border rounded-lg p-4">
            <div className="text-2xl font-semibold">
              {orders.filter((o) => o.status === "Processing" || o.status === "Ready to Fulfill").length}
            </div>
            <div className="text-sm text-gray-500">Needs Attention</div>
          </div>
          <div className="bg-white border rounded-lg p-4">
            <div className="text-2xl font-semibold">
              ${orders.reduce((sum, o) => sum + Number(o.total || 0), 0).toFixed(0)}
            </div>
            <div className="text-sm text-gray-500">Order Value</div>
          </div>
        </section>

        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-medium">Stores</h2>
            <Link
              href="/create-store"
              className="bg-gray-900 text-white px-4 py-2 rounded text-sm hover:bg-gray-800"
            >
              Create Store
            </Link>
          </div>
          <div className="bg-white border rounded-lg divide-y">
            {stores.length === 0 && (
              <div className="p-4 text-sm text-gray-500">No stores yet.</div>
            )}
            {stores.map((store) => (
              <div key={store.id} className="p-4 flex justify-between items-center">
                <div>
                  <div className="font-medium">{store.name}</div>
                  <div className="text-sm text-gray-500">
                    {store.type}
                    {store.organization ? ` • ${store.organization}` : ""} • {store.products || 0} products • {store.status}
                  </div>
                </div>
                <div className="flex gap-3">
                  <Link href={`/manage-products?storeId=${store.id}`} className="text-sm text-gray-700 hover:underline">
                    Products
                  </Link>
                  <Link href={`/gather?storeId=${store.id}`} className="text-sm text-gray-700 hover:underline">
                    Gather
                  </Link>
                  <button
                    onClick={() => {
                      const url = `${window.location.origin}/stores?storeId=${store.id}`;
                      navigator.clipboard.writeText(url);
                      alert("Store link copied");
                    }}
                    className="text-sm text-gray-700 hover:underline"
                  >
                    Copy Link
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-medium">Recent Orders</h2>
            <a
              href="/api/orders/export"
              className="text-sm text-gray-700 underline"
              download
            >
              Export CSV
            </a>
          </div>
          <div className="bg-white border rounded-lg divide-y">
            {orders.length === 0 && (
              <div className="p-4 text-sm text-gray-500">No orders yet.</div>
            )}
            {orders.map((order) => (
              <div key={order.id} className="p-4 flex justify-between items-center text-sm">
                <div>
                  <Link href={`/orders/${order.id}`} className="font-medium hover:underline">{order.id}</Link>
                  {order.storeName && <span className="text-gray-500"> — {order.storeName}</span>}
                </div>
                <div className="text-right flex items-center gap-3">
                  <div>${Number(order.total || 0).toFixed(2)}</div>
                  <select
                    value={order.status}
                    onChange={(e) => updateStatus(order.id, e.target.value)}
                    className="text-sm border border-gray-300 rounded px-2 py-1"
                  >
                    <option>Processing</option>
                    <option>Ready to Fulfill</option>
                    <option>Shipped</option>
                    <option>Delivered</option>
                    <option>Cancelled</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
