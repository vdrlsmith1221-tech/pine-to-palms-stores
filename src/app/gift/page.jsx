"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const giftItems = [
  { id: 1, name: "Beanie", price: 24 },
  { id: 2, name: "Branded Tumbler", price: 18 },
  { id: 3, name: "Polo Shirt", price: 32 },
  { id: 4, name: "Hoodie", price: 48 },
  { id: 5, name: "Baseball Cap", price: 22 },
  { id: 6, name: "Work Gloves", price: 16 },
];

export default function GiftCampaignPage() {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [saving, setSaving] = useState(false);

  const confirm = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          storeName: "Example Gift Campaign",
          total: selected.price,
          items: [{ ...selected, qty: 1 }],
          itemCount: 1,
          type: "gift",
        }),
      });
      const order = await res.json();
      setOrderId(order.id);
      setSubmitted(true);
    } catch (e) {
      alert("Could not save selection");
    }
    setSaving(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center gap-4">
          <Image src="/logo.png" alt="Pine to Palms" width={120} height={32} />
          <span className="text-sm text-gray-500">Example Gift Campaign</span>
          <Link href="/" className="ml-auto text-sm text-gray-600 hover:underline">Home</Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-semibold">Pick Your Christmas Gift</h1>
        <p className="mt-2 text-gray-600">
          Example company is giving you one item. Choose from the options below.
        </p>

        {submitted ? (
          <div className="mt-8 bg-white border rounded-lg p-6">
            <h2 className="font-medium text-lg">Selection received</h2>
            <p className="mt-2 text-gray-600">
              You selected: <strong>{selected?.name}</strong>.
              {orderId && <> Order <strong>{orderId}</strong> has been created.</>}
            </p>
          </div>
        ) : (
          <>
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {giftItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelected(item)}
                  className={`bg-white border rounded-lg p-4 text-left hover:border-gray-400 ${
                    selected?.id === item.id ? "ring-2 ring-gray-900" : ""
                  }`}
                >
                  <div className="h-24 bg-gray-100 rounded mb-2 flex items-center justify-center text-xs text-gray-400">
                    Item
                  </div>
                  <div className="font-medium text-sm">{item.name}</div>
                  <div className="text-xs text-gray-500">${item.price}</div>
                </button>
              ))}
            </div>

            <button
              disabled={!selected || saving}
              onClick={confirm}
              className="mt-6 bg-gray-900 text-white px-6 py-2 rounded disabled:opacity-40"
            >
              {saving ? "Saving..." : "Confirm Selection"}
            </button>
          </>
        )}
      </main>
    </div>
  );
}
