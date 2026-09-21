// BiZhar Heritage — AI Chatbot Client Service
// Integrates with Supabase Edge Function (/ai-chat) and existing product catalog

const AI_CHAT_EDGE_URL = process.env.REACT_APP_AI_CHAT_API_URL || "https://yqtycmoqnkgdppjjukad.supabase.co/functions/v1/ai-chat";
const LIST_PRODUCTS_URL = "https://yqtycmoqnkgdppjjukad.supabase.co/functions/v1/list-products";

// Client-side cache for product catalog fallback
let cachedProducts = null;
let lastCatalogFetch = 0;

async function getLiveProducts() {
  const now = Date.now();
  if (cachedProducts && now - lastCatalogFetch < 10 * 60 * 1000) {
    return cachedProducts;
  }
  try {
    const res = await fetch(LIST_PRODUCTS_URL);
    if (!res.ok) throw new Error("Catalog fetch failed");
    const data = await res.json();
    const rawList = Array.isArray(data) ? data : (data.products || []);
    cachedProducts = rawList.filter(p => p && p.id && p.category?.name !== "कृष्णमयी");
    lastCatalogFetch = now;
    return cachedProducts;
  } catch (e) {
    console.warn("Could not fetch live catalog for fallback:", e);
    return cachedProducts || [];
  }
}

// Client-side smart multilingual query processor for offline / fallback scenarios
export async function fallbackLocalAI(userQuery, context = {}, conversationHistory = []) {
  const products = await getLiveProducts();
  const q = userQuery.toLowerCase().trim();

  // Extract budget
  let maxBudget = null;
  const underMatch = q.match(/(?:under|below|within|less than|max|budget of|around|upto|up to|ke andar|ke under|tak|lopu|moddhe|aath)\s*(?:rs\.?|inr|₹|rupaye|rupee)?\s*(\d+k?)/i) ||
                     q.match(/(?:rs\.?|inr|₹)\s*(\d+k?)|(\d+k?)\s*(?:rupees|rupaye|taka|rs|inr|rupya)/i);
  if (underMatch) {
    let raw = underMatch[1] || underMatch[2];
    if (raw.endsWith("k")) maxBudget = parseFloat(raw) * 1000;
    else maxBudget = parseFloat(raw);
  }

  // Filter products by budget if specified
  let matched = products;
  if (maxBudget && maxBudget > 0) {
    matched = matched.filter(p => {
      const price = p.sell_price || p.original_price || 0;
      return price <= maxBudget;
    });
  }

  // Multilingual Intent Detection
  const isBhojpuri = /chahi|dekhawa|hamra|baani|raua/i.test(q);
  const isHindi = /[\u0900-\u097F]/.test(userQuery) || /kuch|chahiye|dikhao|batao|kripya|namaste/i.test(q);
  const isBengali = /[\u0980-\u09FF]/.test(userQuery) || /dorkar|dekhan|upohar/i.test(q);

  let replyText = "";
  let suggested = [];

  if (q.includes("madhubani") || q.includes("mithila") || q.includes("मधुबनी") || q.includes("মধুবাণী")) {
    matched = matched.filter(p => {
      const str = `${p.name} ${p.description} ${p.sub_category?.name}`.toLowerCase();
      return str.includes("madhubani") || str.includes("mithila");
    });
    if (isBhojpuri) {
      replyText = "मधुबनी कला बिहार के शान ह। मास्टर कारीगरन द्वारा हाथ से बनावल ई ख़ूबसूरत पेंटिंग आ कलाकृतियन के देखीं:";
      suggested = ["₹1500 के अंदर", "मधुबनी साड़ी", "दीवार सजावट", "झोला आ बैग"];
    } else if (isHindi) {
      replyText = "मधुबनी (मिथिला) कला बिहार की विश्व-प्रसिद्ध धरोहर है। हमारे मास्टर कलाकारों द्वारा हाथ से बनाए गए यह प्रामाणिक उत्पाद देखिए:";
      suggested = ["₹1,500 के अंदर", "मधुबनी साड़ियाँ", "दीवार पेंटिंग्स", "उपहार"];
    } else if (isBengali) {
      replyText = "মধুবাণী লোকশিল্প বিহারের একটি ঐতিহ্যবাহী শিল্প। এখানে শিল্পীদের হাতে আঁকা খাঁটি সংগ্রহ রয়েছে:";
      suggested = ["₹1,500 এর নিচে", "মধুবাণী শাড়ি", "ওয়াল আর্ট", "উপহার"];
    } else {
      replyText = "Madhubani (Mithila) art is a world-renowned Bihar folk tradition celebrating nature, deities, and sacred geometry. Here are authentic hand-painted pieces created by master artisans:";
      suggested = ["Under ₹1,500", "Madhubani Sarees", "Wall Décor & Art", "Tote Bags"];
    }
  } else if (q.includes("saree") || q.includes("sari") || q.includes("साड़ी") || q.includes("শাড়ি") || q.includes("చీర")) {
    matched = matched.filter(p => {
      const str = `${p.name} ${p.sub_category?.name}`.toLowerCase();
      return str.includes("saree") || str.includes("sari");
    });
    if (isHindi || isBhojpuri) {
      replyText = "हमारी हस्तनिर्मित साड़ियों में पारंपरिक मधुबनी पेंटिंग और बिहार के कारीगरों की बारीक कारीगरी है:";
      suggested = ["मधुबनी साड़ियाँ", "दुपट्टे", "₹3,000 के अंदर", "गिफ्ट ऑप्शंस"];
    } else {
      replyText = "Our handcrafted sarees feature exquisite hand-painted motifs and traditional hand embroidery from Bihar's master weavers:";
      suggested = ["Madhubani Sarees", "Dupattas", "Under ₹3,000", "Gift Ideas"];
    }
  } else if (q.includes("gift") || q.includes("wedding") || q.includes("anniversary") || q.includes("birthday") || q.includes("uphar") || q.includes("tohfa") || q.includes("उपहार") || q.includes("तोहफा") || q.includes("shaadi") || q.includes("biyah")) {
    if (isBhojpuri) {
      replyText = maxBudget
        ? `रउआ खातिर ₹${maxBudget.toLocaleString('en-IN')} के बजट में ई सुंदर उपहार उपलब्ध बा:`
        : "पारंपरिक हस्तशिल्प उपहार खातिर सबसे बढ़िया होला। ई देखल जाव:";
      suggested = ["₹1,000 के अंदर", "₹2,500 के अंदर", "घर सजावट", "पेंटिंग्स"];
    } else if (isHindi) {
      replyText = maxBudget
        ? `आपके ₹${maxBudget.toLocaleString('en-IN')} के बजट में सबसे बेहतरीन हस्तनिर्मित उपहार यहाँ उपलब्ध हैं:`
        : "हस्तशिल्प उत्पाद किसी भी ख़ास मौके के लिए यादगार उपहार होते हैं। यहाँ हमारी सबसे लोकप्रिय कृतियाँ हैं:";
      suggested = ["₹1,000 के अंदर", "₹2,500 के अंदर", "होम डेकोर गिफ्ट्स", "वॉल आर्ट"];
    } else {
      replyText = maxBudget
        ? `Here are curated handcrafted gift options within your budget of ₹${maxBudget.toLocaleString('en-IN')}:`
        : "Handcrafted heritage items make meaningful, timeless gifts. Here are our most beloved pieces:";
      suggested = ["Under ₹1,000", "Under ₹2,500", "Home Décor Gifts", "Wall Art"];
    }
  } else if (q.includes("decor") || q.includes("home") || q.includes("wall") || q.includes("sajawat") || q.includes("सजावट") || q.includes("घर")) {
    matched = matched.filter(p => {
      const str = `${p.name} ${p.description} ${p.sub_category?.name} ${p.category?.name}`.toLowerCase();
      return str.includes("decor") || str.includes("painting") || str.includes("wall") || str.includes("art") || str.includes("canvas");
    });
    if (isHindi || isBhojpuri) {
      replyText = "अपने घर और बैठक को बिहार की पारंपरिक कला और हस्तनिर्मित वॉल आर्ट से सजाइए:";
      suggested = ["पेंटिंग्स व कैनवस", "वॉल क्लॉक", "₹2,000 के अंदर", "फेस्टिवल डेकोर"];
    } else {
      replyText = "Elevate your home with authentic Bihar craftsmanship — from hand-painted wall art to handcrafted lifestyle accents:";
      suggested = ["Paintings & Canvas", "Madhubani Clocks", "Under ₹2,000", "Festival Décor"];
    }
  } else if (q.includes("bihar") || q.includes("heritage") || q.includes("handicraft") || q.includes("craft") || q.includes("बिहार") || q.includes("हस्तशिल्प")) {
    if (isHindi || isBhojpuri) {
      replyText = "बिझार हेरिटेज बिहार की अमर कलाकृतियों — मधुबनी चित्रकला, सुजनी, सिक्की व हस्तकरघा वस्त्रों का संगम है। देखिए हमारे ख़ास उत्पाद:";
      suggested = ["मधुबनी कला", "हस्तनिर्मित परिधान", "गिफ्टिंग संग्रह", "₹1,500 के अंदर"];
    } else {
      replyText = "BiZhar Heritage celebrates the timeless craftsmanship of Bihar — including Madhubani painting, Sujani embroidery, Sikki craft, and hand-loomed textiles. Discover these authentic creations:";
      suggested = ["Madhubani Art", "Handmade Wear", "Gifting Collection", "Under ₹1,500"];
    }
  } else if (maxBudget) {
    if (isHindi || isBhojpuri) {
      replyText = `मुझे आपके ₹${maxBudget.toLocaleString('en-IN')} के बजट में यह प्रामाणिक हस्तशिल्प उत्पाद मिले हैं:`;
      suggested = ["₹500 के अंदर", "₹1,000 के अंदर", "मधुबनी आर्ट", "हस्तनिर्मित बैग"];
    } else {
      replyText = `I found these beautiful genuine handcrafted pieces under ₹${maxBudget.toLocaleString('en-IN')}:`;
      suggested = ["Under ₹500", "Under ₹1,000", "Madhubani Art", "Handmade Bags"];
    }
  } else {
    // General search matching words
    const words = q.split(/\s+/).filter(w => w.length > 2 && !["show", "need", "want", "find", "good", "best", "some", "the", "kuch", "chahiye", "dikhao", "dorkar"].includes(w));
    if (words.length > 0) {
      matched = matched.filter(p => {
        const str = `${p.name} ${p.description} ${p.category?.name} ${p.sub_category?.name}`.toLowerCase();
        return words.some(w => str.includes(w));
      });
    }
    replyText = matched.length > 0
      ? "Here are genuine handcrafted items from BiZhar Heritage that match what you're looking for:"
      : "I couldn't find an exact match for that query, but here are some of our most popular authentic Bihar heritage creations:";
    suggested = ["Explore Bihar Heritage", "Shop by Budget", "Madhubani Art", "Gifts"];
  }

  // Fallback to top products if zero matched
  if (matched.length === 0) {
    matched = products.slice(0, 6);
  }

  return {
    success: true,
    message: replyText,
    products: matched.slice(0, 6),
    suggestedActions: suggested.length > 0 ? suggested : ["Find a Gift", "Under ₹2,000", "Madhubani Art", "Home Décor"],
    metadata: {
      intent: maxBudget ? "BUDGET_SEARCH" : "PRODUCT_SEARCH",
      budget: maxBudget,
      isLocalFallback: true
    }
  };
}

/**
 * Main AI Chat Request Sender
 * @param {Object} params - { message, conversationId, context, history }
 */
export async function sendAIChatMessage({ message, conversationId, context = {}, history = [] }) {
  if (!message || typeof message !== "string") {
    throw new Error("Message string is required");
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000); // 12-second timeout

    const response = await fetch(AI_CHAT_EDGE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message,
        conversationId,
        context,
        history
      }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (response.ok) {
      const data = await response.json();
      if (data && data.success && Array.isArray(data.products)) {
        return data;
      }
    }

    // If Edge Function returned error or non-200, use robust client fallback
    console.info("Edge function response unavailable or incomplete. Activating local AI engine.");
    return await fallbackLocalAI(message, context, history);

  } catch (err) {
    console.warn("AI Chat request failed, using intelligent local catalog fallback:", err.message);
    return await fallbackLocalAI(message, context, history);
  }
}
