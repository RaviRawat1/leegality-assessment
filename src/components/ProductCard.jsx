import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
    const navigate = useNavigate();

    return (
        <div
            onClick={() => navigate(`/product/${product.id}`)}
            style={{ border: "1px solid #ddd", borderRadius: 8, padding: 12, cursor: "pointer" }}
        >
            <img src={product.thumbnail} alt={product.title} style={{ width: "100%", height: 160, objectFit: "cover" }} />
            <h4>{product.title}</h4>
            <p>${product.price}</p>
            <p>⭐ {product.rating}</p>
        </div>
    );
}