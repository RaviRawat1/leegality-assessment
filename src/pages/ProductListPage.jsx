import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchProducts, fetchProductsByCategory, fetchCategories } from "../api/products";
import ProductCard from "../components/ProductCard";
import FilterPanel from "../components/FilterPanel";
import Pagination from "../components/Pagination";

const PAGE_SIZE = 8;

export default function ProductListPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [categories, setCategories] = useState([]);
    const [rawProducts, setRawProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const category = searchParams.get("category") || "";
    const minPrice = searchParams.get("minPrice") || "";
    const maxPrice = searchParams.get("maxPrice") || "";
    const selectedBrands = searchParams.get("brands")
        ? searchParams.get("brands").split(",")
        : [];
    const page = parseInt(searchParams.get("page") || "1", 10);

    // Fetch categories once
    useEffect(() => {
        fetchCategories().then(setCategories).catch(() => { });
    }, []);

    // Fetch products whenever category changes
    // NOTE: fetching a larger batch (limit=100) so brand/price filtering
    // and pagination can be done client-side on a consistent set.
    // Documented as an assumption in README (DummyJSON has no native
    // price/brand filtering endpoints).
    useEffect(() => {
        setIsLoading(true);
        setError(null);
        const request = category
            ? fetchProductsByCategory(category, { limit: 100, skip: 0 })
            : fetchProducts({ limit: 100, skip: 0 });

        request
            .then((data) => setRawProducts(data.products))
            .catch((err) => setError(err.message))
            .finally(() => setIsLoading(false));
    }, [category]);

    const brands = [...new Set(rawProducts.map((p) => p.brand).filter(Boolean))];

    const filtered = rawProducts.filter((p) => {
        if (minPrice && p.price < Number(minPrice)) return false;
        if (maxPrice && p.price > Number(maxPrice)) return false;
        if (selectedBrands.length && !selectedBrands.includes(p.brand)) return false;
        return true;
    });

    const totalPages = Math.ceil(filtered.length / PAGE_SIZE) || 1;
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const updateParams = (updates) => {
        const next = new URLSearchParams(searchParams);
        Object.entries(updates).forEach(([key, value]) => {
            if (key === "selectedBrands") {
                value.length ? next.set("brands", value.join(",")) : next.delete("brands");
            } else if (value === "" || value == null) {
                next.delete(key);
            } else {
                next.set(key, value);
            }
        });
        next.set("page", "1"); // reset pagination on any filter change
        setSearchParams(next);
    };

    const handlePageChange = (newPage) => {
        const next = new URLSearchParams(searchParams);
        next.set("page", newPage);
        setSearchParams(next);
    };

    if (isLoading) return <p>Loading products...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <div style={{ display: "flex", gap: 20, padding: 20 }}>
            <div style={{ width: 200 }}>
                <FilterPanel
                    categories={categories}
                    brands={brands}
                    filters={{ category, minPrice, maxPrice, selectedBrands }}
                    onChange={updateParams}
                />
            </div>
            <div style={{ flex: 1 }}>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                        gap: 16,
                    }}
                >
                    {paginated.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
                <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} />
            </div>
        </div>
    );
}