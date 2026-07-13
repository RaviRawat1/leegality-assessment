export default function FilterPanel({ categories, brands, filters, onChange }) {
    const { category, minPrice, maxPrice, selectedBrands } = filters;

    const toggleBrand = (brand) => {
        const next = selectedBrands.includes(brand)
            ? selectedBrands.filter((b) => b !== brand)
            : [...selectedBrands, brand];
        onChange({ selectedBrands: next });
    };

    return (
        <div>
            <h4>Category</h4>
            <select value={category} onChange={(e) => onChange({ category: e.target.value })}>
                <option value="">All</option>
                {categories.map((cat) => (
                    <option key={cat.slug} value={cat.slug}>{cat.name}</option>
                ))}
            </select>

            <h4>Price Range</h4>
            <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => onChange({ minPrice: e.target.value })}
                style={{ width: 70 }}
            />
            <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => onChange({ maxPrice: e.target.value })}
                style={{ width: 70 }}
            />

            <h4>Brand</h4>
            {brands.map((brand) => (
                <label key={brand} style={{ display: "block" }}>
                    <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand)}
                        onChange={() => toggleBrand(brand)}
                    />
                    {brand}
                </label>
            ))}
        </div>
    );
}