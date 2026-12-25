/* Home page: builds the product cards from window.TANATSWA (js/config.js).
   Nothing to edit here for normal use. */
(function () {
  "use strict";
  var cfg = window.TANATSWA;
  var root = document.getElementById("home-products");
  if (!root || !cfg) return;

  function safeUrl(u) { return typeof u === "string" && /^https:\/\//i.test(u) ? u : null; }
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  var shown = 0;
  (Array.isArray(cfg.products) ? cfg.products : []).forEach(function (p, i) {
    try {
      var details = "products.html" + (p.id ? "#" + p.id : "");
      var card = el("article", "tile");
      card.setAttribute("aria-labelledby", "tile-" + i);

      var img0 = Array.isArray(p.images) && p.images[0];
      if (img0) {
        var pic = el("a", "tile__image");
        pic.href = details;
        pic.tabIndex = -1;                       // the title link below is the keyboard stop
        pic.setAttribute("aria-hidden", "true");
        var img = el("img");
        img.src = img0.src; img.alt = "";
        if (img0.width) img.width = img0.width;
        if (img0.height) img.height = img0.height;
        img.loading = "lazy";
        pic.appendChild(img);
        // Spot for the small 3D icon (drawn by js/hero-gpu.js; stays hidden without WebGPU).
        if (p.icon === "sheet" || p.icon === "grid" || p.icon === "map" || p.icon === "chat") {
          var icon = el("canvas", "tile__icon");
          icon.setAttribute("data-icon", p.icon);
          icon.setAttribute("aria-hidden", "true");
          pic.appendChild(icon);
        }
        card.appendChild(pic);
      }

      var body = el("div", "tile__body");
      var top = el("div", "tile__top");
      var h = el("h3", "tile__name");
      h.id = "tile-" + i;
      var link = el("a", "", p.name || "Product");
      link.href = details;
      h.appendChild(link);
      top.appendChild(h);
      if (p.price) top.appendChild(el("span", "tile__price" + (/free/i.test(p.price) ? " tile__price--free" : ""), p.price));
      body.appendChild(top);
      if (p.short || p.description) body.appendChild(el("p", "tile__text", p.short || p.description));

      if (p.bundle) {                            // set by js/bundles.js
        var offer = el("a", "offer", p.bundle.text);
        offer.href = "products.html#" + p.bundle.id;
        offer.setAttribute("aria-label", p.bundle.text + ": " + p.bundle.name);
        body.appendChild(offer);
      }

      var actions = el("div", "tile__actions");
      var buy = el("a", "btn btn--small", p.buyLabel || "Buy");
      buy.href = safeUrl(p.buyUrl) || safeUrl(cfg.storeUrl) || "https://payhip.com/VTANATSWA";
      buy.target = "_blank";
      buy.rel = "noopener";
      buy.setAttribute("aria-label", (p.buyLabel || "Buy") + ": " + (p.name || "product") + " (opens Payhip in a new tab)");
      var more = el("a", "btn btn--ghost btn--small", "Details");
      more.href = details;
      more.setAttribute("aria-label", "Details: " + (p.name || "product"));
      actions.appendChild(buy);
      actions.appendChild(more);
      body.appendChild(actions);

      card.appendChild(body);
      root.appendChild(card);
      shown++;
    } catch (e) {
      console.error("config.js: product #" + (i + 1) + " could not be shown:", e);
    }
  });
  var fallback = root.querySelector(".products-fallback");
  if (shown && fallback) fallback.parentNode.removeChild(fallback);
})();
