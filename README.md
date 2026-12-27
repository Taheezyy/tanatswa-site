# Tanatswa Inc website

A static site: Home, Products and the free Payday Split tool. No build step, no framework: you edit plain files, commit and push.

Live at https://taheezyy.github.io/tanatswa-site/

## Before you share the link

- [x] Share-preview addresses are set in both pages (see step 4).
- [x] Turn on two-factor authentication (2FA) on your GitHub and Payhip accounts.
- [ ] Open the live site on a real iPhone and a real Android phone, and from a link in WhatsApp and Instagram.

IMPORTANT: this repository is **public**, including its history. Never put the kit's `.docx` or `.zip` files (or anything private) in it. Payhip delivers the files; this site only links to Payhip.

## Folder map

- `index.html` - Home page (animated logo, product cards, "Why Tanatswa")
- `products.html` - Products page (jump links, full details and pictures)
- `split.html`, `js/split.js`, `css/split.css` - Payday Split, the free paycheck splitter (the percentages and jar names are at the top of `js/split.js`)
- `portfolio/` - Vaughn's personal portfolio page. The shop pages don't link to it
- `js/home.js`, `js/products.js`, `js/main.js` - build the pages from `config.js` (no need to edit)
- `js/bundles.js` - puts a bundle's products next to it and adds the "Or get all three..." line (no need to edit)
- `js/config.js` - **the file you edit**: prices, links, text, product images
- `js/hero-gpu.js`, `js/gpu/`, `js/vendor/` - the Home page 3D (orbs, card icons). Generated or technical: no need to edit
- `js/buddy.js`, `js/buddy-model.js`, `js/vendor/three/` - Desk Buddy on the Home page (no need to edit). His tips are `buddyTips` in `js/config.js`
- `js/eclipse.js` - the live "Diamond Ring" eclipse on the Home page (no need to edit). The other looks we drafted are kept in `eclipse-drafts/`
- `js/stars.js` - the twinkling stars behind both pages (no need to edit)
- `css/styles.css` - colours and layout (colours are at the top)
- `assets/` - product images (WebP; `-large` copies are for zooming) and the share-preview image
- `favicon.ico`, `favicon.png`, `apple-touch-icon.png` - the site icon
- `.nojekyll` - tells GitHub Pages not to process the files with Jekyll (leave it there)

## 1. Change a price, link or text

1. Open `js/config.js`.
2. Change only the text between the quote marks, for example `price: "Free"` or `price: "AED 25.50"` or `buyUrl: "https://payhip.com/b/vXpc6"`. The price lives only in `config.js` (it is not written in the page descriptions). Links must start with `https://`.
3. `storeUrl` is the Payhip store link used in the footer of both pages. `contactEmail` is the footer email. `instagramUrl`, `tiktokUrl`, `youtubeUrl` and `facebookUrl` are the social links in the footer.
4. Save, then commit and push (see step 3). Refresh the live site after a minute.

If the Products page only shows "See our products on the Payhip store", there is a typo in `config.js` (usually a missing comma or quote mark).

Note: `index.html` and `products.html` also hold the same store link and email as a backup for visitors whose browser blocks JavaScript: the footer of both pages, plus the "See our products" line on both pages. If you ever change them in `config.js`, update those places too (search for `payhip.com/VTANATSWA` and `tanatswainc@gmail.com`).

## 2. Add a new product

1. Put the product pictures in `assets/` (WebP, about 1000 px wide, under 300 KB each). Optional: add a copy at exactly twice the width and height and name it in `zoomSrc`, so the picture stays sharp when a visitor zooms in.
2. In `js/config.js`, inside the `products: [ ... ]` list, copy the whole `{ ... }` block of the existing product.
3. Paste it after the existing block and put a comma `,` between the two blocks.
4. Give it a new unique `id` (lowercase, dashes), then change the name, price, `short` (the one line on the home page card), description, `buyUrl`, list and images. The product shows up on both the home page grid and the Products page automatically.
   Every image needs `alt` text describing what is in the picture, and the real `width` and `height` in pixels.
   Optional: `icon` picks the small 3D icon in the corner of the home page card: `"sheet"` (a document), `"grid"` (a spreadsheet), `"map"` or `"chat"` (a speech bubble). Leave it out for no icon.
   For a bundle, add `bundleOf: ["first-id", "second-id"]` with the ids of the products in it. Those products move to right after the bundle, and each one shows "Or get both for AED ..." with a link to it. The line only shows when the bundle costs less than its products bought one by one, or when they are all free ("Or get both free").
5. The "More products coming soon" card is the `comingSoon` section in the same file. Set it to `null` to hide it.

## 3. Save your changes and publish

To save a change to GitHub, run these in this folder:

```
git add .
git commit -m "Describe what you changed"
git push
```

The site is published with GitHub Pages (**Settings > Pages**: deploy from branch **main**, folder **/ (root)**). Every push to `main` updates the live site after a minute or two.

**Version tags:** in `index.html` and `products.html`, the CSS and script links end in `?v=` plus a date (for example `css/styles.css?v=20261201d`). When you change `css/styles.css` or any file in `js/`, change that date in every page that uses it, so returning visitors' browsers fetch the new file instead of an old saved copy. The 3D files in `js/gpu/` follow the date on the `hero-gpu.js` link automatically.

### Go back to an older version

Every version of the site is kept on GitHub and listed in `VERSIONS.md`. To go back, ask Claude to "restore the site to" that version, or open the pull request that made the change and press **Revert**.

## 4. Share preview image

WhatsApp, Facebook and X need **full web addresses**. They are set for https://taheezyy.github.io/tanatswa-site/. If the site ever moves (new repository name, username or domain), update these three lines in the `<head>` of **both** `index.html` and `products.html`:

- `og:url`
- `og:image`
- `twitter:image`

Then commit and push. Social apps cache previews, so a change may take a while to show.

## Notes

- The site uses the Outfit font, hosted in `assets/fonts/` (licence in `OFL.txt`, keep it there). It covers Latin letters; other alphabets such as Arabic fall back to the device's own font.
- The eclipse uses WebGL, which nearly every browser has; without it a plain CSS eclipse shows. The orbs behind "Why Tanatswa" and the card icons use WebGPU; browsers without it simply don't show them. The card icons only turn when a mouse hovers the card or it has keyboard focus.
- Desk Buddy is a still picture (`assets/buddy.webp`) on phones and tablets. On computers he is live 3D (three.js, WebGL): he follows the mouse, waves on hover, and each click shows the next tip. The 3D files are only downloaded on computers. Without WebGL, or with "reduce motion" on, the picture stays and the tips still work.
- The Home animation respects the visitor's "reduce motion" setting.
- Images were made from the listing artwork. The "What's included" image was edited to remove an unverified delivery claim, and the cover was cropped to remove the app badges. The apps the kit works with are listed in `js/config.js` (`compatibility`).
