"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";

function GatherContent() {
  const params = useSearchParams();
  const storeId = params.get("storeId") || "";
  const [days, setDays] = useState(params.get("days") || "30");
  const [summary, setSummary] = useState(null);
  const [storeName, setStoreName] = useState("");

  const load = () => {
    const url = `/api/gather?days=${days}${storeId ? `&storeId=${storeId}` : ""}`;
    fetch(url)
      .then((r) => r.json())
      .then(setSummary)
      .catch(() => {});
  };

  useEffect(() => {
    load();
    if (storeId) {
      fetch("/api/stores")
        .then((r) => r.json())
        .then((stores) => {
          const s = stores.find((x) => String(x.id) === String(storeId));
          if (s) setStoreName(s.name);
        })
        .catch(() => {});
    }
  }, [storeId, days]);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-3xl mx-auto px-6 py-4">
          <Link href="/admin" className="text-sm text-gray-600 hover:underline">← Back to Admin</Link>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-semibold">Decorator Summary</h1>
        <p className="text-sm text-gray-500 mt-1">
          {storeName || "All stores"} — totals for the decorator
        </p>

        <div className="mt-6 flex items-end gap-3">
          <div>
            <label className="block text-sm font-medium">Gather period (days)</label>
            <input
              type="number"
              min="1"
              value={days}
              onChange={(e) => setDays(e.target.value)}
              className="mt-1 w-32 border border-gray-300 rounded px-3 py-2"
            />
          </div>
          <button
            onClick={load}
            className="bg-gray-900 text-white px-4 py-2 rounded text-sm"
          >
            Update
          </button>
        </div>

        {summary && (
          <div className="mt-8 bg-white border rounded-lg">
            <div className="p-4 border-b text-sm text-gray-500">
              {summary.orderCount} orders in the last {summary.days} days
            </div>
            {summary.items.length === 0 ? (
              <div className="p-4 text-sm text-gray-500">No items in this period.</div>
            ) : (
              <div className="divide-y">
                {summary.items.map((item) => (
                  <div key={item.name} className="p-4 flex justify-between">
                    <div className="font-medium">{item.name}</div>
                    <div className="text-right">
                      <div className="font-semibold">{item.qty} total</div>
                      <div className="text-xs text-gray-500">{item.orders} orders</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default function GatherPage() {
  return (
    <Suspense fallback={<div className="p-10">Loading...</div>}>
      <GatherContent />
    </Suspense>
  );
}
