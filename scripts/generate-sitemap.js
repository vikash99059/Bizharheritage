/**
 * Dynamic XML Sitemap Generator for BiZhar Heritage
 * 
 * Fetches the active product catalog from Supabase API,
 * generates SEO-friendly slugs, and outputs a valid Google-compliant
 * XML sitemap with <url>, <lastmod>, <changefreq>, <priority>,
 * and <image:image> tags.
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

const API_URL = "https://yqtycmoqnkgdppjjukad.supabase.co/functions/v1/list-products";
const BASE_URL = "https://www.bizharheritage.com";

const staticRoutes = [
  { url: '/', changefreq: 'daily', priority: '1.0' },
  { url: '/all-products', changefreq: 'daily', priority: '0.9' },
  { url: '/what-we-offer-bihar', changefreq: 'weekly', priority: '0.8' },
  { url: '/what-we-offer-jharkhand', changefreq: 'weekly', priority: '0.8' },
  { url: '/about-bihar', changefreq: 'monthly', priority: '0.7' },
  { url: '/about-jharkhand', changefreq: 'monthly', priority: '0.7' },
  { url: '/NewAbout', changefreq: 'monthly', priority: '0.7' },
  { url: '/Art', changefreq: 'weekly', priority: '0.8' },
  { url: '/blog', changefreq: 'weekly', priority: '0.8' },
  { url: '/events', changefreq: 'weekly', priority: '0.7' },
  { url: '/news', changefreq: 'weekly', priority: '0.7' },
  { url: '/donations', changefreq: 'monthly', priority: '0.6' },
  { url: '/telecast', changefreq: 'weekly', priority: '0.6' },
  { url: '/biharmarket', changefreq: 'weekly', priority: '0.7' },
  { url: '/Krishmayihomepage', changefreq: 'weekly', priority: '0.8' },
  { url: '/contact', changefreq: 'monthly', priority: '0.5' }
];

const categorySlugs = [
  "Madhubani Art",
  "Terracotta Crafts",
  "Sikki Grass Crafts",
  "Handloom Textiles",
  "Brass & Metal Craft",
  "Wood Carving",
  "Stone Crafts",
  "Jute Handicrafts",
  "Tribal Jewelry",
  "Home Decor"
];

function slugify(text = "", fallbackId = "") {
  if (!text && fallbackId) return `product-${fallbackId}`;
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "") || `product-${fallbackId || "item"}`;
}

function escapeXml(unsafe = "") {
  return String(unsafe)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function fetchProducts() {
  return new Promise((resolve) => {
    https.get(API_URL, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          resolve(Array.isArray(json) ? json : (json.products || []));
        } catch (e) {
          console.warn("Could not parse products JSON, falling back to empty list:", e.message);
          resolve([]);
        }
      });
    }).on('error', (err) => {
      console.warn("Error fetching live products:", err.message);
      resolve([]);
    });
  });
}

async function generateSitemap() {
  console.log("Fetching live catalog for dynamic sitemap generation...");
  const products = await fetchProducts();
  const currentDate = new Date().toISOString().split('T')[0];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n`;
  xml += `        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n\n`;

  // 1. Static Core Routes
  xml += `  <!-- Core Website Pages -->\n`;
  for (const route of staticRoutes) {
    xml += `  <url>\n`;
    xml += `    <loc>${BASE_URL}${route.url}</loc>\n`;
    xml += `    <lastmod>${currentDate}</lastmod>\n`;
    xml += `    <changefreq>${route.changefreq}</changefreq>\n`;
    xml += `    <priority>${route.priority}</priority>\n`;
    xml += `  </url>\n`;
  }

  // 2. Category Landing Pages
  xml += `\n  <!-- Category Landing Pages -->\n`;
  for (const cat of categorySlugs) {
    const catUrl = `${BASE_URL}/all-products?category=${encodeURIComponent(cat)}`;
    xml += `  <url>\n`;
    xml += `    <loc>${escapeXml(catUrl)}</loc>\n`;
    xml += `    <lastmod>${currentDate}</lastmod>\n`;
    xml += `    <changefreq>daily</changefreq>\n`;
    xml += `    <priority>0.85</priority>\n`;
    xml += `  </url>\n`;
  }

  // 3. Dynamic Products
  xml += `\n  <!-- Handcrafted Product Pages with Image Metadata -->\n`;
  for (const p of products) {
    const slug = slugify(p.name || p.title || p.brand, p.id);
    const prodUrl = `${BASE_URL}/product/${slug}`;
    const primaryImg = p.images?.[0]?.url || p.images?.[0] || p.image || `${BASE_URL}/og-image.jpg`;
    const prodTitle = p.name || p.title || p.brand || "Handcrafted Product";

    xml += `  <url>\n`;
    xml += `    <loc>${escapeXml(prodUrl)}</loc>\n`;
    xml += `    <lastmod>${currentDate}</lastmod>\n`;
    xml += `    <changefreq>weekly</changefreq>\n`;
    xml += `    <priority>0.80</priority>\n`;
    if (primaryImg) {
      xml += `    <image:image>\n`;
      xml += `      <image:loc>${escapeXml(primaryImg)}</image:loc>\n`;
      xml += `      <image:title>${escapeXml(prodTitle)} - BiZhar Heritage</image:title>\n`;
      xml += `      <image:caption>Authentic handcrafted Indian artwork by BiZhar Heritage</image:caption>\n`;
      xml += `    </image:image>\n`;
    }
    xml += `  </url>\n`;
  }

  xml += `</urlset>\n`;

  const publicPath = path.join(__dirname, '..', 'public', 'sitemap.xml');
  fs.writeFileSync(publicPath, xml, 'utf8');
  console.log(`Successfully generated dynamic sitemap at ${publicPath} with ${products.length} products and ${staticRoutes.length + categorySlugs.length} pages!`);
}

generateSitemap();
