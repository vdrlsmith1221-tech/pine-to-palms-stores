"use client";

import { useState } from "react";
import Link from "next/link";

export default function CreateStorePage() {
  const [created, setCreated] = useState(null);
  const [name, setName] = useState("");
  const [type, setType] = useState("Client Reorder Store");
  const [gatherDays, setGatherDays] = useState("30");
  const [organization, setOrganization] = useState("");
  const [saving, setSaving] = useState(false);

  const handleCreate = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/stores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, type, organization, gatherDays: Number(gatherDays) }),
      });
      const store = await res.json();
      setCreated(store);
    } catch (err) {
      alert("Could not save store");
    }
    setSaving(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-3xl mx-auto px-6 py-4">
          <Link href="/admin" className="text-sm text-gray-600 hover:underline">← Back to Admin</Link>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-semibold mb-6">Create a Store</h1>

        {created ? (
          <div className="bg-white border rounded-lg p-6">
            <h2 className="font-medium text-lg">Store created</h2>
            <p className="mt-2 text-gray-600">“{created.name}” is ready.</p>
            <div className="mt-4 flex flex-col gap-2 text-sm">
              <Link href={`/stores?storeId=${created.id}`} className="text-gray-900 underline">Open this store</Link>
              <Link href={`/manage-products?storeId=${created.id}`} className="text-gray-900 underline">Add products</Link>
              <Link href="/admin" className="text-gray-900 underline">Back to Admin</Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleCreate} className="bg-white border rounded-lg p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium">Store Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
                placeholder="e.g. Spring Sports Fundraiser"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Store Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
              >
                <option>Client Reorder Store</option>
                <option>Employee Store</option>
                <option>Fundraiser / Pop-up</option>
                <option>Gift Campaign (“Pick One”)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium">Gather orders every (days)</label>
              <input
                type="number"
                min="1"
                value={gatherDays}
                onChange={(e) => setGatherDays(e.target.value)}
                className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
                placeholder="30"
              />
              <p className="text-xs text-gray-500 mt-1">Example: 7 for weekly, 30 for monthly, 90 for quarterly</p>
            </div>
            <div>
              <label className="block text-sm font-medium">Client / Organization</label>
              <input
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
                placeholder="e.g. Example Company or School"
              />
            </div>
            <button
              type="submit"
              disabled={saving}
              className="bg-gray-900 text-white px-6 py-2 rounded hover:bg-gray-800 disabled:opacity-50"
            >
              {saving ? "Saving..." : "Create Store"}
            </button>
          </form>
        )}
      </main>
    </div>
  );
}
