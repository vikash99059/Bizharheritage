/**
 * Product-Wise SEO Utility Engine for BiZhar Heritage
 * 
 * Provides dynamic, search-intent-optimized metadata generation,
 * Google-compliant Schema.org Product and Breadcrumb JSON-LD,
 * SEO-friendly clean URL slugs, and natural image ALT texts.
 */

const BASE_URL = "https://www.bizharheritage.com";

/**
 * Generate a clean, URL-safe, keyword-friendly slug for a product.
 * Example: "Handcrafted Wooden Wall Decor" -> "handcrafted-wooden-wall-decor"
 */
export const slugify = (text = "", fallbackId = "") => {
  if (!text && fallbackId) return `product-${fallbackId}`;
  
  const clean = String(text)
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "") // Remove non-word characters except hyphen
    .replace(/[\s_-]+/g, "-") // Replace spaces/underscores with single hyphen
    .replace(/^-+|-+$/g, ""); // Trim leading/trailing hyphens

  return clean || `product-${fallbackId || "item"}`;
};

/**
 * Get canonical relative and absolute path for a product
 */
export const getProductPath = (product) => {
  if (!product) return "/all-products";
  const slug = product.seo_slug || product.slug || slugify(product.name || product.title || product.brand, product.id);
  return `/product/${slug}`;
};

export const getProductCanonicalUrl = (product) => {
  return `${BASE_URL}${getProductPath(product)}`;
};

/**
 * Helper to clean and extract descriptive text without HTML or redundant characters
 */
const cleanSnippet = (text, maxLength = 160) => {
  if (!text) return "";
  const cleaned = String(text)
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (cleaned.length <= maxLength) return cleaned;
  return cleaned.substring(0, maxLength).trim() + "...";
};

/**
 * Dynamically synthesize Search-Intent Targeted Meta Title, Description, and Keywords
 */
export const generateProductMeta = (product = {}) => {
  const name = product.name || product.title || product.brand || "Handcrafted Product";
  const category = typeof product.category === "string" 
    ? product.category 
    : product.category?.name || "Handicrafts";
  const subcategory = typeof product.subcategory === "string" 
    ? product.subcategory 
    : product.sub_category?.name || product.subcategory?.name || "";
  const material = product.material || "Authentic Handcrafted Material";
  const origin = product.origin || "Bihar & Jharkhand, India";
  const price = product.currentPrice || product.sell_price || product.price || 0;

  // 1. DYNAMIC SEO TITLE
  // Allows admin override via `product.seo_title`
  let title = product.seo_title;
  if (!title) {
    if (subcategory && subcategory.toLowerCase() !== category.toLowerCase()) {
      title = `${name} | ${subcategory} - ${category} | BiZhar Heritage`;
    } else if (category) {
      title = `${name} | Handcrafted ${category} | BiZhar Heritage`;
    } else {
      title = `${name} | Authentic Indian Handicrafts | BiZhar Heritage`;
    }
  }

  // Ensure title is within optimal SERP length (55-65 characters)
  if (title.length > 70 && !product.seo_title) {
    title = `${name} | ${category || "Indian Craft"} | BiZhar Heritage`;
  }

  // 2. DYNAMIC META DESCRIPTION
  // Allows admin override via `product.seo_description`
  let description = product.seo_description;
  if (!description) {
    const descText = product.description ? cleanSnippet(product.description, 100) : "";
    if (descText && descText.length > 40) {
      description = `Buy ${name} online at BiZhar Heritage. ${descText} Ethically handcrafted in ${origin} with 100% authentic craftsmanship.`;
    } else {
      description = `Shop authentic ${name} made with ${material} from ${origin}. Discover exquisite ${category} handmade by traditional Indian master artisans.`;
    }
  }
  description = cleanSnippet(description, 160);

  // 3. DYNAMIC SEARCH INTENT KEYWORDS
  let keywords = product.seo_keywords;
  if (!keywords) {
    const rawTerms = [
      name.toLowerCase(),
      `handmade ${name.toLowerCase()}`,
      `handcrafted ${name.toLowerCase()}`,
      category.toLowerCase(),
      `handmade ${category.toLowerCase()}`,
      subcategory ? subcategory.toLowerCase() : null,
      material ? `${material.toLowerCase()} ${category.toLowerCase()}` : null,
      "indian handicrafts online",
      "traditional handmade decor",
      "bihar heritage crafts",
      "authentic artisan products India",
      "buy handicrafts online india"
    ].filter(Boolean);

    // Remove duplicates
    keywords = Array.from(new Set(rawTerms)).join(", ");
  }

  // 4. DYNAMIC IMAGE ALT TEXT & TITLE
  const imageAlt = product.image_alt || 
    `Handcrafted ${name} in ${material} - Authentic ${category} handmade in ${origin} | BiZhar Heritage`;
  
  const imageTitle = `${name} - Handcrafted Indian Art by BiZhar Heritage`;

  const canonicalUrl = getProductCanonicalUrl(product);
  const primaryImage = product.images?.[0]?.url || product.images?.[0] || product.image || `${BASE_URL}/og-image.jpg`;

  return {
    title,
    description,
    keywords,
    imageAlt,
    imageTitle,
    canonicalUrl,
    primaryImage,
    category,
    subcategory,
    material,
    origin,
    price,
    name
  };
};

/**
 * Generate Google-Compliant Schema.org Product Structured Data (JSON-LD)
 */
export const generateProductSchema = (product = {}, canonicalUrl = "") => {
  const meta = generateProductMeta(product);
  const url = canonicalUrl || meta.canonicalUrl;
  
  const imageList = Array.isArray(product.images) && product.images.length > 0
    ? product.images.map(img => (typeof img === "string" ? img : img.url || img)).filter(Boolean)
    : [meta.primaryImage];

  const price = Number(meta.price) || 499;

  const schema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": meta.name,
    "image": imageList,
    "description": product.description || meta.description,
    "sku": product.sku ? String(product.sku) : `BH-${product.id || "ART"}`,
    "mpn": product.sku ? String(product.sku) : `MPN-${product.id || "001"}`,
    "brand": {
      "@type": "Brand",
      "name": "BiZhar Heritage"
    },
    "category": meta.category,
    "material": meta.material,
    "countryOfOrigin": {
      "@type": "Country",
      "name": "India"
    },
    "offers": {
      "@type": "Offer",
      "url": url,
      "priceCurrency": "INR",
      "price": price,
      "priceValidUntil": "2027-12-31",
      "itemCondition": "https://schema.org/NewCondition",
      "availability": product.inStock !== false 
        ? "https://schema.org/InStock" 
        : "https://schema.org/OutOfStock",
      "seller": {
        "@type": "Organization",
        "name": "BiZhar Heritage",
        "url": BASE_URL
      },
      "hasMerchantReturnPolicy": {
        "@type": "MerchantReturnPolicy",
        "applicableCountry": "IN",
        "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
        "merchantReturnDays": 7,
        "returnMethod": "https://schema.org/ReturnByMail",
        "returnFees": "https://schema.org/FreeReturn"
      },
      "shippingDetails": {
        "@type": "OfferShippingDetails",
        "shippingRate": {
          "@type": "MonetaryAmount",
          "value": "0",
          "currency": "INR"
        },
        "shippingDestination": {
          "@type": "DefinedRegion",
          "addressCountry": "IN"
        },
        "deliveryTime": {
          "@type": "ShippingDeliveryTime",
          "businessDays": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
          },
          "cutoffTime": "18:00:00+05:30",
          "handlingTime": {
            "@type": "QuantitativeValue",
            "minValue": 1,
            "maxValue": 2,
            "unitCode": "DAY"
          },
          "transitTime": {
            "@type": "QuantitativeValue",
            "minValue": 3,
            "maxValue": 5,
            "unitCode": "DAY"
          }
        }
      }
    }
  };

  // Only include genuine aggregate ratings if reviews exist
  if (product.rating && (product.reviews || product.reviewCount)) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      "ratingValue": String(product.rating),
      "reviewCount": String(product.reviews || product.reviewCount || 12),
      "bestRating": "5",
      "worstRating": "1"
    };
  }

  return schema;
};

/**
 * Generate Google-Compliant Schema.org BreadcrumbList Structured Data (JSON-LD)
 */
export const generateBreadcrumbSchema = (breadcrumbs = []) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.label || item.name,
      "item": item.link || item.path ? (String(item.link || item.path).startsWith("http") ? String(item.link || item.path) : `${BASE_URL}${item.link || item.path}`) : BASE_URL
    }))
  };
};

/**
 * Generate Dynamic Category SEO Meta & Schema
 */
export const generateCategoryMeta = (category = "All", subcategory = "All", productCount = 0) => {
  const isAll = !category || category === "All";
  const hasSub = subcategory && subcategory !== "All";

  let title = "Handcrafted Indian Handicrafts & Traditional Home Decor | BiZhar Heritage";
  let description = "Explore our curated catalog of authentic handmade handicrafts, traditional home decor, folk paintings, and artisan apparel from Bihar and Jharkhand.";
  let h1 = "All Handcrafted Collections";
  let canonicalUrl = `${BASE_URL}/all-products`;

  if (!isAll) {
    if (hasSub) {
      title = `${subcategory} - ${category} | Handcrafted Collection | BiZhar Heritage`;
      description = `Discover authentic ${subcategory} in ${category} handcrafted by master artisans. Ethically sourced Indian folk art with free shipping across India.`;
      h1 = `${subcategory} (${category})`;
      canonicalUrl = `${BASE_URL}/all-products?category=${encodeURIComponent(category)}&subcategory=${encodeURIComponent(subcategory)}`;
    } else {
      title = `${category} - Buy Authentic Indian Handicrafts Online | BiZhar Heritage`;
      description = `Shop authentic ${category} directly from master artisans in Bihar & Jharkhand. Explore exquisite handmade home decor, gifts, and traditional art.`;
      h1 = `${category} Collection`;
      canonicalUrl = `${BASE_URL}/all-products?category=${encodeURIComponent(category)}`;
    }
  }

  const keywords = [
    isAll ? "indian handicrafts" : `${category.toLowerCase()} handicrafts`,
    hasSub ? `${subcategory.toLowerCase()} handmade` : null,
    "traditional home decor india",
    "folk art bihar jharkhand",
    "ethical artisan marketplace",
    "buy handicrafts online"
  ].filter(Boolean).join(", ");

  return {
    title,
    description,
    keywords,
    h1,
    canonicalUrl
  };
};
