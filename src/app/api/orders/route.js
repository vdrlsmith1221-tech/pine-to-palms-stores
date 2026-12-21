import { getOrders, addOrder, updateOrderStatus } from "@/lib/data";

export async function GET() {
  const orders = getOrders();
  return Response.json(orders);
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const order = addOrder(body);
  return Response.json(order);
}

export async function PATCH(request) {
  const body = await request.json().catch(() => ({}));
  const { id, status } = body;
  if (!id || !status) {
    return Response.json({ error: "id and status required" }, { status: 400 });
  }
  const order = updateOrderStatus(id, status);
  if (!order) return Response.json({ error: "not found" }, { status: 404 });
  return Response.json(order);
}
