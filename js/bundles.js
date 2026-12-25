/* Bundles: a product in js/config.js with a `bundleOf` list (the ids of the products in it)
   gets those products placed straight after it, and each of them gets the line
   "Or get all three for AED 45", or "Or get all three free" when they
   are all free. The words and price are worked out from config.js.
   Nothing to edit here for normal use. */
(function () {
  "use strict";
  var cfg = window.TANATSWA;
  if (!cfg || !Array.isArray(cfg.products)) return;

  // "AED 25.50" -> 25.5 (NaN when there is no number, such as "Free")
  function amount(p) { return parseFloat(String(p.price).replace(/[^\d.]/g, "")); }

  cfg.products.filter(function (p) { return p && Array.isArray(p.bundleOf); }).forEach(function (bundle) {
    var parts = bundle.bundleOf.map(function (id) {
      var part = cfg.products.find(function (p) { return p && p.id === id; });
      if (!part) console.warn("config.js: " + bundle.id + " has an unknown id in bundleOf:", id);
      return part;
    }).filter(function (part) { return part && part !== bundle && !part.bundle; });

    // One product missing or already in another bundle: "all three" would be wrong, so change nothing.
    if (parts.length < 2 || parts.length !== bundle.bundleOf.length) return;

    cfg.products = cfg.products.filter(function (p) { return parts.indexOf(p) < 0; });
    cfg.products.splice.apply(cfg.products, [cfg.products.indexOf(bundle) + 1, 0].concat(parts));

    var allFree = [bundle].concat(parts).every(function (p) { return /^free$/i.test(p.price); });

    // Only promise a deal when the bundle really is cheaper.
    var separately = parts.reduce(function (sum, p) { return sum + amount(p); }, 0);
    if (!allFree && !(amount(bundle) < separately)) {
      console.warn("config.js: " + bundle.id + " is not cheaper than its products, so its offer line is hidden.");
      return;
    }
    var count = { 2: "both", 3: "all three", 4: "all four", 5: "all five" }[parts.length] || "all " + parts.length;
    parts.forEach(function (p) {
      p.bundle = { id: bundle.id, name: bundle.name, text: "Or get " + count + (allFree ? " free" : " for " + bundle.price) };
    });
  });
})();
