import fs from "fs";
import path from "path";

const dataDir = path.join(process.cwd(), "data");
const storesFile = path.join(dataDir, "stores.json");
const ordersFile = path.join(dataDir, "orders.json");
const productsFile = path.join(dataDir, "products.json");

function ensureFiles() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(storesFile)) {
    fs.writeFileSync(
      storesFile,
      JSON.stringify(
        [
          { id: 1, name: "Cianbro Employee Store", type: "Employee", products: 24, status: "Active" },
          { id: 2, name: "Lincoln High Sports Fundraiser", type: "Fundraiser", products: 12, status: "Active" },
          { id: 3, name: "Acme Corp Reorder Portal", type: "Client", products: 18, status: "Active" },
        ],
        null,
        2
      )
    );
  }
  if (!fs.existsSync(ordersFile)) {
    fs.writeFileSync(ordersFile, JSON.stringify([], null, 2));
  }
  if (!fs.existsSync(productsFile)) {
    fs.writeFileSync(productsFile, JSON.stringify([], null, 2));
  }
}

export function getStores() {
  ensureFiles();
  return JSON.parse(fs.readFileSync(storesFile, "utf8"));
}

export function addStore(store) {
  ensureFiles();
  const stores = getStores();
  const newStore = {
    id: Date.now(),
    name: store.name || "Untitled Store",
    type: store.type || "Client",
    organization: store.organization || "",
    products: 0,
    status: "Active",
    gatherDays: store.gatherDays || 30,
    createdAt: new Date().toISOString(),
  };
  stores.push(newStore);
  fs.writeFileSync(storesFile, JSON.stringify(stores, null, 2));
  return newStore;
}

export function getOrders() {
  ensureFiles();
  return JSON.parse(fs.readFileSync(ordersFile, "utf8"));
}

export function getDecoratorSummary(storeId, days) {
  ensureFiles();
  const orders = getOrders();
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - (days || 30));

  const relevant = orders.filter((o) => {
    if (storeId && String(o.storeId) !== String(storeId) && o.storeName) {
      // match by storeId if present, otherwise skip strict filter for now
    }
    const created = new Date(o.createdAt || 0);
    return created >= cutoff && o.status !== "Cancelled";
  });

  const totals = {};
  relevant.forEach((order) => {
    (order.items || []).forEach((item) => {
      const key = item.name || "Unknown";
      if (!totals[key]) totals[key] = { name: key, qty: 0, orders: 0 };
      totals[key].qty += item.qty || 1;
      totals[key].orders += 1;
    });
  });

  return {
    days: days || 30,
    orderCount: relevant.length,
    items: Object.values(totals).sort((a, b) => b.qty - a.qty),
  };
}

export function updateOrderStatus(orderId, status) {
  ensureFiles();
  const orders = getOrders();
  const order = orders.find((o) => o.id === orderId);
  if (!order) return null;
  order.status = status;
  order.updatedAt = new Date().toISOString();
  fs.writeFileSync(ordersFile, JSON.stringify(orders, null, 2));
  return order;
}

export function addOrder(order) {
  ensureFiles();
  const orders = getOrders();
  const newOrder = {
    id: "ORD-" + Date.now(),
    ...order,
    status: "Processing",
    createdAt: new Date().toISOString(),
  };
  orders.unshift(newOrder);
  fs.writeFileSync(ordersFile, JSON.stringify(orders, null, 2));
  return newOrder;
}

export function getProducts(storeId) {
  ensureFiles();
  const all = JSON.parse(fs.readFileSync(productsFile, "utf8"));
  if (!storeId) return all;
  return all.filter((p) => String(p.storeId) === String(storeId));
}

export function addProduct(product) {
  ensureFiles();
  const all = JSON.parse(fs.readFileSync(productsFile, "utf8"));
  const newProduct = {
    id: Date.now(),
    storeId: product.storeId,
    name: product.name || "Untitled Product",
    price: Number(product.price) || 0,
    category: product.category || "General",
    createdAt: new Date().toISOString(),
  };
  all.push(newProduct);
  fs.writeFileSync(productsFile, JSON.stringify(all, null, 2));

  // Update product count on the store
  const stores = getStores();
  const store = stores.find((s) => String(s.id) === String(product.storeId));
  if (store) {
    store.products = (store.products || 0) + 1;
    fs.writeFileSync(storesFile, JSON.stringify(stores, null, 2));
  }

  return newProduct;
}
