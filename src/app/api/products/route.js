import { getProducts, addProduct } from "@/lib/data";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const storeId = searchParams.get("storeId");
  const products = getProducts(storeId);
  return Response.json(products);
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const product = addProduct(body);
  return Response.json(product);
}
