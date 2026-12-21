"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";

function ConfirmationContent() {
  const params = useSearchParams();
  const total = params.get("total") || "0.00";
  const items = params.get("items") || "0";

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center gap-4">
          <Image src="/logo.png" alt="Pine to Palms" width={120} height={32} />
          <Link href="/" className="ml-auto text-sm text-gray-600 hover:underline">Home</Link>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-6 py-16 text-center">
        <div className="bg-white border rounded-lg p-10">
          <h1 className="text-2xl font-semibold">Order Received</h1>
          <p className="mt-3 text-gray-600">
            Thank you. Your order for {items} item{items !== "1" ? "s" : ""} totaling ${total} has been placed.
          </p>
          <p className="mt-2 text-sm text-gray-500">
            In the full system this would create a real order, sync to QuickBooks, and notify fulfillment.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/stores" className="bg-gray-900 text-white px-5 py-2 rounded text-sm">
              Back to Store
            </Link>
            <Link href="/admin" className="border border-gray-300 px-5 py-2 rounded text-sm">
              View in Admin
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading...</div>}>
      <ConfirmationContent />
    </Suspense>
  );
}
