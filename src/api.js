const API_BASE_URL = "http://127.0.0.1:8000/api";

export async function getProducts() {
const response = await fetch(`${API_BASE_URL}/products/`);

if (!response.ok) {
throw new Error("Failed to fetch products");
}

return await response.json();
}
