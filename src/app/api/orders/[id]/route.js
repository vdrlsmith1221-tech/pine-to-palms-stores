import { getOrder } from "@/lib/data";

export async function GET(request, { params }) {
  const order = getOrder(params.id);
  if (!order) return Response.json({ error: "not found" }, { status: 404 });
  return Response.json(order);
}
