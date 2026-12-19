/* =========================================================
   DERMA COMPLEX - SITE DATA
   Edit the text here to change what the pages show.
   Skin types, remedies and products are all built from this file.
   ========================================================= */

const SKIN_TYPES = [
  {
    id: "oily",
    name: "Oily",
    image: "images/skin-oily.jpg",
    short: "Shine by midday, visible pores and a tendency toward breakouts.",
    signs: ["Shiny T-zone and cheeks a few hours after cleansing", "Enlarged or visible pores", "Prone to blackheads and blemishes", "Makeup tends to slide or fade"],
    focus: ["Gentle, low-foam cleansing twice a day", "Lightweight, oil-free hydration (gels)", "Non-comedogenic sunscreen", "Avoid over-washing, which can trigger more oil"],
  },
  {
    id: "dry",
    name: "Dry",
    image: "images/skin-dry.jpg",
    short: "Feels tight, may flake, and drinks up moisturizer quickly.",
    signs: ["Tightness after washing", "Flaky or rough patches", "Fine lines look more visible", "Dull or uneven texture"],
    focus: ["Cream cleansers instead of foaming ones", "Rich moisturizers that lock water in", "Lukewarm, not hot, water", "Hydrating ingredients such as glycerin and ceramides"],
  },
  {
    id: "combination",
    name: "Combination",
    image: "images/skin-combination.jpg",
    short: "Oily through the T-zone, normal or dry on the cheeks.",
    signs: ["Shiny forehead, nose and chin", "Normal or dry cheeks", "Pores larger in the centre of the face", "Different areas react differently to products"],
    focus: ["Balance, not extremes", "Light moisturizer all over, richer on dry areas", "Spot-treat the T-zone only", "Gentle cleanser that doesn't strip"],
  },
  {
    id: "sensitive",
    name: "Sensitive",
    image: "images/skin-sensitive.jpg",
    short: "Reacts easily with redness, stinging or itching.",
    signs: ["Redness or flushing", "Stinging or burning with new products", "Itching or dry patches", "Reacts to fragrance or weather changes"],
    focus: ["Short routines with few ingredients", "Fragrance-free, gentle formulas", "Always patch test first", "Protect the skin barrier"],
  },
  {
    id: "normal",
    name: "Normal",
    image: "images/skin-normal.jpg",
    short: "Balanced, comfortable and rarely reactive.",
    signs: ["Neither very oily nor very dry", "Small, barely visible pores", "Few breakouts or sensitivity", "Even, smooth texture"],
    focus: ["Keep the routine simple and consistent", "Daily sunscreen to maintain skin health", "Light moisturizer", "Introduce new products one at a time"],
  },
];

const REMEDIES = [
  {
    id: "aloe-vera",
    name: "Aloe Vera Gel",
    image: "images/remedy-aloe.svg",
    tagline: "A cooling gel for calming and light hydration.",
    types: ["oily", "combination", "normal", "sensitive"],
    ingredients: ["1 fresh aloe vera leaf (or 100% pure aloe gel)"],
    steps: [
      "Wash the leaf, cut it open and scoop out the clear gel.",
      "Let the yellow sap (aloin) drain away first, as it can irritate skin.",
      "Apply a thin layer to clean skin.",
      "Leave for 15–20 minutes, then rinse with cool water.",
    ],
    benefits: ["Feels cooling and soothing", "Adds lightweight hydration without heaviness", "Gentle option after sun exposure (not for burns that blister)"],
    risks: ["Allergic reactions are possible, especially if you react to plants in the lily family", "The yellow sap can cause redness or itching"],
    longTerm: "Generally well tolerated with regular use. Store-bought gels may contain alcohol or fragrance, so check the label.",
    precautions: ["Patch test for 24–48 hours first", "Do not apply to open wounds or severe burns", "Stop if you notice redness, itching or swelling"],
  },
  {
    id: "oatmeal",
    name: "Oatmeal Soothing Mask",
    image: "images/remedy-oats.svg",
    tagline: "Finely ground oats to comfort dry, itchy skin.",
    types: ["dry", "sensitive", "normal"],
    ingredients: ["2 tbsp plain, finely ground oats", "2–3 tbsp water or milk"],
    steps: [
      "Grind plain oats into a fine powder.",
      "Mix with water or milk into a smooth paste.",
      "Apply to clean skin and relax for 10–15 minutes.",
      "Rinse gently with lukewarm water. Don't scrub.",
    ],
    benefits: ["Helps relieve dryness and itchiness", "Forms a soft protective film", "Very gentle for reactive skin"],
    risks: ["Rare allergy to oats", "Scrubbing with coarse oats can irritate"],
    longTerm: "Safe for occasional regular use. Colloidal oatmeal is a well-known ingredient in skin-soothing products.",
    precautions: ["Use plain oats with no added sugar or flavour", "Patch test first if you have food allergies", "Avoid rubbing the paste in"],
  },
  {
    id: "honey",
    name: "Honey Hydrating Mask",
    image: "images/remedy-honey.svg",
    tagline: "Raw honey draws in moisture and leaves skin soft.",
    types: ["dry", "normal", "combination"],
    ingredients: ["1 tbsp raw or manuka honey"],
    steps: [
      "Start with clean, slightly damp skin.",
      "Spread a thin layer of honey over the face, avoiding the eyes.",
      "Leave for 10–15 minutes.",
      "Rinse with warm water and pat dry.",
    ],
    benefits: ["Humectant: attracts water to the skin", "Mild antibacterial properties", "Leaves skin feeling soft"],
    risks: ["Not suitable if you are allergic to honey, pollen or bee products", "Can feel sticky; may trap dirt if left on too long"],
    longTerm: "Gentle enough for weekly use for most people.",
    precautions: ["Patch test first", "Avoid if you have a known pollen or bee allergy", "Use pure honey, not syrups or blends"],
  },
  {
    id: "rose-water",
    name: "Rose Water Mist",
    image: "images/remedy-rose.svg",
    tagline: "A light, refreshing toner mist.",
    types: ["normal", "combination", "dry"],
    ingredients: ["Pure rose water (no added alcohol or synthetic fragrance)", "A clean spray bottle"],
    steps: [
      "Pour rose water into a clean spray bottle.",
      "Mist over the face after cleansing, with eyes closed.",
      "Pat in gently, then follow with moisturizer.",
      "Keep in the fridge and replace every 1–2 weeks.",
    ],
    benefits: ["Refreshing and lightly hydrating", "Pleasant step between cleansing and moisturizing"],
    risks: ["Fragrance compounds can irritate sensitive skin", "Homemade versions can grow bacteria"],
    longTerm: "Fine for daily use if your skin tolerates it. Replace often.",
    precautions: ["Choose alcohol-free products", "Sensitive skin: patch test and use sparingly", "Discard if it smells off or looks cloudy"],
  },
  {
    id: "green-tea",
    name: "Green Tea Compress",
    image: "images/remedy-tea.svg",
    tagline: "Cooled tea for a calming, antioxidant-rich compress.",
    types: ["oily", "combination", "sensitive", "normal"],
    ingredients: ["1 green tea bag", "1 cup hot water", "A clean cotton pad or soft cloth"],
    steps: [
      "Brew the tea and let it cool completely in the fridge.",
      "Soak a cotton pad or cloth in the cooled tea.",
      "Rest it on the skin for 5–10 minutes.",
      "No need to rinse. Follow with moisturizer.",
    ],
    benefits: ["Cooling and calming", "Contains antioxidants", "Pleasant for puffy-feeling skin"],
    risks: ["Hot tea can burn; always cool it fully", "Rare sensitivity"],
    longTerm: "Gentle enough for frequent use.",
    precautions: ["Use fresh tea each time", "Keep away from the eyes' inner rims", "Patch test if you have sensitive skin"],
  },
  {
    id: "cucumber",
    name: "Cucumber Cooling Slices",
    image: "images/remedy-cucumber.svg",
    tagline: "Chilled slices for a quick, cooling refresh.",
    types: ["oily", "dry", "combination", "sensitive", "normal"],
    ingredients: ["½ chilled cucumber"],
    steps: [
      "Wash and chill the cucumber.",
      "Cut into thin slices.",
      "Rest slices on the skin or closed eyelids for 10 minutes.",
      "Remove and pat the skin dry.",
    ],
    benefits: ["Cooling and refreshing", "Mostly water, so very mild"],
    risks: ["Very low risk; rare allergies"],
    longTerm: "Safe for regular use. Effects are temporary and mainly cooling.",
    precautions: ["Wash the cucumber well", "Use fresh slices each time"],
  },
  {
    id: "yogurt",
    name: "Yogurt Cleansing Mask",
    image: "images/remedy-yogurt.svg",
    tagline: "Plain yogurt for gentle cleansing and softness.",
    types: ["normal", "oily", "combination"],
    ingredients: ["2 tbsp plain, unsweetened yogurt", "Optional: 1 tsp honey"],
    steps: [
      "Mix yogurt (and honey, if using) into a smooth paste.",
      "Apply a thin layer to clean skin.",
      "Leave for 10 minutes.",
      "Rinse with lukewarm water.",
    ],
    benefits: ["Contains lactic acid, a mild exfoliating acid", "Leaves skin feeling smooth and clean"],
    risks: ["Can tingle or irritate sensitive skin", "Not suitable with a dairy allergy"],
    longTerm: "Use no more than once or twice a week to avoid over-exfoliating.",
    precautions: ["Use plain yogurt with no sugar or flavours", "Don't combine with other acids or scrubs on the same day", "Patch test first"],
  },
];

/* ---------------------------------------------------------
   PRODUCTS (Pakistani brands: Asra Derm, Jenpharm, Skin Sciences)
   - url:          the product or brand page on the store (normal link).
   - store:        shown on the button, e.g. "Derma.pk".
   - affiliateUrl: paste YOUR affiliate link here if a store gives you one.
                   When filled, it is used instead of url and is marked
                   rel="sponsored". Leave "" otherwise.
   Check prices, stock and claims on the store before publishing.
   --------------------------------------------------------- */
const PRODUCTS = [
  { name: "Asra Derm Acnof Anti Acne Cleansing Gel", brand: "Asra Derm", category: "Cleanser", types: ["oily", "combination"], image: "images/product-cleanser.svg",
    desc: "A 100 ml cleansing gel with NDGA, oleanolic acid and aloe vera, made for oily, acne-prone skin.",
    store: "Derma.pk", url: "https://derma.pk/collections/asra-derm-pharma", affiliateUrl: "" },
  { name: "Asra Derm Ultimate Skin Moisturizing Cream", brand: "Asra Derm", category: "Moisturizer", types: ["sensitive", "normal", "combination"], image: "images/product-cream.svg",
    desc: "A 100 ml whole-body cream described for sensitive and normal-to-combination skin. Patch test before using it on your face.",
    store: "Derma.pk", url: "https://derma.pk/products/ultimate-skin-moisturizing-and-whitening-cream-100ml", affiliateUrl: "" },
  { name: "Asra Derm Radiant Ultra Sunblock SPF 60", brand: "Asra Derm", category: "Sun Protection", types: ["normal", "oily", "dry", "combination", "sensitive"], image: "images/product-spf.svg",
    desc: "A high-SPF sunblock with UVA and UVB protection. Daily sun protection matters for every skin type.",
    store: "Derma.pk", url: "https://derma.pk/collections/asra-derm-pharma", affiliateUrl: "" },
  { name: "Jenpharm Dermive Oil Free Moisturizer Lotion", brand: "Jenpharm", category: "Moisturizer", types: ["oily", "combination", "normal"], image: "images/product-gel.svg",
    desc: "A lightweight, oil-free 100 ml lotion from a dermatologist-backed Pakistani brand. Good for skin that gets shiny.",
    store: "Highfy", url: "https://highfy.pk/collections/jenpharm", affiliateUrl: "" },
  { name: "Jenpharm Spectra Matt Sunblock", brand: "Jenpharm", category: "Sun Protection", types: ["oily", "combination", "normal"], image: "images/product-spf.svg",
    desc: "A matte-finish sunblock for daily use. Reapply when you are outdoors for long periods.",
    store: "Highfy", url: "https://highfy.pk/collections/jenpharm", affiliateUrl: "" },
  { name: "Jenpharm Maxdif Brightening Moisturizer", brand: "Jenpharm", category: "Moisturizer", types: ["normal", "combination"], image: "images/product-balm.svg",
    desc: "A brightening moisturizer from Jenpharm's range. Brightening products can irritate, so patch test first.",
    store: "Highfy", url: "https://highfy.pk/products/jenpharm-maxdif-brightening-moisturizer", affiliateUrl: "" },
  { name: "Skin Sciences Oily Moisturizer with Ceramides", brand: "Skin Sciences", category: "Moisturizer", types: ["oily", "combination"], image: "images/product-gel.svg",
    desc: "A light moisturizer with ceramides to support the skin barrier without a heavy feel.",
    store: "Skin Sciences", url: "https://skinsciences.com.pk/collections/best-moisturizer-in-pakistan", affiliateUrl: "" },
  { name: "Skin Sciences Intense Moisturizing Cream with Urea", brand: "Skin Sciences", category: "Moisturizer", types: ["dry", "sensitive"], image: "images/product-cream.svg",
    desc: "A richer cream with urea for dry, tight or flaky skin, especially in winter.",
    store: "Skin Sciences", url: "https://skinsciences.com.pk/collections/best-moisturizer-in-pakistan", affiliateUrl: "" },
];

const CONTACT = {
  phone: "+92 331 6650008",
  email: "hello@dermacomplex.com",
};


/* ---------------------------------------------------------
   MONETIZATION SETTINGS
   1) Ads (Google AdSense): after Google approves your site, paste your
      publisher ID and the ad unit IDs below. Until then no ads load.
   2) Affiliate links: paste your tracking link into a product's
      affiliateUrl (see PRODUCTS above).
   3) Set showAdPlaceholders to true to preview where ads will appear.
   --------------------------------------------------------- */
const MONETIZE = {
  adsenseClient: "",            // e.g. "ca-pub-1234567890123456"
  adSlots: { home: "", content: "", products: "" },   // e.g. "1234567890"
  showAdPlaceholders: false,
  disclosure: "Some links on this site may be affiliate links. If you buy through them, Derma Complex may earn a small commission at no extra cost to you."
};
