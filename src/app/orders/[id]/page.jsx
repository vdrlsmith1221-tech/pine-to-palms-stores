"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function OrderDetailPage() {
  const params = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    if (!params.id) return;
    fetch(`/api/orders/${params.id}`)
      .then((r) => r.json())
      .then(setOrder)
      .catch(() => {});
  }, [params.id]);

  if (!order) {
    return <div className="p-10 text-center text-gray-500">Loading order...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-3xl mx-auto px-6 py-4">
          <Link href="/admin" className="text-sm text-gray-600 hover:underline">← Back to Admin</Link>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-6 py-8">
        <div className="bg-white border rounded-lg p-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-xl font-semibold">{order.id}</h1>
              <p className="text-sm text-gray-500 mt-1">{order.storeName || "Store"}</p>
            </div>
            <div className="text-right">
              <div className="font-medium">${Number(order.total || 0).toFixed(2)}</div>
              <div className="text-sm text-gray-500">{order.status}</div>
            </div>
          </div>

          {order.items && order.items.length > 0 && (
            <div className="mt-6 border-t pt-4">
              <h2 className="text-sm font-medium mb-3">Items</h2>
              <ul className="space-y-2 text-sm">
                {order.items.map((item, i) => (
                  <li key={i} className="flex justify-between">
                    <span>{item.name} × {item.qty || 1}</span>
                    <span>${(Number(item.price) * (item.qty || 1)).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-6 text-xs text-gray-400">
            Created: {order.createdAt ? new Date(order.createdAt).toLocaleString() : "—"}
            {order.updatedAt && <> • Updated: {new Date(order.updatedAt).toLocaleString()}</>}
          </div>
        </div>
      </main>
    </div>
  );
}
