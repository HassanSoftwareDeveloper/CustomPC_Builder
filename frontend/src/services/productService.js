<<<<<<< HEAD
import { API_URL, request } from "./api";
import { STORAGE_KEYS } from "../constants/storageKeys";
=======
import { request } from "./api";
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15


const LABEL_BY_KEY = {
  cpu: "Processor",
  motherboard: "Motherboard",
  gpu: "Graphics card",
  ram: "Memory",
  storage: "Storage",
  psu: "Power supply",
  case: "Case",
  cooler: "Cooler",
};

const KEY_BY_LABEL = Object.fromEntries(
  Object.entries(LABEL_BY_KEY).map(([key, label]) => [label, key])
);

<<<<<<< HEAD
const CATEGORY_ALIASES = {
  cpu: "Processor",
  processor: "Processor",
  motherboard: "Motherboard",
  gpu: "Graphics card",
  "graphics card": "Graphics card",
  ram: "Memory",
  memory: "Memory",
  storage: "Storage",
  psu: "Power supply",
  "power supply": "Power supply",
  case: "Case",
  cooler: "Cooler",
};

export function normalizeProductCategory(value) {
  const normalized = String(value || "").trim().toLowerCase().replace(/[_-]+/g, " ").replace(/\s+/g, " ");
  return CATEGORY_ALIASES[normalized] || String(value || "").trim();
}

export function getProductCategoryKey(value) {
  const label = normalizeProductCategory(value);
  return KEY_BY_LABEL[label] || String(value || "").trim().toLowerCase();
}


function fromApi(p) {
  const category = normalizeProductCategory(p.category);
  return {
    id: p._id,
    name: p.name,
    category,
    categoryKey: getProductCategoryKey(category),
=======

function fromApi(p) {
  return {
    id: p._id,
    name: p.name,
    category: LABEL_BY_KEY[p.category] || p.category,
    categoryKey: p.category,
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
    spec: p.spec || "",
    price: p.price,
    socket: p.specs?.socket,
    image: p.image,
    stock: p.stock,
    specs: p.specs,
  };
}


function toApi(data) {
  return {
    name: data.name,
    price: Number(data.price),
    spec: data.spec,
    image: data.image,
<<<<<<< HEAD
    category: getProductCategoryKey(data.category),
=======
    category: KEY_BY_LABEL[data.category] || data.category,
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
    ...(data.stock !== undefined && data.stock !== "" ? { stock: Number(data.stock) } : {}),
    specs: { ...(data.specs || {}), ...(data.socket ? { socket: data.socket } : {}) },
  };
}

export async function getProducts() {
  const list = await request("/products");
  return list.map(fromApi);
}

export async function getProductById(id) {
  try {
    return fromApi(await request(`/products/${id}`));
  } catch {
    return undefined; 
  }
}

export async function addProduct(data) {
  const created = await request("/products", {
    method: "POST",
    body: JSON.stringify(toApi(data)),
  });
  return fromApi(created);
}

export async function updateProduct(updated) {
  await request(`/products/${updated.id}`, {
    method: "PUT",
    body: JSON.stringify(toApi(updated)),
  });
}

export async function deleteProduct(id) {
  await request(`/products/${id}`, { method: "DELETE" });
<<<<<<< HEAD
}

export async function uploadProductImage(file) {
  const formData = new FormData();
  formData.append("image", file);
  const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
  const response = await fetch(`${API_URL}/products/upload-image`, {
    method: "POST",
    credentials: "include",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  });
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.message || "Image upload failed.");
  return data.url;
}
=======
}
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
