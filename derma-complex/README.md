# Derma Complex: HTML, CSS & JavaScript version

A rebuild of the Derma Complex Wix site as a plain website. It has no Wix, no frameworks and no build step.

## How to open it
Unzip the folder and double-click **index.html**. It opens in your browser. Everything works offline except the Google Fonts, which need internet.

## Files
```
index.html               Home
skin-types.html          Skin types + 4-question skin type quiz
remedies.html            Remedy library with skin-type filter
remedy.html              One remedy guide (remedy.html?id=honey, ?id=aloe-vera, ...)
skin-care-tips.html      7 skincare tips
related-products.html    Product picks with skin-type filter
about-safety.html        About & safety guidelines
faqs.html                FAQs (click to open)
contact.html             Contact details + form
css/style.css            All styling (colours and fonts at the top in :root)
js/data.js               Skin types, remedies, products, contact details  <- edit content here
js/main.js               Menu, footer, filters, quiz, remedy pages, form
images/                  Your skin type photos, hero photo and logo
downloads/               Patch test checklist PDF
```

## Common edits
- **Change colours:** edit the variables at the top of `css/style.css` (e.g. `--rose`).
- **Add or edit a remedy, product or skin type:** edit `js/data.js`. Cards and remedy pages update automatically.
- **Add product links:** in `js/data.js`, replace `url: "#"` with the real shop link.
- **Social links:** edit `SOCIAL_LINKS` at the top of `js/main.js`. Icons with url `"#"` are hidden until you add a real link.
- **Menu:** edit `NAV_LINKS` at the top of `js/main.js`. The header and footer are shared by every page.
- **Change photos:** replace the files in `images/` (same names) or edit the file names in `js/data.js` and the HTML.
- **Remedy and product images** are still simple illustrations (`remedy-*.svg`, `product-*.svg`). Swap in real photos when you have them.

## Contact form
The form checks the fields and shows a thank-you message, but no server is connected, so messages aren't sent anywhere yet.
To receive messages, sign up for a free form service such as Formspree, then:
1. In `contact.html`, add `action="https://formspree.io/f/YOUR_ID" method="POST"` to the `<form>` tag.
2. In `js/main.js`, in `setupContactForm`, replace the thank-you lines with `form.submit();`.

## Publishing online (free)
Upload the whole folder to **GitHub Pages**, **Netlify** (drag and drop the folder at app.netlify.com/drop) or **Vercel**.

## Products (Asra Derm, Jenpharm, Skin Sciences)
`js/data.js` has 8 product picks. Each one links to a normal store page (Derma.pk, Highfy or skinsciences.com.pk).
To earn commission, join an affiliate program that the store or brand offers, then paste your tracking link into that product's `affiliateUrl: ""`.
The link is then used instead of `url` and is marked `rel="sponsored"`. Keep the affiliate disclosure on `related-products.html`.
Check each product, price and claim on the store before publishing.

## Earning from the site
- **Affiliate links:** paste your tracking link into a product's `affiliateUrl` in `js/data.js`. Partner picks appear on Home, Remedies, Tips, each Skin Type, each remedy page, and Related Products.
- **Ads (Google AdSense):** apply at adsense.google.com with your live site. After approval, paste your publisher ID into `MONETIZE.adsenseClient` and your ad unit IDs into `MONETIZE.adSlots` in `js/data.js`. Until then no ads load.
- **Preview ad spots:** set `MONETIZE.showAdPlaceholders` to `true`, then back to `false` before going live.
- **Sponsored features:** the Contact page has a "Partner with Derma Complex" section. Label paid content clearly.
- **Disclosure:** keep the "How Derma Complex earns" section on About & Safety. AdSense also expects a privacy policy page, and you may need a cookie consent banner for visitors in some regions.
