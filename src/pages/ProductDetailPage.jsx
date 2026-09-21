import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
    FiHeart,
    FiShoppingCart,
    FiTruck,
    FiShield,
    FiRefreshCw,
    FiShare2,
    FiMinus,
    FiPlus,
    FiChevronUp,
    FiChevronDown,
    FiX
} from "react-icons/fi";
import { BsWhatsapp } from "react-icons/bs";
import { MdVerified } from "react-icons/md";
import { FaStar, FaRegStar, FaStarHalfAlt, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import ProductCard from "../components/ProductCard";
import Breadcrumbs from "../components/Breadcrumbs";
import {
    slugify,
    generateProductMeta,
    generateProductSchema,
    generateBreadcrumbSchema
} from "../utils/productSeo";
import "./ProductDetailPage.css";

const API_URL = "https://yqtycmoqnkgdppjjukad.supabase.co/functions/v1/list-products";

const ALL_INDIAN_STATES = [
    "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
    "Chandigarh", "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa",
    "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka",
    "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
    "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim",
    "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
];

const METRO_STATES = [
    "Maharashtra", "Delhi", "Karnataka", "Tamil Nadu", "West Bengal",
    "Telangana", "Gujarat", "Punjab", "Chandigarh"
];

const METRO_SURCHARGE = 300;
const URGENT_SURCHARGE = 200;

const isMetroState = (state) => METRO_STATES.includes(state);

export default function ProductDetailPage() {
    const { productId } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [allProducts, setAllProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeImage, setActiveImage] = useState(0);
    const [selectedSize, setSelectedSize] = useState("");
    const [wishlist, setWishlist] = useState([]);
    const [cartPanelOpen, setCartPanelOpen] = useState(false);
    const [showDirectWhatsAppModal, setShowDirectWhatsAppModal] = useState(false);
    const [formErrors, setFormErrors] = useState({});

    // Customization states
    const [isCustomizing, setIsCustomizing] = useState(false);
    const [customDetails, setCustomDetails] = useState({
        requirements: "",
        referenceImage: null,
        targetDate: "",
        isUrgent: false
    });

    const [expandedSections, setExpandedSections] = useState({
        description: true,
        details: false,
        story: false,
        care: false
    });
    const [quantity, setQuantity] = useState(1);
    const [checkoutForm, setCheckoutForm] = useState({
        fullName: "",
        phoneNumber: "",
        addressLine1: "",
        addressLine2: "",
        city: "",
        pincode: "",
        state: "Bihar",
    });
    const [cartItems, setCartItems] = useState([]);

    // Load initial cart
    useEffect(() => {
        const savedCart = localStorage.getItem('handicraft_cart');
        if (savedCart) {
            try {
                const parsed = JSON.parse(savedCart);
                if (Array.isArray(parsed)) setCartItems(parsed);
            } catch (err) {
                console.error('Error loading cart:', err);
            }
        }
    }, []);

    // Save cart & dual-sync
    useEffect(() => {
        if (cartItems.length > 0) {
            localStorage.setItem('handicraft_cart', JSON.stringify(cartItems));
            // Also sync standard 'cart'
            const standardCart = cartItems.map(item => ({
                id: item.id,
                name: item.name || item.brand,
                price: item.currentPrice,
                quantity: item.quantity,
                size: item.selectedSize,
                image: item.images?.[0] || "",
                images: item.images || []
            }));
            localStorage.setItem('cart', JSON.stringify(standardCart));
        } else {
            localStorage.removeItem('handicraft_cart');
            localStorage.removeItem('cart');
        }
        window.dispatchEvent(new Event("cartUpdated"));
    }, [cartItems]);

    // Load checkout form
    useEffect(() => {
        const savedForm = localStorage.getItem('handicraft_checkout_form');
        if (savedForm) {
            try {
                const parsedForm = JSON.parse(savedForm);
                setCheckoutForm(prev => ({ ...prev, ...parsedForm }));
            } catch (error) {
                console.error('Error loading checkout form:', error);
            }
        }
    }, []);

    useEffect(() => {
        if (checkoutForm.fullName || checkoutForm.phoneNumber || checkoutForm.addressLine1) {
            localStorage.setItem('handicraft_checkout_form', JSON.stringify(checkoutForm));
        }
    }, [checkoutForm]);

    // Wishlist loading & saving
    useEffect(() => {
        const savedWishlist = localStorage.getItem('handicraft_wishlist');
        if (savedWishlist) {
            try {
                const parsed = JSON.parse(savedWishlist);
                if (Array.isArray(parsed)) setWishlist(parsed);
            } catch (err) {
                console.error('Error loading wishlist:', err);
            }
        }
    }, []);

    useEffect(() => {
        if (wishlist.length > 0) {
            localStorage.setItem('handicraft_wishlist', JSON.stringify(wishlist));
        } else {
            localStorage.removeItem('handicraft_wishlist');
        }
        window.dispatchEvent(new Event("wishlistUpdated"));
    }, [wishlist]);

    // Fetch product details
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const response = await fetch(API_URL);
                if (!response.ok) throw new Error('Failed to fetch products');
                const data = await response.json();
                const rawList = Array.isArray(data) ? data : (data.products || []);

                const transformed = rawList.map(item => ({
                    id: item.id,
                    sku: item.sku,
                    name: item.name,
                    brand: extractBrand(item.name),
                    artist: extractArtist(item.description) || "Traditional Indian Master Artisan",
                    currentPrice: item.sell_price || item.price || 0,
                    originalPrice: item.original_price,
                    discount: item.original_price && (item.sell_price || item.price)
                        ? Math.round(((item.original_price - (item.sell_price || item.price)) / item.original_price) * 100)
                        : null,
                    images: item.images?.map(img => (typeof img === "string" ? img : img.url)) || [],
                    category: typeof item.category === "string" ? item.category : item.category?.name || "Handicraft",
                    subcategory: typeof item.sub_category === "string" ? item.sub_category : item.sub_category?.name || (typeof item.subcategory === "string" ? item.subcategory : item.subcategory?.name) || "Folk Art",
                    rating: 4.8,
                    reviews: Math.floor(Math.random() * 40) + 12,
                    size: item.size || ["Standard"],
                    description: item.description || "Authentic handcrafted piece made by skilled artisans.",
                    story: extractStory(item.description),
                    inStock: true,
                    material: extractMaterial(item.description) || "Natural Handcrafted Fiber",
                    origin: "Bihar & Jharkhand, India",
                    deliveryTime: "5-7 business days",
                    returnPolicy: "7 days authentic replacement",
                    careInstructions: extractCareInstructions(item.description)
                }));

                setAllProducts(transformed);

                if (transformed.length > 0) {
                    const cleanTarget = String(productId || "").toLowerCase().trim();
                    const current = productId
                        ? transformed.find(p => {
                            const pId = String(p.id).toLowerCase();
                            const pSku = String(p.sku || "").toLowerCase();
                            const pSlug = String(p.seo_slug || p.slug || "").toLowerCase();
                            const generatedSlug = slugify(p.name, p.id).toLowerCase();
                            const generatedBrandSlug = slugify(p.brand, p.id).toLowerCase();

                            return (
                                pId === cleanTarget ||
                                pSku === cleanTarget ||
                                (pSlug && pSlug === cleanTarget) ||
                                generatedSlug === cleanTarget ||
                                generatedBrandSlug === cleanTarget ||
                                cleanTarget.endsWith(`-${pId}`) ||
                                cleanTarget.startsWith(`${pId}-`)
                            );
                        })
                        : transformed[0];

                    if (current) {
                        setProduct(current);
                        setSelectedSize(current.size?.[0] || "Standard");
                    } else {
                        // Fallback to first product or show error
                        setProduct(transformed[0]);
                        setSelectedSize(transformed[0].size?.[0] || "Standard");
                    }
                } else {
                    setError('Product collection is temporarily empty');
                }
            } catch (err) {
                console.error('Error fetching products:', err);
                setError('Failed to load product details.');
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [productId]);

    const extractBrand = (name) => {
        if (!name) return "Handcrafted Masterpiece";
        const brandName = name.split('|')[0].trim();
        return brandName.length > 70 ? brandName.substring(0, 70) + "..." : brandName;
    };

    const extractArtist = (description) => {
        if (!description) return "Traditional Folk Artisan";
        const match = description.match(/artist\s+([^.!?\n]+)/i) || description.match(/by\s+([^.!?\n]+)/i);
        return match ? match[1].trim() : "Traditional Folk Artisan";
    };

    const extractStory = (description) => {
        if (!description) return [];
        const sentences = description.split(/[.!?]+/).filter(s => s.trim().length > 30);
        return sentences.slice(0, 3).map(s => s.trim());
    };

    const extractMaterial = (description) => {
        if (!description) return "Cotton Blend / Natural Clay";
        if (description.toLowerCase().includes('cotton')) return "Pure Cotton";
        if (description.toLowerCase().includes('silk')) return "Tussar / Bhagalpuri Silk";
        if (description.toLowerCase().includes('clay') || description.toLowerCase().includes('terracotta')) return "Terracotta Clay";
        if (description.toLowerCase().includes('brass') || description.toLowerCase().includes('metal')) return "Dhokra Brass Metal";
        return "Traditional Handcrafted Fiber";
    };

    const extractCareInstructions = (description) => {
        if (!description) return "Keep away from direct moisture. Dust gently with dry micro-fiber cloth.";
        const careMatch = description.match(/care\s*:?\s*([^.!?\n]+)/i);
        return careMatch ? careMatch[1].trim() : "Keep away from direct moisture. Dust gently with dry micro-fiber cloth.";
    };

    const getSimilarProducts = () => {
        if (!product || !allProducts.length) return [];
        // First priority: SAME SUBCATEGORY
        if (product.subcategory) {
            const sameSub = allProducts.filter(
                p => p.id !== product.id && p.subcategory && p.subcategory.toLowerCase() === product.subcategory.toLowerCase()
            );
            if (sameSub.length > 0) return sameSub;
        }
        // Fallback: Same category if no other items in the subcategory
        return allProducts
            .filter(p => p.id !== product.id && p.category && product.category && p.category.toLowerCase() === product.category.toLowerCase())
            .slice(0, 8);
    };

    const formatPrice = (price) => `₹${Number(price || 0).toLocaleString("en-IN")}`;

    const getShippingCharge = () => isMetroState(checkoutForm.state) ? METRO_SURCHARGE : 0;
    const getCartTotal = () => cartItems.reduce((sum, item) => sum + item.currentPrice * item.quantity, 0);

    const getGrandTotal = () => {
        let total = getCartTotal() + getShippingCharge();
        if (customDetails.isUrgent) total += URGENT_SURCHARGE;
        return total;
    };

    const generateOrderId = () => Date.now().toString().slice(-5);

    const buildOrderMessage = (orderId, address) => {
        const shipping = getShippingCharge();

        let message = `*New Order Request*\n\n`;
        message += `Order ID: #${orderId}\n\n`;
        message += `Customer: ${checkoutForm.fullName.trim()}\n`;
        message += `Mobile: +91 ${checkoutForm.phoneNumber.replace(/\D/g, "")}\n\n`;
        message += `Delivery Address:\n${address}\n\n`;
        message += `Products:\n`;
        cartItems.forEach((item) => {
            const itemName = item.brand || item.name;
            const itemTotal = item.currentPrice * item.quantity;
            message += `* ${itemName} × ${item.quantity} — ${formatPrice(itemTotal)}\n`;
        });
        message += `\n`;
        message += `Subtotal: ${formatPrice(getCartTotal())}\n`;
        message += `Shipping: ${shipping === 0 ? "Free" : formatPrice(shipping)}\n`;
        if (customDetails.isUrgent) {
            message += `Urgent Surcharge: ₹${URGENT_SURCHARGE}\n`;
        }
        message += `Total: ${formatPrice(getGrandTotal())}\n\n`;
        message += `*Order placed via WhatsApp*`;
        return message;
    };

    const handleAddToCart = () => {
        if (!selectedSize && product?.size?.length > 1) {
            alert("Please select a size or dimension");
            return;
        }
        const existingItem = cartItems.find(
            item => item.id === product.id && item.selectedSize === selectedSize
        );
        if (existingItem) {
            setCartItems(cartItems.map(item =>
                item.id === product.id && item.selectedSize === selectedSize
                    ? { ...item, quantity: item.quantity + quantity }
                    : item
            ));
        } else {
            setCartItems([...cartItems, {
                ...product,
                selectedSize,
                quantity,
                totalPrice: product.currentPrice * quantity
            }]);
        }
        setCartPanelOpen(true);
    };

    const handleBuyNow = () => {
        if (!selectedSize && product?.size?.length > 1) {
            alert("Please select a size or dimension");
            return;
        }
        setCartItems([{
            ...product,
            selectedSize,
            quantity,
            totalPrice: product.currentPrice * quantity
        }]);
        setCartPanelOpen(true);
    };

    const handleDirectWhatsAppSubmit = (e) => {
        if (e && e.preventDefault) e.preventDefault();

        const errors = {};
        if (!checkoutForm.fullName || !checkoutForm.fullName.trim()) {
            errors.fullName = "Full name is required";
        }
        const cleanPhone = (checkoutForm.phoneNumber || "").replace(/\D/g, "");
        if (!cleanPhone) {
            errors.phoneNumber = "Mobile number is required";
        } else if (cleanPhone.length !== 10) {
            errors.phoneNumber = "Please enter a valid 10-digit mobile number";
        }
        if (!checkoutForm.addressLine1 || !checkoutForm.addressLine1.trim()) {
            errors.addressLine1 = "Delivery address is required";
        }
        const cleanPin = (checkoutForm.pincode || "").replace(/\D/g, "");
        if (cleanPin && cleanPin.length !== 6) {
            errors.pincode = "PIN code must be 6 digits";
        }

        if (Object.keys(errors).length > 0) {
            setFormErrors(errors);
            return;
        }

        setFormErrors({});
        const orderId = generateOrderId();
        const fullAddress = `${checkoutForm.addressLine1.trim()}${checkoutForm.addressLine2 ? ', ' + checkoutForm.addressLine2.trim() : ''}`;
        const totalAmount = product.currentPrice * quantity;

        let msg = `*New Order Request*\n\n`;
        msg += `Product: ${product.name || product.brand}\n`;
        msg += `Quantity: ${quantity}\n`;
        msg += `Price: ${formatPrice(product.currentPrice)}\n`;
        msg += `Total: ${formatPrice(totalAmount)}\n\n`;

        msg += `Customer Details:\n`;
        msg += `Name: ${checkoutForm.fullName.trim()}\n`;
        msg += `Mobile: +91 ${cleanPhone}\n`;
        msg += `Address: ${fullAddress}\n`;
        if (checkoutForm.city && checkoutForm.city.trim()) {
            msg += `City: ${checkoutForm.city.trim()}\n`;
        }
        if (checkoutForm.state) {
            msg += `State: ${checkoutForm.state}\n`;
        }
        if (cleanPin) {
            msg += `PIN Code: ${cleanPin}\n`;
        }
        msg += `Product URL: ${window.location.origin}/product/${product.id}\n`;
        msg += `Order ID: #${orderId}\n\n`;
        msg += `*Order placed via WhatsApp*`;

        window.open(`https://wa.me/919288404060?text=${encodeURIComponent(msg)}`, "_blank");
        setShowDirectWhatsAppModal(false);
    };

    const handleCheckoutSubmit = (e) => {
        e.preventDefault();
        if (!checkoutForm.fullName.trim() || !checkoutForm.phoneNumber || !checkoutForm.addressLine1.trim() || !checkoutForm.city.trim() || !checkoutForm.pincode) {
            alert("Please complete all shipping address fields");
            return;
        }
        const cleanPhone = checkoutForm.phoneNumber.replace(/\D/g, "");
        if (cleanPhone.length !== 10) {
            alert("Please enter a valid 10-digit mobile number");
            return;
        }
        const cleanPin = checkoutForm.pincode.replace(/\D/g, "");
        if (cleanPin.length !== 6) {
            alert("Please enter a valid 6-digit postal code");
            return;
        }

        const orderId = generateOrderId();
        const address = `${checkoutForm.addressLine1.trim()}${checkoutForm.addressLine2 ? ', ' + checkoutForm.addressLine2.trim() : ''}, ${checkoutForm.city.trim()}, ${checkoutForm.state} - ${cleanPin}`;
        const msg = buildOrderMessage(orderId, address);

        window.open(`https://wa.me/919288404060?text=${encodeURIComponent(msg)}`, "_blank");

        setCartPanelOpen(false);
        setCartItems([]);
        resetCheckoutForm();
    };

    const resetCheckoutForm = () => {
        setCheckoutForm({
            fullName: "",
            phoneNumber: "",
            addressLine1: "",
            addressLine2: "",
            city: "",
            pincode: "",
            state: "Bihar",
        });
        setIsCustomizing(false);
        setCustomDetails({ requirements: "", referenceImage: null, targetDate: "", isUrgent: false });
    };

    const updateCartItemQuantity = (itemId, size, newQty) => {
        if (newQty < 1) {
            removeCartItem(itemId, size);
            return;
        }
        setCartItems(cartItems.map(item =>
            item.id === itemId && item.selectedSize === size
                ? { ...item, quantity: newQty, totalPrice: item.currentPrice * newQty }
                : item
        ));
    };

    const removeCartItem = (itemId, size) => {
        setCartItems(cartItems.filter(item => !(item.id === itemId && item.selectedSize === size)));
    };

    const toggleWishlist = (pId) => {
        setWishlist(prev =>
            prev.includes(pId) ? prev.filter(id => id !== pId) : [...prev, pId]
        );
    };

    const toggleSection = (sec) => {
        setExpandedSections(prev => ({ ...prev, [sec]: !prev[sec] }));
    };

    const handleShareProduct = () => {
        const url = window.location.href;
        if (navigator.share) {
            navigator.share({ title: product.brand, text: `Check out ${product.brand} on BiZhar Heritage`, url });
        } else {
            navigator.clipboard.writeText(url);
            alert("Product link copied to clipboard!");
        }
    };

    const renderStars = (rating) => {
        const stars = [];
        const full = Math.floor(rating);
        const hasHalf = rating % 1 >= 0.5;
        for (let i = 0; i < full; i++) stars.push(<FaStar key={`full-${i}`} size={14} />);
        if (hasHalf) stars.push(<FaStarHalfAlt key="half" size={14} />);
        while (stars.length < 5) stars.push(<FaRegStar key={`empty-${stars.length}`} size={14} />);
        return stars;
    };

    const nextImage = () => {
        if (!product?.images?.length) return;
        setActiveImage((prev) => (prev + 1) % product.images.length);
    };

    const prevImage = () => {
        if (!product?.images?.length) return;
        setActiveImage((prev) => (prev - 1 + product.images.length) % product.images.length);
    };

    if (loading) {
        return (
            <div className="pdp-wrapper" style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
                <div style={{ textAlign: "center" }}>
                    <div style={{ width: "48px", height: "48px", border: "3px solid #E8913A", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 1s linear infinite", margin: "0 auto 16px" }} />
                    <p style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem", color: "var(--color-text)" }}>
                        Presenting Artisan Creation...
                    </p>
                </div>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="pdp-wrapper" style={{ textAlign: "center", padding: "80px 20px" }}>
                <h2 className="serif-heading" style={{ fontSize: "2rem", marginBottom: "16px" }}>Creation Not Found</h2>
                <p style={{ color: "var(--color-text-muted)", marginBottom: "24px" }}>
                    {error || "The artifact you are looking for may have been curated into an exclusive collection."}
                </p>
                <button className="btn-heritage-primary" onClick={() => navigate("/all-products")}>
                    Return to Catalog
                </button>
            </div>
        );
    }

    const similarProducts = getSimilarProducts();
    const isWishlisted = wishlist.includes(product.id);

    // Dynamic SEO Metadata, Schema, and Breadcrumbs via Product SEO Engine
    const meta = generateProductMeta(product);
    const productSchema = generateProductSchema(product, meta.canonicalUrl);

    const breadcrumbItems = [
        { label: "All Products", path: "/all-products" },
        { label: product.category, path: `/all-products?category=${encodeURIComponent(product.category || "All")}` },
        ...(product.subcategory && product.subcategory !== product.category ? [
            { label: product.subcategory, path: `/all-products?category=${encodeURIComponent(product.category)}&subcategory=${encodeURIComponent(product.subcategory)}` }
        ] : []),
        { label: product.brand || product.name }
    ];

    const breadcrumbSchema = generateBreadcrumbSchema([
        { label: "Home", path: "/" },
        ...breadcrumbItems
    ]);

    return (
        <>
            <Helmet>
                <title>{meta.title}</title>
                <meta name="description" content={meta.description} />
                <meta name="keywords" content={meta.keywords} />
                <link rel="canonical" href={meta.canonicalUrl} />

                {/* OpenGraph */}
                <meta property="og:type" content="product" />
                <meta property="og:site_name" content="BiZhar Heritage" />
                <meta property="og:title" content={meta.title} />
                <meta property="og:description" content={meta.description} />
                <meta property="og:url" content={meta.canonicalUrl} />
                <meta property="og:image" content={meta.primaryImage} />
                <meta property="product:price:amount" content={String(product.currentPrice || product.price || 499)} />
                <meta property="product:price:currency" content="INR" />
                <meta property="product:availability" content={product.inStock !== false ? "in stock" : "out of stock"} />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={meta.title} />
                <meta name="twitter:description" content={meta.description} />
                <meta name="twitter:image" content={meta.primaryImage} />

                {/* Structured Data (JSON-LD) */}
                <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
                <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
            </Helmet>

            <div className="pdp-wrapper">
                <main className="pdp-main">
                    <div className="pdp-container">
                        {/* SEO-Enhanced Breadcrumbs */}
                        <Breadcrumbs items={breadcrumbItems} />

                        {/* Two-Column Grid */}
                        <div className="pdp-grid">
                            {/* Left Gallery Column */}
                            <div className="pdp-gallery-column">
                                <div className="pdp-gallery-sticky">
                                    {/* Main Display Frame */}
                                    <div className="pdp-main-image-wrapper">
                                        <img
                                            src={product.images[activeImage] || "https://images.unsplash.com/photo-1606744837616-56c9a5c6a6eb?w=800"}
                                            alt={meta.imageAlt}
                                            title={meta.imageTitle}
                                            className="pdp-main-image"
                                            loading="eager"
                                        />

                                        {product.images.length > 1 && (
                                            <>
                                                <button className="pdp-image-nav pdp-image-nav-left" onClick={prevImage} aria-label="Previous image">
                                                    <FaChevronLeft size={14} />
                                                </button>
                                                <button className="pdp-image-nav pdp-image-nav-right" onClick={nextImage} aria-label="Next image">
                                                    <FaChevronRight size={14} />
                                                </button>
                                                <div className="pdp-image-counter">
                                                    {activeImage + 1} / {product.images.length}
                                                </div>
                                            </>
                                        )}

                                        {product.discount && (
                                            <div className="pdp-discount-badge">-{product.discount}% OFF</div>
                                        )}
                                        {product.inStock && (
                                            <div className="pdp-stock-badge">
                                                <MdVerified size={14} />
                                                <span className="pdp-stock-badge-text">Handcrafted & In Stock</span>
                                                <span className="pdp-stock-badge-text-mobile">In Stock</span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Thumbnails: 4 per row, extra wrap down to next row */}
                                    {product.images.length > 1 && (
                                        <div className="pdp-thumbnail-strip">
                                            {product.images.map((img, idx) => (
                                                <button
                                                    key={idx}
                                                    type="button"
                                                    className={`pdp-thumbnail-button ${activeImage === idx ? "pdp-thumbnail-active" : ""}`}
                                                    onClick={() => setActiveImage(idx)}
                                                    aria-label={`View ${meta.name} photo ${idx + 1}`}
                                                >
                                                    <img src={img} alt={`${meta.name} view ${idx + 1}`} loading="lazy" />
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Right Details Column */}
                            <div className="pdp-details-column">
                                <h1 className="pdp-product-title">{meta.name}</h1>

                                <div className="pdp-artist-info">
                                    <span className="pdp-artist-label">Master Artisan:</span>
                                    <span className="pdp-artist-name">{product.artist}</span>
                                </div>

                                <div className="pdp-meta-info">
                                    <div className="pdp-rating-container">
                                        <div className="pdp-stars">{renderStars(product.rating)}</div>
                                        <span className="pdp-rating-score">{product.rating}</span>
                                        <span className="pdp-review-count">({product.reviews} artisan reviews)</span>
                                    </div>
                                </div>

                                {/* Pricing */}
                                <div className="pdp-pricing-block">
                                    <span className="pdp-current-price">{formatPrice(product.currentPrice)}</span>
                                    {product.originalPrice && (
                                        <span className="pdp-original-price">{formatPrice(product.originalPrice)}</span>
                                    )}
                                </div>
                                <div className="pdp-tax-note">Inclusive of all taxes • Handcrafted in small artisan batches</div>

                                <p className="pdp-short-desc">
                                    {product.description.slice(0, 240)}...
                                </p>

                                {/* Size / Dimension selection if available */}
                                {product.size && product.size.length > 0 && (
                                    <div className="pdp-sizes-block">
                                        <span className="pdp-section-label">Select Dimensions / Size</span>
                                        <div className="pdp-sizes-list">
                                            {product.size.map((sz) => (
                                                <button
                                                    key={sz}
                                                    type="button"
                                                    className={`pdp-size-chip ${selectedSize === sz ? "selected" : ""}`}
                                                    onClick={() => setSelectedSize(sz)}
                                                >
                                                    {sz}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Action Buttons */}
                                <div className="pdp-actions-container">
                                    {/* Row 1: Quantity + Add to Bag + Wishlist + Share */}
                                    <div className="pdp-actions-primary-row">
                                        {/* Quantity */}
                                        <div className="pdp-qty-control">
                                            <button
                                                type="button"
                                                className="pdp-qty-btn"
                                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                                aria-label="Decrease quantity"
                                            >
                                                <FiMinus size={13} />
                                            </button>
                                            <span className="pdp-qty-value">{quantity}</span>
                                            <button
                                                type="button"
                                                className="pdp-qty-btn"
                                                onClick={() => setQuantity(quantity + 1)}
                                                aria-label="Increase quantity"
                                            >
                                                <FiPlus size={13} />
                                            </button>
                                        </div>

                                        {/* Add to Cart */}
                                        <button
                                            type="button"
                                            className="pdp-btn-add-cart"
                                            onClick={handleAddToCart}
                                        >
                                            <FiShoppingCart size={16} />
                                            <span>Add to Bag</span>
                                        </button>

                                        {/* Action Icons: Wishlist & Share */}
                                        <div className="pdp-action-icons">
                                            <button
                                                type="button"
                                                className={`pdp-btn-icon ${isWishlisted ? "active" : ""}`}
                                                onClick={() => toggleWishlist(product.id)}
                                                title={isWishlisted ? "Saved in Wishlist" : "Add to Wishlist"}
                                                aria-label="Wishlist"
                                            >
                                                <FiHeart size={18} fill={isWishlisted ? "currentColor" : "none"} />
                                            </button>

                                            <button
                                                type="button"
                                                className="pdp-btn-icon"
                                                onClick={handleShareProduct}
                                                title="Share Artifact"
                                                aria-label="Share"
                                            >
                                                <FiShare2 size={17} />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Row 2: Order on WhatsApp */}
                                    <button
                                        type="button"
                                        className="pdp-btn-whatsapp-buy"
                                        onClick={() => {
                                            setFormErrors({});
                                            setShowDirectWhatsAppModal(true);
                                        }}
                                    >
                                        <BsWhatsapp size={18} />
                                        <span>Order on WhatsApp</span>
                                    </button>
                                </div>

                                {/* Customization Banner */}
                                <div className="pdp-customization-banner">
                                    <div
                                        className="pdp-customization-title"
                                        onClick={() => setIsCustomizing(!isCustomizing)}
                                    >
                                        <span>🎨 Need Custom Dimensions, Colors, or Urgent Delivery?</span>
                                        <button
                                            type="button"
                                            style={{
                                                background: "var(--color-primary)",
                                                color: "#FFFFFF",
                                                border: "none",
                                                borderRadius: "var(--radius-xs)",
                                                padding: "4px 10px",
                                                fontSize: "0.78rem",
                                                cursor: "pointer"
                                            }}
                                        >
                                            {isCustomizing ? "Close Form" : "Customize"}
                                        </button>
                                    </div>

                                    {isCustomizing && (
                                        <div style={{ marginTop: "14px", display: "flex", flexDirection: "column", gap: "10px" }}>
                                            <textarea
                                                placeholder="Specify custom requirements (size, custom motifs, names, colors)..."
                                                value={customDetails.requirements}
                                                onChange={(e) => setCustomDetails({ ...customDetails, requirements: e.target.value })}
                                                rows={3}
                                                style={{ width: "100%", padding: "10px", border: "1px solid var(--color-border)", borderRadius: "var(--radius-xs)", fontSize: "0.88rem" }}
                                            />
                                            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                                <input
                                                    type="checkbox"
                                                    id="urgentDelivery"
                                                    checked={customDetails.isUrgent}
                                                    onChange={(e) => setCustomDetails({ ...customDetails, isUrgent: e.target.checked })}
                                                />
                                                <label htmlFor="urgentDelivery" style={{ fontSize: "0.85rem", cursor: "pointer" }}>
                                                    Urgent / Express Delivery (+₹{URGENT_SURCHARGE})
                                                </label>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Trust Indicators */}
                                <div className="pdp-delivery-grid">
                                    <div className="pdp-delivery-card">
                                        <FiTruck className="pdp-delivery-icon" />
                                        <div className="pdp-delivery-text">
                                            <strong>Complimentary Delivery</strong>
                                            <span>Secure insured transit across India</span>
                                        </div>
                                    </div>
                                    <div className="pdp-delivery-card">
                                        <FiShield className="pdp-delivery-icon" />
                                        <div className="pdp-delivery-text">
                                            <strong>Authenticity Certified</strong>
                                            <span>100% genuine handcrafted origins</span>
                                        </div>
                                    </div>
                                    <div className="pdp-delivery-card">
                                        <FiRefreshCw className="pdp-delivery-icon" />
                                        <div className="pdp-delivery-text">
                                            <strong>7-Day Care Promise</strong>
                                            <span>Safe transit replacement guarantee</span>
                                        </div>
                                    </div>
                                    <div className="pdp-delivery-card">
                                        <BsWhatsapp className="pdp-delivery-icon" />
                                        <div className="pdp-delivery-text">
                                            <strong>Personal Artisan Support</strong>
                                            <span>Direct chat with craft curator</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Accordion Specifications & Details */}
                                <div className="pdp-accordion-container">
                                    {/* Description */}
                                    <div className="pdp-accordion-item">
                                        <button
                                            type="button"
                                            className="pdp-accordion-header"
                                            onClick={() => toggleSection("description")}
                                        >
                                            <span>Description & Heritage Context</span>
                                            {expandedSections.description ? <FiChevronUp /> : <FiChevronDown />}
                                        </button>
                                        {expandedSections.description && (
                                            <div className="pdp-accordion-content">
                                                <p>{product.description}</p>
                                            </div>
                                        )}
                                    </div>

                                    {/* Specifications Table */}
                                    <div className="pdp-accordion-item">
                                        <button
                                            type="button"
                                            className="pdp-accordion-header"
                                            onClick={() => toggleSection("details")}
                                        >
                                            <span>Craft Specifications</span>
                                            {expandedSections.details ? <FiChevronUp /> : <FiChevronDown />}
                                        </button>
                                        {expandedSections.details && (
                                            <div className="pdp-accordion-content">
                                                <table className="pdp-details-table">
                                                    <tbody>
                                                        <tr>
                                                            <td className="pdp-details-label">Master Artisan</td>
                                                            <td className="pdp-details-value">{product.artist}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="pdp-details-label">Craft Category</td>
                                                            <td className="pdp-details-value">{typeof product.category === "string" ? product.category : product.category?.name || "Handicrafts"}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="pdp-details-label">Subcategory / Style</td>
                                                            <td className="pdp-details-value">{typeof product.subcategory === "string" ? product.subcategory : product.subcategory?.name || "Folk Art"}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="pdp-details-label">Materials Used</td>
                                                            <td className="pdp-details-value">{product.material}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="pdp-details-label">Geographical Origin</td>
                                                            <td className="pdp-details-value">{product.origin}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="pdp-details-label">Standard Dispatch</td>
                                                            <td className="pdp-details-value">{product.deliveryTime}</td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        )}
                                    </div>

                                    {/* Care Instructions */}
                                    <div className="pdp-accordion-item">
                                        <button
                                            type="button"
                                            className="pdp-accordion-header"
                                            onClick={() => toggleSection("care")}
                                        >
                                            <span>Care & Preservation</span>
                                            {expandedSections.care ? <FiChevronUp /> : <FiChevronDown />}
                                        </button>
                                        {expandedSections.care && (
                                            <div className="pdp-accordion-content">
                                                <p>{product.careInstructions}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Similar Products Shelf */}
                        {similarProducts.length > 0 && (
                            <section style={{ marginTop: "80px", paddingTop: "50px", borderTop: "1px solid var(--color-border)" }}>
                                <div style={{ marginBottom: "32px" }}>
                                    <span className="heritage-eyebrow">RELATED ARTIFACTS</span>
                                    <h2 className="serif-heading" style={{ fontSize: "2rem" }}>
                                        More from {typeof (product.subcategory || product.category) === "string" ? (product.subcategory || product.category) : (product.subcategory?.name || product.category?.name || "Crafts")}
                                    </h2>
                                </div>

                                <div className="heritage-marketplace-product-grid">
                                    {similarProducts.map((item) => (
                                        <ProductCard key={item.id} product={item} />
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                </main>

                {/* Mobile Sticky Bottom Purchase Bar */}
                <div className="pdp-mobile-sticky-purchase-bar">
                    <div className="pdp-mobile-sticky-price">
                        <span className="pdp-sticky-price-label">Price</span>
                        <span className="pdp-sticky-price-val">{formatPrice(product.currentPrice)}</span>
                    </div>
                    <div className="pdp-mobile-sticky-btns">
                        <button
                            type="button"
                            className="pdp-sticky-btn-cart"
                            onClick={handleAddToCart}
                        >
                            <FiShoppingCart size={16} /> Bag
                        </button>
                        <button
                            type="button"
                            className="pdp-sticky-btn-buy"
                            onClick={handleBuyNow}
                        >
                            Buy Now
                        </button>
                    </div>
                </div>

                {/* Checkout & Bag Slide-Over Drawer */}
                {cartPanelOpen && (
                    <>
                        <div className="pdp-cart-backdrop" onClick={() => setCartPanelOpen(false)} />
                        <div className="pdp-cart-panel">
                            <div className="pdp-cart-header">
                                <h3 className="pdp-cart-title">
                                    Shopping Bag ({cartItems.length})
                                </h3>
                                <button
                                    style={{ background: "none", border: "none", cursor: "pointer" }}
                                    onClick={() => setCartPanelOpen(false)}
                                >
                                    <FiX size={22} />
                                </button>
                            </div>

                            {cartItems.length === 0 ? (
                                <div style={{ textAlign: "center", padding: "60px 20px" }}>
                                    <p style={{ color: "var(--color-text-muted)", marginBottom: "16px" }}>Your bag is currently empty.</p>
                                    <button className="btn-heritage-primary" onClick={() => setCartPanelOpen(false)}>
                                        Continue Exploring
                                    </button>
                                </div>
                            ) : (
                                <>
                                    {/* Line Items */}
                                    <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "24px" }}>
                                        {cartItems.map((item, idx) => (
                                            <div
                                                key={idx}
                                                style={{
                                                    display: "flex",
                                                    gap: "14px",
                                                    paddingBottom: "14px",
                                                    borderBottom: "1px solid var(--color-border)"
                                                }}
                                            >
                                                <img
                                                    src={item.images?.[0] || "https://images.unsplash.com/photo-1606744837616-56c9a5c6a6eb?w=200"}
                                                    alt={item.brand}
                                                    style={{ width: "70px", height: "70px", objectFit: "contain", borderRadius: "var(--radius-xs)", backgroundColor: "#EDE8DE" }}
                                                />
                                                <div style={{ flexGrow: 1 }}>
                                                    <h4 style={{ fontSize: "0.92rem", fontWeight: 600, marginBottom: "4px" }}>
                                                        {item.brand?.length > 40 ? item.brand.substring(0, 40) + "..." : item.brand}
                                                    </h4>
                                                    <span style={{ fontSize: "0.82rem", color: "var(--color-text-subtle)", display: "block" }}>
                                                        Size: {item.selectedSize}
                                                    </span>
                                                    <span style={{ fontWeight: 700, color: "var(--color-primary)", fontSize: "0.95rem" }}>
                                                        {formatPrice(item.currentPrice)}
                                                    </span>

                                                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "8px" }}>
                                                        <button
                                                            type="button"
                                                            style={{ width: "24px", height: "24px", border: "1px solid var(--color-border)", background: "none", cursor: "pointer" }}
                                                            onClick={() => updateCartItemQuantity(item.id, item.selectedSize, item.quantity - 1)}
                                                        >
                                                            -
                                                        </button>
                                                        <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>{item.quantity}</span>
                                                        <button
                                                            type="button"
                                                            style={{ width: "24px", height: "24px", border: "1px solid var(--color-border)", background: "none", cursor: "pointer" }}
                                                            onClick={() => updateCartItemQuantity(item.id, item.selectedSize, item.quantity + 1)}
                                                        >
                                                            +
                                                        </button>
                                                        <button
                                                            type="button"
                                                            style={{ marginLeft: "auto", background: "none", border: "none", color: "red", cursor: "pointer", fontSize: "0.78rem" }}
                                                            onClick={() => removeCartItem(item.id, item.selectedSize)}
                                                        >
                                                            Remove
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Checkout Address Form */}
                                    <form onSubmit={handleCheckoutSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                                        <h4 style={{ fontSize: "0.95rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                                            Shipping Details
                                        </h4>

                                        <input
                                            type="text"
                                            placeholder="Full Name *"
                                            required
                                            value={checkoutForm.fullName}
                                            onChange={(e) => setCheckoutForm({ ...checkoutForm, fullName: e.target.value })}
                                            style={{ padding: "10px", border: "1px solid var(--color-border)", borderRadius: "var(--radius-xs)" }}
                                        />

                                        <input
                                            type="tel"
                                            placeholder="10-Digit Mobile Number *"
                                            required
                                            maxLength={10}
                                            value={checkoutForm.phoneNumber}
                                            onChange={(e) => setCheckoutForm({ ...checkoutForm, phoneNumber: e.target.value })}
                                            style={{ padding: "10px", border: "1px solid var(--color-border)", borderRadius: "var(--radius-xs)" }}
                                        />

                                        <input
                                            type="text"
                                            placeholder="House / Flat / Street Address *"
                                            required
                                            value={checkoutForm.addressLine1}
                                            onChange={(e) => setCheckoutForm({ ...checkoutForm, addressLine1: e.target.value })}
                                            style={{ padding: "10px", border: "1px solid var(--color-border)", borderRadius: "var(--radius-xs)" }}
                                        />

                                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                                            <input
                                                type="text"
                                                placeholder="City *"
                                                required
                                                value={checkoutForm.city}
                                                onChange={(e) => setCheckoutForm({ ...checkoutForm, city: e.target.value })}
                                                style={{ padding: "10px", border: "1px solid var(--color-border)", borderRadius: "var(--radius-xs)" }}
                                            />
                                            <input
                                                type="text"
                                                placeholder="Pincode *"
                                                required
                                                maxLength={6}
                                                value={checkoutForm.pincode}
                                                onChange={(e) => setCheckoutForm({ ...checkoutForm, pincode: e.target.value })}
                                                style={{ padding: "10px", border: "1px solid var(--color-border)", borderRadius: "var(--radius-xs)" }}
                                            />
                                        </div>

                                        <select
                                            value={checkoutForm.state}
                                            onChange={(e) => setCheckoutForm({ ...checkoutForm, state: e.target.value })}
                                            style={{ padding: "10px", border: "1px solid var(--color-border)", borderRadius: "var(--radius-xs)" }}
                                        >
                                            {ALL_INDIAN_STATES.map((st) => (
                                                <option key={st} value={st}>{st}</option>
                                            ))}
                                        </select>

                                        {/* Price Calculation Summary */}
                                        <div style={{ marginTop: "16px", padding: "14px", backgroundColor: "var(--color-bg)", borderRadius: "var(--radius-xs)", display: "flex", flexDirection: "column", gap: "6px", fontSize: "0.88rem" }}>
                                            <div style={{ display: "flex", justifyContent: "space-between" }}>
                                                <span>Items Subtotal:</span>
                                                <span>{formatPrice(getCartTotal())}</span>
                                            </div>
                                            {getShippingCharge() > 0 && (
                                                <div style={{ display: "flex", justifyContent: "space-between", color: "var(--color-primary)" }}>
                                                    <span>Metro Delivery:</span>
                                                    <span>₹{getShippingCharge()}</span>
                                                </div>
                                            )}
                                            {customDetails.isUrgent && (
                                                <div style={{ display: "flex", justifyContent: "space-between", color: "var(--color-primary)" }}>
                                                    <span>Urgent Surcharge:</span>
                                                    <span>₹{URGENT_SURCHARGE}</span>
                                                </div>
                                            )}
                                            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: "1.05rem", marginTop: "6px", paddingTop: "6px", borderTop: "1px solid var(--color-border)" }}>
                                                <span>Total Payable:</span>
                                                <span style={{ color: "var(--color-primary)" }}>{formatPrice(getGrandTotal())}</span>
                                            </div>
                                        </div>

                                        <button
                                            type="submit"
                                            className="btn-heritage-primary"
                                            style={{
                                                marginTop: "14px",
                                                width: "100%",
                                                padding: "14px",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                gap: "8px",
                                                backgroundColor: "#25D366",
                                                color: "#FFFFFF",
                                                border: "none",
                                                fontWeight: 700
                                            }}
                                        >
                                            <BsWhatsapp size={18} /> Order on WhatsApp
                                        </button>
                                    </form>
                                </>
                            )}
                        </div>
                    </>
                )}

                {/* Direct WhatsApp Order Modal */}
                {showDirectWhatsAppModal && (
                    <div className="pdp-modal-backdrop" onClick={() => setShowDirectWhatsAppModal(false)}>
                        <div className="pdp-modal-card" onClick={(e) => e.stopPropagation()}>
                            <div className="pdp-modal-header">
                                <div className="pdp-modal-header-text">
                                    <div className="pdp-modal-title-row">
                                        <BsWhatsapp className="pdp-modal-wa-icon" size={22} />
                                        <h3 className="pdp-modal-title">Order on WhatsApp</h3>
                                    </div>
                                    <p className="pdp-modal-subtitle">Please enter your details to continue</p>
                                </div>
                                <button
                                    type="button"
                                    className="pdp-modal-close-btn"
                                    onClick={() => setShowDirectWhatsAppModal(false)}
                                    aria-label="Close modal"
                                >
                                    <FiX size={20} />
                                </button>
                            </div>

                            {/* Product Quick Recap */}
                            <div className="pdp-modal-product-recap">
                                <img
                                    src={product.images?.[0] || "https://images.unsplash.com/photo-1606744837616-56c9a5c6a6eb?w=100"}
                                    alt={product.brand || product.name}
                                    className="pdp-modal-product-img"
                                />
                                <div className="pdp-modal-product-info">
                                    <div className="pdp-modal-product-name">{product.name || product.brand}</div>
                                    <div className="pdp-modal-product-pricing">
                                        <span>Qty: <strong>{quantity}</strong></span>
                                        <span>•</span>
                                        <span>Total: <strong style={{ color: "var(--color-primary)" }}>{formatPrice(product.currentPrice * quantity)}</strong></span>
                                    </div>
                                </div>
                            </div>

                            {/* Details Form */}
                            <form onSubmit={handleDirectWhatsAppSubmit} className="pdp-modal-form">
                                <div className="pdp-modal-field">
                                    <label className="pdp-modal-label">Full Name <span className="req">*</span></label>
                                    <input
                                        type="text"
                                        className={`pdp-modal-input ${formErrors.fullName ? "error" : ""}`}
                                        placeholder="e.g. Vikash Kumar"
                                        value={checkoutForm.fullName}
                                        onChange={(e) => {
                                            setCheckoutForm({ ...checkoutForm, fullName: e.target.value });
                                            if (formErrors.fullName) setFormErrors({ ...formErrors, fullName: "" });
                                        }}
                                    />
                                    {formErrors.fullName && <span className="pdp-field-error">{formErrors.fullName}</span>}
                                </div>

                                <div className="pdp-modal-field">
                                    <label className="pdp-modal-label">Mobile Number <span className="req">*</span></label>
                                    <input
                                        type="tel"
                                        maxLength={10}
                                        className={`pdp-modal-input ${formErrors.phoneNumber ? "error" : ""}`}
                                        placeholder="10-digit mobile number"
                                        value={checkoutForm.phoneNumber}
                                        onChange={(e) => {
                                            setCheckoutForm({ ...checkoutForm, phoneNumber: e.target.value.replace(/\D/g, "") });
                                            if (formErrors.phoneNumber) setFormErrors({ ...formErrors, phoneNumber: "" });
                                        }}
                                    />
                                    {formErrors.phoneNumber && <span className="pdp-field-error">{formErrors.phoneNumber}</span>}
                                </div>

                                <div className="pdp-modal-field">
                                    <label className="pdp-modal-label">Delivery Address <span className="req">*</span></label>
                                    <textarea
                                        rows={2}
                                        className={`pdp-modal-input ${formErrors.addressLine1 ? "error" : ""}`}
                                        placeholder="House/Flat No., Street, Colony, Landmark"
                                        value={checkoutForm.addressLine1}
                                        onChange={(e) => {
                                            setCheckoutForm({ ...checkoutForm, addressLine1: e.target.value });
                                            if (formErrors.addressLine1) setFormErrors({ ...formErrors, addressLine1: "" });
                                        }}
                                    />
                                    {formErrors.addressLine1 && <span className="pdp-field-error">{formErrors.addressLine1}</span>}
                                </div>

                                <div className="pdp-modal-grid-2">
                                    <div className="pdp-modal-field">
                                        <label className="pdp-modal-label">City</label>
                                        <input
                                            type="text"
                                            className="pdp-modal-input"
                                            placeholder="e.g. Patna"
                                            value={checkoutForm.city}
                                            onChange={(e) => setCheckoutForm({ ...checkoutForm, city: e.target.value })}
                                        />
                                    </div>

                                    <div className="pdp-modal-field">
                                        <label className="pdp-modal-label">PIN Code</label>
                                        <input
                                            type="text"
                                            maxLength={6}
                                            className={`pdp-modal-input ${formErrors.pincode ? "error" : ""}`}
                                            placeholder="6-digit PIN"
                                            value={checkoutForm.pincode}
                                            onChange={(e) => {
                                                setCheckoutForm({ ...checkoutForm, pincode: e.target.value.replace(/\D/g, "") });
                                                if (formErrors.pincode) setFormErrors({ ...formErrors, pincode: "" });
                                            }}
                                        />
                                        {formErrors.pincode && <span className="pdp-field-error">{formErrors.pincode}</span>}
                                    </div>
                                </div>

                                <div className="pdp-modal-field">
                                    <label className="pdp-modal-label">State</label>
                                    <select
                                        className="pdp-modal-input pdp-modal-select"
                                        value={checkoutForm.state}
                                        onChange={(e) => setCheckoutForm({ ...checkoutForm, state: e.target.value })}
                                    >
                                        {ALL_INDIAN_STATES.map((st) => (
                                            <option key={st} value={st}>{st}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="pdp-modal-actions">
                                    <button
                                        type="submit"
                                        className="pdp-modal-submit-btn"
                                    >
                                        <BsWhatsapp size={19} />
                                        <span>Submit & Order on WhatsApp</span>
                                    </button>

                                    <button
                                        type="button"
                                        className="pdp-modal-cancel-btn"
                                        onClick={() => setShowDirectWhatsAppModal(false)}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}