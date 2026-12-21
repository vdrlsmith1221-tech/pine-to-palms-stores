import { getStores, addStore } from "@/lib/data";

export async function GET() {
  const stores = getStores();
  return Response.json(stores);
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const store = addStore(body);
  return Response.json(store);
}
