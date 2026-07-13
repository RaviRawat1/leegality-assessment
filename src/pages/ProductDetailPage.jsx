import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchProductById } from "../api/products";

export default function ProductDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setIsLoading(true);
        setError(null);
        fetchProductById(id)
            .then(setProduct)
            .catch((err) => setError(err.message))
            .finally(() => setIsLoading(false));
    }, [id]);

    if (isLoading) return <p>Loading product...</p>;
    if (error) return <p>Error: {error}</p>;
    if (!product) return null;

    return (
        <div style={{ padding: 20 }}>
            <button onClick={() => navigate(-1)}>← Back</button>
            <img src={product.thumbnail} alt={product.title} style={{ width: 300 }} />
            <h2>{product.title}</h2>
            <p>Price: ${product.price}</p>
            <p>Rating: ⭐ {product.rating}</p>
            <p>Brand: {product.brand}</p>
            <p>Category: {product.category}</p>
            <p>{product.description}</p>
        </div>
    );
}