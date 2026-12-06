/*
  Crea8it — shared site shell (nav + footer)
  ------------------------------------------
  Every page holds <div id="site-nav"></div> and <div id="site-footer"></div>.
  This block builds them, so a nav/footer change is made ONCE, here.
*/
(function () {
    "use strict";

    var LAB_URL   = "https://lab.crea8it.com/";
    var COMMUNITY = "https://chat.whatsapp.com/Gbm13AqaNSt24MAxszzkcB";

    // [href, label, icon]  — items with a #hash are never marked "active"
    var NAV = [
        ["/",                        "Home",           "icon-home"],
        ["about.html",               "About",          "icon-pin"],
        ["programs.html",            "Programs",       "icon-rocket"],
        ["resources.html",           "Resources",      "icon-book-open"],
        ["sponsors.html",            "Sponsors",       "icon-toolbox"],
        ["impact.html",              "Impact",         "icon-trophy"],
        ["/#submit-request",         "Submit Request", "icon-send"]
    ];

    // Shared footer: only published routes and active contact channels are linked.
    // Switch to branded email/social accounts once they are operational.
    var SUPPORT_EMAIL = "Crea8it@gmail.com";
    var FOOTER = [
        ["Explore", [["about.html","About Us"],["programs.html","Programs"],["resources.html","Resources"],["impact.html","Impact"],["sponsors.html","Sponsors & Partners"]]],
        ["Get Involved", [["run-a-cohort.html","Run a Cohort"],["sponsors.html#become-a-partner","Become a Sponsor"],["sponsors.html#become-a-partner","Partner With Us"]]],
        ["Community & Support", [[LAB_URL,"Crea8it Lab",true],[COMMUNITY,"Join Community",true],["mailto:"+SUPPORT_EMAIL+"?subject=Crea8it%20Support%20Enquiry","Contact Support"]]],
        ["Legal & Help", [["faqs.html","FAQs"],["terms.html","Terms of Service"],["privacy.html","Privacy & Cookies"],["organisation-terms.html","Organisation Terms"]]]
    ];

    // Preserve the founder's public X and LinkedIn links alongside support channels.
    var SOCIALS = `<div class="footer-socials" aria-label="Contact and social links">
        <a href="mailto:${SUPPORT_EMAIL}?subject=Crea8it%20Enquiry" aria-label="Email Crea8it" title="Email Crea8it"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/></svg></a>
        <a href="${COMMUNITY}" target="_blank" rel="noopener noreferrer" aria-label="Crea8it WhatsApp community" title="Join our community"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.5a8 8 0 0 1-11.6 7.1L3 20l1.4-5.3A8 8 0 1 1 20 11.5Z"/><path d="M9 8.5c.4 2.5 2 4.1 4.5 5l1.3-1 1.7 1.7c-.5 1.4-1.5 2-3 1.5-3.5-1-5.7-3.2-6.4-6.2C6.6 8 7.2 7 8.3 6.5L9 8.5Z"/></svg></a>
        <a class="footer-social-brand" href="https://twitter.com/abdul_git07" target="_blank" rel="noopener noreferrer" aria-label="Founder on X" title="Founder on X"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.262 5.636 5.901-5.636Zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
        <a class="footer-social-brand" href="https://linkedin.com/company/crea8it-studio/" target="_blank" rel="noopener noreferrer" aria-label="Founder on LinkedIn" title="Founder on LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></a>
    </div>`;

    function pageKey() {
        var p = location.pathname.split("/").pop() || "index";
        return p.replace(/\.html$/, "");
    }
    function hrefKey(h) { return h.split("#")[0].replace(/^\//, "").replace(/\.html$/, "") || "index"; }
    function isActive(h) {
        return h.indexOf("#") === -1 && h.indexOf("http") !== 0 && hrefKey(h) === pageKey();
    }

    function navHTML() {
        // Landing page only: the hero carries the brand, so the top-left logo is omitted there.
        var noLogo = pageKey() === "index";
        var logo = noLogo ? "" :
              '<a href="/" class="logo-block" style="text-decoration:none;cursor:pointer;">' +
                '<div class="logo">Crea8it Studio</div><div class="logo-sub"></div></a>';
        var links = NAV.map(function (n) {
            var cls = isActive(n[0]) ? ' class="active" aria-current="page"' : "";
            return '<a href="' + n[0] + '"' + cls + '>' + n[1] +
                   '<svg class="icon icon-trail"><use href="#' + n[2] + '"/></svg></a>';
        }).join("");
        return '<nav aria-label="Main"' + (noLogo ? ' class="nav-compact"' : '') + '>' +
            '<div class="container nav-wrapper' + (noLogo ? ' nav-no-logo' : '') + '">' +
              logo +
              '<button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links">' +
                '<span></span><span></span><span></span></button>' +
              '<div class="nav-links" id="nav-links">' + links +
                '<a href="' + LAB_URL + '" class="nav-lab">Enter Lab' +
                '<svg class="icon icon-trail"><use href="#icon-terminal"/></svg></a>' +
              '</div>' +
            '</div></nav>';
    }

    function footerHTML() {
        var cols = FOOTER.map(function (c) {
            var items = c[1].map(function (l) {
                var cls = isActive(l[0]) ? ' class="active" aria-current="page"' : "";
                var ext = l[2] ? ' target="_blank" rel="noopener noreferrer"' : "";
                return '<a href="' + l[0] + '"' + cls + ext + '>' + l[1] + '</a>';
            }).join("");
            return '<div class="footer-links-col"><h2 class="footer-links-heading">' + c[0] +
                   '</h2><nav aria-label="' + c[0] + '" class="footer-links">' + items + '</nav></div>';
        }).join("");
        return '<footer class="crea8it-footer"><div class="container footer-inner">' +
            '<div class="footer-top"><div class="footer-identity">' +
                '<a href="/" class="footer-logo">Crea8it Studio <span aria-hidden="true">✳</span></a>' +
                '<p class="footer-tagline">Build. Learn. Launch.</p>' +
                '<p class="footer-mission">Practical learning, real projects, and a community of builders making useful things.</p>' +
              '</div><div class="footer-columns">' + cols + '</div></div>' +
            '<div class="footer-bottom"><p class="footer-copy">© ' + new Date().getFullYear() + ' Crea8it Studio · Built for builders.</p>' + SOCIALS + '</div>' +
            '</div></footer>';
    }

    function wireToggle() {
        var nav = document.querySelector("nav[aria-label='Main']");
        if (!nav) return;
        var btn = nav.querySelector(".nav-toggle");
        var panel = nav.querySelector(".nav-links");
        function setOpen(open) {
            panel.classList.toggle("open", open);
            btn.setAttribute("aria-expanded", open ? "true" : "false");
            btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        }
        btn.addEventListener("click", function (e) {
            e.stopPropagation();
            setOpen(!panel.classList.contains("open"));
        });
        panel.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
        document.addEventListener("click", function (e) { if (!nav.contains(e.target)) setOpen(false); });
        document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
        window.addEventListener("resize", function () { if (window.innerWidth > 768) setOpen(false); });
    }

    // "Home" icon isn't in the per-page sprite, so add it once here
    function addHomeIcon() {
        if (document.getElementById("icon-home")) return;
        var s = document.createElement("div");
        s.innerHTML = '<svg style="display:none" aria-hidden="true"><symbol id="icon-home" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></symbol></svg>';
        document.body.insertBefore(s.firstChild, document.body.firstChild);
    }

    function mount() {
        addHomeIcon();
        var n = document.getElementById("site-nav");
        var f = document.getElementById("site-footer");
        if (n) n.outerHTML = navHTML();      // outerHTML (not innerHTML) keeps nav a direct child,
        if (f) f.outerHTML = footerHTML();   // so position:sticky still works
        wireToggle();
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
    else mount();
})();

/*
  Crea8it — shared render functions
  ----------------------------------
  Reads from assets/js/site-data.js and paints cards into whichever
  container is on the current page. Load site-data.js BEFORE this file.
*/

function programDetailsHTML(p) {
    if (!p.covers || !p.covers.length) return "";
    const who = p.audience ? `<p class="cd-label">Program Structure</p><p>${p.audience}</p>` : "";
    const items = p.covers.map(c => `<li>${c}</li>`).join("");
    return `
        <details class="card-details">
            <summary>What's inside</summary>
            <div class="card-details-body">
                ${who}
                <p class="cd-label">What it Covers</p>
                <ul>${items}</ul>
            </div>
        </details>`;
}

function programCardHTML(p) {
    const iconSpan = p.icon ? `<svg class="icon icon-lead"><use href="#${p.icon}"/></svg>` : "";
    const priceInner = p.priceLabel || "Coming Soon";
    const groups = p.for || [];
    const labels = { learners: "Learners", builders: "Builders", organisations: "Organisations" };
    const forLabel = groups.map(g => labels[g] || g).join(" · ");
    const alt = (p.proposalLink && groups.indexOf("organisations") !== -1)
        ? `<a class="card-alt" href="${p.proposalLink}" target="_blank" rel="noopener">Training a team? Request a proposal →</a>` : "";
    return `
<div class="card index-card tilt-card ${p.rot || ""}" data-for="${groups.join(" ")}">
    <div class="pin"></div>
    <div class="card-photo">
        <img src="${p.img}" alt="${p.title}">
    </div>
    <div class="card-body">
        <div class="card-meta"><span class="card-tag ${p.tagClass}">${iconSpan}${p.tag}</span>${forLabel ? `<span class="card-for">${forLabel}</span>` : ""}</div>
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        ${programDetailsHTML(p)}
        <div class="card-footer">
            <div class="price program-price">${priceInner}</div>
            <a href="${p.ctaLink}" class="btn-buy" target="_blank" rel="noopener">${p.ctaText}</a>
        </div>
        ${alt}
    </div>
</div>`;
}

function resourceCardHTML(r) {
    const iconSpan = r.icon ? `<svg class="icon icon-lead"><use href="#${r.icon}"/></svg>` : "";
    return `
<div class="card index-card tilt-card ${r.rot || ""}">
    <div class="pin"></div>
    <div class="price-sticker" style="${r.stickerStyle || ""}">${r.priceSticker}</div>
    <div class="card-photo playbook-photo">
        <img src="${r.img}" alt="${r.title} cover">
    </div>
    <div class="card-body">
        <span class="card-tag ${r.tagClass}">${iconSpan}${r.tag}</span>
        <h3>${r.title}</h3>
        <p>${r.description}</p>
        <div class="card-footer">
            <div class="price">${r.priceLabel}</div>
            <a href="${r.ctaLink}" class="btn-buy">${r.ctaText}</a>
        </div>
    </div>
</div>`;
}

function quoteCardHTML(t, rot) {
    return `
<div class="card index-card tilt-card quote-card ${rot || ""}">
    <div class="pin"></div>
    <div class="card-body">
        <span class="quote-mark">"</span>
        <p class="quote-text">${t.quote}</p>
        <div class="quote-who"><strong>${t.name || "Anonymous"}</strong>${t.role ? " — " + t.role : ""}</div>
    </div>
</div>`;
}

function renderList(containerId, items, cardFn, limit) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const list = limit ? items.slice(0, limit) : items;
    el.innerHTML = list.map(cardFn).join("\n");
}

function renderPrograms(containerId, limit) {
    renderList(containerId, PROGRAMS, programCardHTML, limit);
}

// Audience filter for the programs page: chips (All / Learners / Builders / Organisations) + #hash deep links
function initProgramFilter(chipsId, gridId) {
    const chipsEl = document.getElementById(chipsId), grid = document.getElementById(gridId);
    if (!chipsEl || !grid) return;
    const groups = [["all", "All"], ["learners", "Learners"], ["builders", "Builders"], ["organisations", "Organisations"]];
    const cards = [].slice.call(grid.children);
    const count = key => key === "all" ? cards.length
        : cards.filter(c => (c.getAttribute("data-for") || "").split(" ").indexOf(key) !== -1).length;
    chipsEl.innerHTML = groups.map(g =>
        `<button type="button" class="pf-chip" data-key="${g[0]}" aria-pressed="false">${g[1]} <span>${count(g[0])}</span></button>`).join("");
    const chips = [].slice.call(chipsEl.querySelectorAll(".pf-chip"));
    function apply(key, updateHash) {
        if (!groups.some(g => g[0] === key)) key = "all";
        chips.forEach(c => c.setAttribute("aria-pressed", c.getAttribute("data-key") === key ? "true" : "false"));
        cards.forEach(c => {
            const show = key === "all" || (c.getAttribute("data-for") || "").split(" ").indexOf(key) !== -1;
            c.hidden = !show;
            c.style.display = show ? "" : "none"; // inline too, so filtering never depends on the stylesheet's .card display rule
        });
        if (updateHash) {
            if (key === "all") history.replaceState(null, "", location.pathname + location.search);
            else history.replaceState(null, "", "#" + key);
        }
    }
    chips.forEach(c => c.addEventListener("click", () => apply(c.getAttribute("data-key"), true)));
    window.addEventListener("hashchange", () => apply(location.hash.slice(1), false));
    apply(location.hash.slice(1), false);
}

function renderResources(containerId, limit) {
    renderList(containerId, RESOURCES, resourceCardHTML, limit);
}

function renderQuoteTestimonials(containerId, limit, sectionIdToHideIfEmpty) {
    const quotes = TESTIMONIALS.filter(t => t.type === "quote");
    const rots = ["rot--1", "rot--2", "rot--3", "rot--4", "rot--5"];
    const el = document.getElementById(containerId);
    if (!el) return;

    if (!quotes.length && sectionIdToHideIfEmpty) {
        const section = document.getElementById(sectionIdToHideIfEmpty);
        if (section) section.style.display = "none";
        return;
    }

    const list = limit ? quotes.slice(0, limit) : quotes;
    el.innerHTML = list.map((t, i) => quoteCardHTML(t, rots[i % rots.length])).join("\n");
}

/* Builds the polaroid carousel slides/dots from photo-type testimonials,
   then wires up the same drag/swipe behaviour as before. */
function renderPhotoCarousel(wrapSelector) {
    const wrap = document.querySelector(wrapSelector);
    if (!wrap) return;
    const photos = TESTIMONIALS.filter(t => t.type === "photo");
    if (!photos.length) { wrap.style.display = "none"; return; }

    const track = wrap.querySelector(".carousel-track");
    const dotsWrap = wrap.querySelector(".carousel-dots");

    track.innerHTML = photos.map(t => `
<div class="carousel-slide">
    <div class="polaroid testimonial-polaroid">
        <div class="tape tc"></div>
        <img src="${t.img}" alt="${t.alt || ""}">
        <figcaption class="hand">${t.caption || ""}</figcaption>
    </div>
</div>`).join("\n");

    dotsWrap.innerHTML = photos.map((_, i) => `<span class="dot${i === 0 ? " active" : ""}"></span>`).join("\n");

    initCarousel(wrap);
}

function initCarousel(wrap) {
    const track = wrap.querySelector(".carousel-track");
    const slides = wrap.querySelectorAll(".carousel-slide");
    const dots = wrap.querySelectorAll(".dot");
    const prev = wrap.querySelector(".carousel-prev");
    const next = wrap.querySelector(".carousel-next");
    const total = slides.length;
    if (!total) return;
    let current = 0;

    function goTo(index) {
        current = (index + total) % total;
        track.style.transform = `translateX(-${current * 100}%)`;
        dots.forEach((d, i) => d.classList.toggle("active", i === current));
    }

    if (prev) prev.addEventListener("click", () => goTo(current - 1));
    if (next) next.addEventListener("click", () => goTo(current + 1));
    dots.forEach((d, i) => d.addEventListener("click", () => goTo(i)));

    let startX = 0;
    track.addEventListener("touchstart", e => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener("touchend", e => {
        const diff = startX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
    });

    let mouseStartX = 0, isDragging = false;
    track.addEventListener("mousedown", e => { isDragging = true; mouseStartX = e.clientX; });
    track.addEventListener("mouseup", e => {
        if (!isDragging) return;
        isDragging = false;
        const diff = mouseStartX - e.clientX;
        if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
    });
    track.addEventListener("mouseleave", () => { isDragging = false; });
}

function initCountdowns() {
    function pad(n) { return String(n).padStart(2, "0"); }

    function buildCountdown(el, launchDate) {
        function tick() {
            const now = new Date();
            const diff = launchDate - now;

            if (diff <= 0) {
                el.innerHTML = '<span class="price-open"><svg class="icon icon-lead"><use href="#icon-dot"/></svg>Now Open!</span>';
                return;
            }

            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const secs = Math.floor((diff % (1000 * 60)) / 1000);

            el.innerHTML = `
                <div class="countdown">
                    <div class="cd-block"><span class="cd-num">${pad(days)}</span><span class="cd-label">Days</span></div>
                    <span class="cd-sep">:</span>
                    <div class="cd-block"><span class="cd-num">${pad(hours)}</span><span class="cd-label">Hrs</span></div>
                    <span class="cd-sep">:</span>
                    <div class="cd-block"><span class="cd-num">${pad(mins)}</span><span class="cd-label">Min</span></div>
                    <span class="cd-sep">:</span>
                    <div class="cd-block"><span class="cd-num">${pad(secs)}</span><span class="cd-label">Sec</span></div>
                </div>`;
        }

        tick();
        setInterval(tick, 1000);
    }

    document.querySelectorAll(".card[data-launch]").forEach(function (card) {
        const raw = card.getAttribute("data-launch");
        if (!raw) return;

        const launchDate = new Date(raw);
        if (isNaN(launchDate)) return;

        const priceEl = card.querySelector(".program-price");
        if (priceEl) buildCountdown(priceEl, launchDate);
    });
}

/* Flip-polaroid hero photo (used on index + shelf-style hero sections) */
function initFlipPolaroid(wrapId, captionId, captions) {
    const wrap = document.getElementById(wrapId);
    if (!wrap) return;

    const imgs = wrap.querySelectorAll(".flip-img");
    const captionEl = document.getElementById(captionId);
    if (imgs.length < 2) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    let current = 0;
    setInterval(function () {
        imgs[current].classList.remove("active");
        current = (current + 1) % imgs.length;
        imgs[current].classList.add("active");
        if (captionEl && captions[current]) captionEl.textContent = captions[current];
    }, 4000);
  }


/* ── Wall of Impact (impact.html) ──────────────────────────────── */

function wallEsc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
}

function wallSafeUrl(u) {
    return /^https?:\/\//i.test(u || "") ? u : "";
}

function wallInitials(name) {
    return String(name || "?").trim().split(/\s+/).slice(0, 2)
        .map(function (w) { return w.charAt(0).toUpperCase(); }).join("");
}

function builderCardHTML(b, size) {
    const avatar = b.photo
        ? `<img src="${wallEsc(b.photo)}" alt="${wallEsc(b.name)}" loading="lazy">`
        : `<span aria-hidden="true">${wallEsc(wallInitials(b.name))}</span>`;
    const meta = [b.program, b.cohort].filter(Boolean).map(wallEsc).join(" · ");
    const quote = size === "spot" && b.quote ? `<p class="wall-quote">&ldquo;${wallEsc(b.quote)}&rdquo;</p>` : "";
    const link = wallSafeUrl(b.link);
    const links = [
        link ? `<a href="${wallEsc(link)}" target="_blank" rel="noopener">View project</a>` : "",
        b.certId ? `<a href="verify.html?id=${encodeURIComponent(b.certId)}">Verified certificate</a>` : ""
    ].join("");
    return `
<article class="wall-card wall-card--${size}">
    <div class="pin"></div>
    <div class="wall-head">
        <div class="wall-avatar">${avatar}</div>
        <div class="wall-who">
            <p class="wall-by">${wallEsc(b.name)}</p>
            ${meta ? `<div class="wall-meta">${meta}</div>` : ""}
        </div>
    </div>
    ${b.project ? `<h3 class="wall-project">${wallEsc(b.project)}</h3>` : ""}
    ${b.summary ? `<p class="wall-summary">${wallEsc(b.summary)}</p>` : ""}
    ${quote}
    ${links ? `<div class="wall-links">${links}</div>` : ""}
</article>`;
}

function renderBuilderWall(containerId) {
    const root = document.getElementById(containerId);
    if (!root) return;

    const all = (typeof BUILDERS !== "undefined" ? BUILDERS : [])
        .filter(function (b) { return b && b.optIn === true && b.name; })
        .map(function (b) {
            const tier = b.tier || (b.project ? "build" : "completed");
            return Object.assign({}, b, { tier: tier });
        });

    if (!all.length) {
        root.innerHTML = `
<div class="wall-empty">
    <div class="pin"></div>
    <p class="wall-empty-title">Cohort 1 builds are in progress.</p>
    <p>The first builders will be pinned here as they ship.</p>
</div>`;
        return;
    }

    const uniq = function (key) {
        return all.map(function (b) { return b[key]; })
            .filter(function (v, i, a) { return v && a.indexOf(v) === i; });
    };
    const filters = uniq("program").concat(uniq("cohort"))
        .filter(function (v, i, a) { return a.indexOf(v) === i; });
    let active = null;

    function draw() {
        const list = all.filter(function (b) {
            return !active || b.program === active || b.cohort === active;
        });
        const tier = function (t) { return list.filter(function (b) { return b.tier === t; }); };
        const spot = tier("spotlight"), builds = tier("build"), done = tier("completed");

        const chips = filters.length > 1 ? `
<div class="wall-filters" role="group" aria-label="Filter builders">
    <button type="button" class="wall-chip" data-f="" aria-pressed="${!active}">All builders</button>
    ${filters.map(function (f) {
        return `<button type="button" class="wall-chip" data-f="${wallEsc(f)}" aria-pressed="${active === f}">${wallEsc(f)}</button>`;
    }).join("")}
</div>` : "";

        const block = function (label, cls, cards) {
            return cards ? `<div class="wall-block"><div class="eyebrow">${label}</div><div class="wall-grid ${cls}">${cards}</div></div>` : "";
        };

        root.innerHTML = chips
            + block("Spotlight", "wall-grid--spot", spot.map(function (b) { return builderCardHTML(b, "spot"); }).join(""))
            + block("More builds", "wall-grid--sm", builds.map(function (b) { return builderCardHTML(b, "sm"); }).join(""))
            + (done.length ? `<div class="wall-block"><div class="eyebrow">Also completed</div><div class="wall-names">${
                done.map(function (b) { return `<span class="wall-name">${wallEsc(b.name)}</span>`; }).join("")
              }</div></div>` : "")
            + (list.length ? "" : `<p class="wall-none">No builders match this filter yet.</p>`);

        root.querySelectorAll(".wall-chip").forEach(function (btn) {
            btn.addEventListener("click", function () {
                active = btn.getAttribute("data-f") || null;
                draw();
            });
        });
    }
    draw();
}
