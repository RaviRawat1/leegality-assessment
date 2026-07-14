import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchProductById } from "../api/products";

const styles = {
    page: {
        maxWidth: 1100,
        margin: "0 auto",
        padding: "32px 24px",
        fontFamily: "system-ui, 'Segoe UI', Roboto, sans-serif",
    },
    backBtn: {
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        background: "none",
        border: "1px solid #ddd",
        borderRadius: 8,
        padding: "8px 16px",
        fontSize: 14,
        cursor: "pointer",
        color: "#555",
        marginBottom: 28,
        transition: "all 0.2s",
    },
    grid: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 48,
        alignItems: "start",
    },
    /* ---------- Image column ---------- */
    mainImage: {
        width: "100%",
        aspectRatio: "1",
        objectFit: "contain",
        borderRadius: 12,
        background: "#f8f8f8",
        border: "1px solid #eee",
    },
    thumbStrip: {
        display: "flex",
        gap: 10,
        marginTop: 12,
        overflowX: "auto",
    },
    thumb: (active) => ({
        width: 72,
        height: 72,
        objectFit: "cover",
        borderRadius: 8,
        border: active ? "2px solid #aa3bff" : "2px solid transparent",
        cursor: "pointer",
        opacity: active ? 1 : 0.6,
        transition: "all 0.2s",
        flexShrink: 0,
    }),
    /* ---------- Info column ---------- */
    category: {
        display: "inline-block",
        background: "#f0e6ff",
        color: "#7c3aed",
        fontSize: 12,
        fontWeight: 600,
        textTransform: "uppercase",
        letterSpacing: 0.8,
        padding: "4px 10px",
        borderRadius: 20,
        marginBottom: 8,
    },
    title: {
        fontSize: 28,
        fontWeight: 600,
        color: "#1a1a2e",
        margin: "0 0 12px",
        lineHeight: 1.25,
    },
    priceRow: {
        display: "flex",
        alignItems: "baseline",
        gap: 12,
        marginBottom: 6,
    },
    price: {
        fontSize: 32,
        fontWeight: 700,
        color: "#1a1a2e",
    },
    originalPrice: {
        fontSize: 18,
        color: "#999",
        textDecoration: "line-through",
    },
    discountBadge: {
        fontSize: 13,
        fontWeight: 600,
        color: "#fff",
        background: "#e74c3c",
        borderRadius: 6,
        padding: "3px 8px",
    },
    ratingRow: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginBottom: 20,
    },
    stars: {
        color: "#f59e0b",
        fontSize: 18,
        letterSpacing: 2,
    },
    ratingText: {
        fontSize: 14,
        color: "#888",
    },
    description: {
        fontSize: 15,
        lineHeight: 1.7,
        color: "#555",
        marginBottom: 24,
    },
    divider: {
        border: "none",
        borderTop: "1px solid #eee",
        margin: "20px 0",
    },
    /* ---------- Meta grid ---------- */
    metaGrid: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "14px 24px",
        marginBottom: 24,
    },
    metaLabel: {
        fontSize: 12,
        color: "#999",
        textTransform: "uppercase",
        letterSpacing: 0.5,
        marginBottom: 2,
    },
    metaValue: {
        fontSize: 14,
        color: "#333",
        fontWeight: 500,
    },
    stockBadge: (status) => {
        const map = {
            "In Stock": { bg: "#dcfce7", color: "#166534" },
            "Low Stock": { bg: "#fef9c3", color: "#854d0e" },
            "Out of Stock": { bg: "#fee2e2", color: "#991b1b" },
        };
        const s = map[status] || map["In Stock"];
        return {
            display: "inline-block",
            fontSize: 13,
            fontWeight: 600,
            padding: "4px 12px",
            borderRadius: 20,
            background: s.bg,
            color: s.color,
        };
    },
    /* ---------- Tags ---------- */
    tagsRow: {
        display: "flex",
        flexWrap: "wrap",
        gap: 8,
        marginTop: 12,
    },
    tag: {
        fontSize: 12,
        padding: "4px 10px",
        borderRadius: 20,
        background: "#f1f5f9",
        color: "#475569",
    },
    /* ---------- Reviews ---------- */
    reviewsSection: {
        marginTop: 48,
        borderTop: "1px solid #eee",
        paddingTop: 32,
    },
    reviewsTitle: {
        fontSize: 20,
        fontWeight: 600,
        color: "#1a1a2e",
        marginBottom: 20,
    },
    reviewCard: {
        background: "#fafafa",
        border: "1px solid #eee",
        borderRadius: 10,
        padding: "16px 20px",
        marginBottom: 12,
    },
    reviewHeader: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 8,
    },
    reviewerName: {
        fontWeight: 600,
        fontSize: 14,
        color: "#333",
    },
    reviewDate: {
        fontSize: 12,
        color: "#aaa",
    },
    reviewComment: {
        fontSize: 14,
        color: "#555",
        lineHeight: 1.6,
    },
    /* ---------- Loading / Error ---------- */
    centered: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "60vh",
        fontSize: 16,
        color: "#888",
    },
};

function StarRating({ rating }) {
    const full = Math.floor(rating);
    const half = rating - full >= 0.5;
    const empty = 5 - full - (half ? 1 : 0);
    return (
        <span style={styles.stars}>
            {"★".repeat(full)}
            {half && "½"}
            {"☆".repeat(empty)}
        </span>
    );
}

export default function ProductDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeImage, setActiveImage] = useState(0);

    useEffect(() => {
        setIsLoading(true);
        setError(null);
        fetchProductById(id)
            .then((data) => {
                setProduct(data);
                setActiveImage(0);
            })
            .catch((err) => setError(err.message))
            .finally(() => setIsLoading(false));
    }, [id]);

    if (isLoading) return <div style={styles.centered}>Loading product…</div>;
    if (error) return <div style={styles.centered}>Error: {error}</div>;
    if (!product) return null;

    const images = product.images?.length ? product.images : [product.thumbnail];
    const originalPrice =
        product.discountPercentage > 0
            ? (product.price / (1 - product.discountPercentage / 100)).toFixed(2)
            : null;

    return (
        <div style={styles.page}>
            {/* Back */}
            <button
                style={styles.backBtn}
                onClick={() => navigate(-1)}
                onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#aa3bff";
                    e.currentTarget.style.color = "#aa3bff";
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#ddd";
                    e.currentTarget.style.color = "#555";
                }}
            >
                ← Back
            </button>

            {/* Two-column layout */}
            <div style={styles.grid}>
                {/* Left — Images */}
                <div>
                    <img
                        src={images[activeImage]}
                        alt={product.title}
                        style={styles.mainImage}
                    />
                    {images.length > 1 && (
                        <div style={styles.thumbStrip}>
                            {images.map((src, i) => (
                                <img
                                    key={i}
                                    src={src}
                                    alt={`${product.title} ${i + 1}`}
                                    style={styles.thumb(i === activeImage)}
                                    onClick={() => setActiveImage(i)}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Right — Info */}
                <div>
                    <span style={styles.category}>{product.category}</span>
                    <h1 style={styles.title}>{product.title}</h1>

                    {/* Rating */}
                    <div style={styles.ratingRow}>
                        <StarRating rating={product.rating} />
                        <span style={styles.ratingText}>
                            {product.rating} / 5
                        </span>
                    </div>

                    {/* Price */}
                    <div style={styles.priceRow}>
                        <span style={styles.price}>${product.price}</span>
                        {originalPrice && (
                            <>
                                <span style={styles.originalPrice}>
                                    ${originalPrice}
                                </span>
                                <span style={styles.discountBadge}>
                                    -{Math.round(product.discountPercentage)}%
                                </span>
                            </>
                        )}
                    </div>

                    {/* Stock */}
                    <div style={{ margin: "14px 0" }}>
                        <span style={styles.stockBadge(product.availabilityStatus)}>
                            {product.availabilityStatus}
                        </span>
                    </div>

                    <hr style={styles.divider} />

                    {/* Description */}
                    <p style={styles.description}>{product.description}</p>

                    {/* Meta */}
                    <div style={styles.metaGrid}>
                        {product.brand && (
                            <div>
                                <div style={styles.metaLabel}>Brand</div>
                                <div style={styles.metaValue}>{product.brand}</div>
                            </div>
                        )}
                        {product.sku && (
                            <div>
                                <div style={styles.metaLabel}>SKU</div>
                                <div style={styles.metaValue}>{product.sku}</div>
                            </div>
                        )}
                        {product.weight != null && (
                            <div>
                                <div style={styles.metaLabel}>Weight</div>
                                <div style={styles.metaValue}>{product.weight} g</div>
                            </div>
                        )}
                        {product.dimensions && (
                            <div>
                                <div style={styles.metaLabel}>Dimensions</div>
                                <div style={styles.metaValue}>
                                    {product.dimensions.width} × {product.dimensions.height} × {product.dimensions.depth} cm
                                </div>
                            </div>
                        )}
                        {product.warrantyInformation && (
                            <div>
                                <div style={styles.metaLabel}>Warranty</div>
                                <div style={styles.metaValue}>{product.warrantyInformation}</div>
                            </div>
                        )}
                        {product.shippingInformation && (
                            <div>
                                <div style={styles.metaLabel}>Shipping</div>
                                <div style={styles.metaValue}>{product.shippingInformation}</div>
                            </div>
                        )}
                        {product.returnPolicy && (
                            <div>
                                <div style={styles.metaLabel}>Return Policy</div>
                                <div style={styles.metaValue}>{product.returnPolicy}</div>
                            </div>
                        )}
                        {product.minimumOrderQuantity > 1 && (
                            <div>
                                <div style={styles.metaLabel}>Min Order</div>
                                <div style={styles.metaValue}>{product.minimumOrderQuantity} units</div>
                            </div>
                        )}
                    </div>

                    {/* Tags */}
                    {product.tags?.length > 0 && (
                        <div style={styles.tagsRow}>
                            {product.tags.map((tag) => (
                                <span key={tag} style={styles.tag}>#{tag}</span>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Reviews */}
            {product.reviews?.length > 0 && (
                <div style={styles.reviewsSection}>
                    <h2 style={styles.reviewsTitle}>
                        Customer Reviews ({product.reviews.length})
                    </h2>
                    {product.reviews.map((review, i) => (
                        <div key={i} style={styles.reviewCard}>
                            <div style={styles.reviewHeader}>
                                <div>
                                    <span style={styles.reviewerName}>{review.reviewerName}</span>
                                    <span style={{ marginLeft: 10 }}>
                                        <StarRating rating={review.rating} />
                                    </span>
                                </div>
                                <span style={styles.reviewDate}>
                                    {new Date(review.date).toLocaleDateString("en-US", {
                                        year: "numeric",
                                        month: "short",
                                        day: "numeric",
                                    })}
                                </span>
                            </div>
                            <p style={styles.reviewComment}>{review.comment}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
} x