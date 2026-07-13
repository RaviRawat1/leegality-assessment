const BASE_URL = "https://dummyjson.com";

export async function fetchProducts({ limit = 20, skip = 0 } = {}) {
    const res = await fetch(`${BASE_URL}/products?limit=${limit}&skip=${skip}`);
    if (!res.ok) throw new Error("Failed to fetch products");
    return res.json(); // { products, total, skip, limit }
}

export async function fetchProductsByCategory(category, { limit = 20, skip = 0 } = {}) {
    const res = await fetch(`${BASE_URL}/products/category/${category}?limit=${limit}&skip=${skip}`);
    if (!res.ok) throw new Error("Failed to fetch category products");
    return res.json();
}

export async function fetchCategories() {
    const res = await fetch(`${BASE_URL}/products/categories`);
    if (!res.ok) throw new Error("Failed to fetch categories");
    return res.json(); // array of { slug, name, url }
}

export async function fetchProductById(id) {
    const res = await fetch(`${BASE_URL}/products/${id}`);
    if (!res.ok) throw new Error("Failed to fetch product");
    return res.json();
}