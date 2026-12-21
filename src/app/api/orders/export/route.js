import { getOrders } from "@/lib/data";

export async function GET() {
  const orders = getOrders();
  const header = "Order ID,Store,Total,Status,Items,Created\n";
  const rows = orders
    .map((o) => {
      const itemSummary = (o.items || [])
        .map((i) => `${i.name} x${i.qty || 1}`)
        .join("; ");
      return [
        o.id,
        `"${(o.storeName || "").replace(/"/g, '""')}"`,
        Number(o.total || 0).toFixed(2),
        o.status || "",
        `"${itemSummary.replace(/"/g, '""')}"`,
        o.createdAt || "",
      ].join(",");
    })
    .join("\n");

  return new Response(header + rows, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": "attachment; filename=orders.csv",
    },
  });
}
