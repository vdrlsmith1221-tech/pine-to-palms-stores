import { getDecoratorSummary, getStores } from "@/lib/data";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const storeId = searchParams.get("storeId");
  const days = Number(searchParams.get("days")) || 30;

  const summary = getDecoratorSummary(storeId, days);
  return Response.json(summary);
}
