// ===== DATA =====
const products = [
  { id: 1, name: 'Coconut', emoji: '🥥', desc: 'Rich coconut flavour with palm jaggery', price: 5, mrp: 7, badge: 'Bestseller', flavour: 'sweet' },
  { id: 2, name: 'Ginger', emoji: '🫚', desc: 'Spicy-sweet ginger with natural jaggery', price: 5, mrp: 7, badge: 'Popular', flavour: 'spicy' },
  { id: 3, name: 'Milk', emoji: '🥛', desc: 'Creamy milk chocolate meets palm jaggery', price: 5, mrp: 7, badge: 'Kids Fav', flavour: 'sweet' },
  { id: 4, name: 'Vanilla', emoji: '🌿', desc: 'Smooth vanilla with a jaggery twist', price: 10, mrp: 14, badge: 'Premium', flavour: 'sweet' },
  { id: 5, name: 'Strawberry', emoji: '🍓', desc: 'Fruity strawberry with palm jaggery', price: 10, mrp: 14, badge: 'New', flavour: 'fruity' },
  { id: 6, name: 'Mango', emoji: '🥭', desc: 'Tropical mango blended with jaggery', price: 10, mrp: 14, badge: 'Summer', flavour: 'fruity' },
  { id: 7, name: 'Ragi Millet', emoji: '🌾', desc: 'Nutritious ragi millet chocolate', price: 10, mrp: 14, badge: 'Healthy', flavour: 'millets' },
  { id: 8, name: 'Thinai Millet', emoji: '🌾', desc: 'Foxtail millet with jaggery goodness', price: 10, mrp: 14, badge: 'Healthy', flavour: 'millets' },
];

const millets = [
  { name: 'Ragi (Finger Millet)', emoji: '🌾' },
  { name: 'Thinai (Foxtail Millet)', emoji: '🌿' },
  { name: 'Kambu (Pearl Millet)', emoji: '🌱' },
  { name: 'Varagu (Kodo Millet)', emoji: '🍃' },
  { name: 'Samai (Little Millet)', emoji: '🌾' },
];

const galleryItems = [
  { emoji: '🍫', label: 'Product Range', cls: 'large' },
  { emoji: '🥥', label: 'Coconut Choco', cls: '' },
  { emoji: '🥭', label: 'Mango Choco', cls: '' },
  { emoji: '🌾', label: 'Millet Specials', cls: 'tall' },
  { emoji: '🎁', label: 'Gift Packs', cls: '' },
  { emoji: '🍓', label: 'Strawberry Choco', cls: '' },
  { emoji: '🌿', label: 'Natural Ingredients', cls: '' },
];

// ===== ROUTER =====
let currentPage = 'home';

function navigate(page) {
  currentPage = page;
  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
  const target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(a => {
    a.classList.toggle('active', a.dataset.page === page);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
  closeMobileMenu();
  setupScrollReveal();
}

// ===== NAVBAR =====
function setupNavbar() {
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  });
  // Force scrolled on all pages except hero
  document.getElementById('navbar').classList.add('scrolled');
}

function closeMobileMenu() {
  document.getElementById('nav-mobile').classList.remove('open');
}

// ===== RENDER NAV =====
function renderNav() {
  const pages = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'products', label: 'Products' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' },
  ];
  const links = pages.map(p =>
    `<a href="#" data-page="${p.id}" onclick="navigate('${p.id}');return false;" ${p.id === 'contact' ? 'class="nav-cta"' : ''}>${p.label}</a>`
  ).join('');
  const mobileLinks = pages.map(p =>
    `<a href="#" data-page="${p.id}" onclick="navigate('${p.id}');return false;">${p.label}</a>`
  ).join('');

  document.getElementById('app').innerHTML = `
    <nav id="navbar">
      <div class="nav-inner">
        <div class="nav-logo">
          <div class="nav-logo-icon">🍫</div>
          <div class="nav-logo-text">
            <strong>Karupatti Mittai</strong>
            <span>VJS Food Industries</span>
          </div>
        </div>
        <div class="nav-links">${links}</div>
        <div class="hamburger" onclick="toggleMenu()">
          <span></span><span></span><span></span>
        </div>
      </div>
      <div class="nav-mobile" id="nav-mobile">${mobileLinks}</div>
    </nav>

    <main id="main-content">
      <div id="page-home" class="page-section active">${renderHome()}</div>
      <div id="page-about" class="page-section">${renderAbout()}</div>
      <div id="page-products" class="page-section">${renderProducts()}</div>
      <div id="page-pricing" class="page-section">${renderPricing()}</div>
      <div id="page-gallery" class="page-section">${renderGallery()}</div>
      <div id="page-contact" class="page-section">${renderContact()}</div>
    </main>

    ${renderFooter()}

    <div class="floating-btns">
      <a href="https://wa.me/917305448343?text=Hi%20Karupatti%20Mittai!%20I%27m%20interested%20in%20your%20chocolates." 
         target="_blank" class="float-btn float-wa" title="WhatsApp Us">💬</a>
      <a href="tel:+917305448343" class="float-btn float-call" title="Call Now">📞</a>
    </div>
  `;
}

function toggleMenu() {
  document.getElementById('nav-mobile').classList.toggle('open');
}

// ===== HOME PAGE =====
function renderHome() {
  return `
    <section id="hero">
      <div class="hero-bg-pattern"></div>
      <div class="hero-blob hero-blob-1"></div>
      <div class="hero-blob hero-blob-2"></div>
      <div class="hero-inner">
        <div class="hero-content">
          <div class="hero-badge">🌿 100% Natural &bull; No Preservatives</div>
          <h1 class="hero-title">
            Healthy Chocolates Made from <span>Natural Palm Jaggery</span>
          </h1>
          <p class="hero-subtitle">
            Indulge guilt-free in our handcrafted palm jaggery chocolates — bursting with traditional flavours, natural sweetness, and wholesome goodness. Loved by kids and families alike!
          </p>
          <div class="hero-actions">
            <button class="btn btn-primary" onclick="navigate('products')">🍫 View Products</button>
            <button class="btn btn-secondary" onclick="navigate('contact')">📞 Contact Us</button>
          </div>
          <div class="hero-stats">
            <div class="hero-stat"><strong>8+</strong><span>Flavour Variants</span></div>
            <div class="hero-stat"><strong>₹5</strong><span>Starting Price</span></div>
            <div class="hero-stat"><strong>100%</strong><span>Natural Ingredients</span></div>
          </div>
        </div>
        <div class="hero-visual">
          <div class="hero-card-stack">
            <div class="hero-choco-card card-left">
              <div class="choco-mini-emoji">🥥</div>
              <div class="choco-mini-name">Coconut</div>
            </div>
            <div class="hero-choco-card card-right">
              <div class="choco-mini-emoji">🥭</div>
              <div class="choco-mini-name">Mango</div>
            </div>
            <div class="hero-choco-card card-main">
              <div class="choco-emoji">🍫</div>
              <div class="choco-name">Palm Choco</div>
              <div class="choco-price-tag">Starting ₹5</div>
            </div>
            <div class="floating-leaf fl-1">🌿</div>
            <div class="floating-leaf fl-2">⭐</div>
          </div>
        </div>
      </div>
    </section>

    <div class="trust-bar">
      <div class="trust-bar-inner">
        <div class="trust-item"><span class="trust-icon">🌿</span> 100% Natural Palm Jaggery</div>
        <div class="trust-item"><span class="trust-icon">🚫</span> No Artificial Colours</div>
        <div class="trust-item"><span class="trust-icon">👨‍👩‍👧</span> Safe for Kids</div>
        <div class="trust-item"><span class="trust-icon">🏪</span> Available Across Tamil Nadu</div>
        <div class="trust-item"><span class="trust-icon">📦</span> Wholesale Available</div>
      </div>
    </div>

    <section class="section" style="background:var(--cream)">
      <div class="container">
        <div class="text-center reveal">
          <div class="section-tag">✨ Why Choose Us</div>
          <h2 class="section-title">The Karupatti Difference</h2>
          <p class="section-sub">We craft every chocolate with love, using only the finest natural palm jaggery and traditional recipes passed down through generations.</p>
        </div>
        <div class="features-grid">
          <div class="feature-card reveal">
            <div class="feature-icon">🌿</div>
            <h3>Pure Palm Jaggery</h3>
            <p>Made exclusively from authentic Karupatti (palm jaggery) — rich in minerals, antioxidants, and traditional goodness that refined sugar simply can't match.</p>
          </div>
          <div class="feature-card reveal">
            <div class="feature-icon">🚫</div>
            <h3>No Artificial Additives</h3>
            <p>Zero preservatives, zero artificial colours, zero artificial flavours. What you taste is exactly what nature intended — pure and wholesome.</p>
          </div>
          <div class="feature-card reveal">
            <div class="feature-icon">💰</div>
            <h3>Affordable for All</h3>
            <p>Healthy doesn't have to be expensive. Our chocolates are priced at just ₹5 and ₹10 so every family can enjoy the goodness of palm jaggery.</p>
          </div>
          <div class="feature-card reveal">
            <div class="feature-icon">🌾</div>
            <h3>Millet-Infused Varieties</h3>
            <p>Our special millet range combines the power of Ragi, Thinai, Kambu, Varagu, and Samai — superfoods loved in Tamil Nadu for centuries.</p>
          </div>
          <div class="feature-card reveal">
            <div class="feature-icon">🧒</div>
            <h3>Kid-Approved</h3>
            <p>Delicious enough for kids, healthy enough for parents to approve. Our chocolates make snack time both fun and nutritious for the whole family.</p>
          </div>
          <div class="feature-card reveal">
            <div class="feature-icon">🏪</div>
            <h3>Distributor Friendly</h3>
            <p>Attractive distributor and shop pricing with good margins. Partner with us to bring healthy chocolates to your community and grow your business.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section" style="background:var(--white)">
      <div class="container">
        <div class="text-center reveal">
          <div class="section-tag">🍫 Our Products</div>
          <h2 class="section-title">Taste Our Flavours</h2>
          <p class="section-sub">From classic coconut to exotic mango and nutritious millets — there's a Karupatti Mittai for every mood and moment.</p>
        </div>
        <div class="products-grid">
          ${products.slice(0,4).map(p => renderProductCard(p)).join('')}
        </div>
        <div style="text-align:center;margin-top:40px" class="reveal">
          <button class="btn btn-dark" onclick="navigate('products')">View All Products →</button>
        </div>
      </div>
    </section>

    <section class="section" style="background:var(--cream)">
      <div class="container">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center">
          <div class="reveal">
            <div class="section-tag">📦 Become a Partner</div>
            <h2 class="section-title">Sell Karupatti Mittai in Your Shop</h2>
            <p style="margin-bottom:28px">Join our growing network of retail partners and distributors across Tamil Nadu. Enjoy competitive pricing, reliable supply, and great margins.</p>
            <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:32px">
              <div style="display:flex;align-items:center;gap:12px;font-size:0.95rem;color:var(--text-mid)">
                <span style="color:var(--leaf);font-size:1.2rem">✅</span> Attractive distributor pricing
              </div>
              <div style="display:flex;align-items:center;gap:12px;font-size:0.95rem;color:var(--text-mid)">
                <span style="color:var(--leaf);font-size:1.2rem">✅</span> Regular supply assured
              </div>
              <div style="display:flex;align-items:center;gap:12px;font-size:0.95rem;color:var(--text-mid)">
                <span style="color:var(--leaf);font-size:1.2rem">✅</span> Marketing support provided
              </div>
              <div style="display:flex;align-items:center;gap:12px;font-size:0.95rem;color:var(--text-mid)">
                <span style="color:var(--leaf);font-size:1.2rem">✅</span> Fast growing healthy food segment
              </div>
            </div>
            <div style="display:flex;gap:14px;flex-wrap:wrap">
              <button class="btn btn-primary" onclick="navigate('pricing')">View Pricing</button>
              <button class="btn btn-outline" onclick="navigate('contact')">Contact Us</button>
            </div>
          </div>
          <div class="reveal" style="background:linear-gradient(135deg,var(--choco-dark),var(--choco-mid));border-radius:24px;padding:48px;color:white;text-align:center">
            <div style="font-size:5rem;margin-bottom:16px">🤝</div>
            <h3 style="color:var(--gold-light);margin-bottom:12px;font-size:1.4rem">Distributor Benefits</h3>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:24px">
              <div style="background:rgba(255,255,255,0.1);border-radius:12px;padding:20px">
                <div style="font-size:1.8rem;font-weight:700;color:var(--gold)">₹5</div>
                <div style="font-size:0.8rem;color:rgba(255,255,255,0.7);margin-top:4px">Palm Choco MRP</div>
              </div>
              <div style="background:rgba(255,255,255,0.1);border-radius:12px;padding:20px">
                <div style="font-size:1.8rem;font-weight:700;color:var(--gold)">₹10</div>
                <div style="font-size:0.8rem;color:rgba(255,255,255,0.7);margin-top:4px">Premium MRP</div>
              </div>
              <div style="background:rgba(255,255,255,0.1);border-radius:12px;padding:20px">
                <div style="font-size:1.8rem;font-weight:700;color:var(--gold-light)">8+</div>
                <div style="font-size:0.8rem;color:rgba(255,255,255,0.7);margin-top:4px">Flavour Options</div>
              </div>
              <div style="background:rgba(255,255,255,0.1);border-radius:12px;padding:20px">
                <div style="font-size:1.4rem;font-weight:700;color:var(--gold-light)">Fast</div>
                <div style="font-size:0.8rem;color:rgba(255,255,255,0.7);margin-top:4px">Moving Product</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

// ===== ABOUT PAGE =====
function renderAbout() {
  return `
    <div style="padding-top:80px">
      <section class="section" id="about">
        <div class="container">
          <div class="about-grid">
            <div class="about-visual reveal">
              <div class="about-img-main">🍫</div>
              <div class="about-badge-float ab-1">
                <span class="ab-icon">🌿</span>
                <div class="ab-text">
                  <strong>100% Natural</strong>
                  <span>No Preservatives</span>
                </div>
              </div>
              <div class="about-badge-float ab-2">
                <span class="ab-icon">🏆</span>
                <div class="ab-text">
                  <strong>Quality Assured</strong>
                  <span>VJS Food Industries</span>
                </div>
              </div>
            </div>
            <div class="about-content reveal">
              <div class="section-tag">🏭 About Us</div>
              <h2 class="section-title">Our Story at VJS Food Industries</h2>
              <p style="margin-bottom:20px">At <strong style="color:var(--choco-dark)">VJS Food Industries</strong>, we believe that healthy snacking should never compromise on taste. Our journey began with a simple mission — to bring back the wholesome goodness of traditional <em>Karupatti</em> (palm jaggery) in a format that the modern generation loves: chocolate!</p>
              <p style="margin-bottom:20px">Based in Tamil Nadu, we harness the rich heritage of palm jaggery — a naturally occurring sweetener that has been a part of South Indian culture for centuries. Unlike refined sugar, palm jaggery is loaded with iron, calcium, magnesium, and powerful antioxidants.</p>
              <p>Our chocolates are crafted with care, using minimal processing to retain the maximum nutritional benefits of our star ingredient. From school-going children to health-conscious adults, Karupatti Mittai is the snack that everyone can enjoy without guilt.</p>
              <div class="values-list">
                <div class="value-item">
                  <div class="value-dot green">🌿</div>
                  <div class="value-text">
                    <strong>Traditional Recipes, Modern Format</strong>
                    <span>We blend age-old wisdom with contemporary chocolate-making to create something truly unique.</span>
                  </div>
                </div>
                <div class="value-item">
                  <div class="value-dot gold">⭐</div>
                  <div class="value-text">
                    <strong>Quality First, Always</strong>
                    <span>Every batch is made with the finest palm jaggery, sourced directly from trusted Tamil Nadu farmers.</span>
                  </div>
                </div>
                <div class="value-item">
                  <div class="value-dot brown">💚</div>
                  <div class="value-text">
                    <strong>Affordable Health for All</strong>
                    <span>We price our chocolates so that healthy eating is accessible to every family, regardless of budget.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section" style="background:var(--white)">
        <div class="container">
          <div class="text-center reveal">
            <div class="section-tag">🌿 Health Benefits</div>
            <h2 class="section-title">Why Palm Jaggery?</h2>
            <p class="section-sub">Palm jaggery (Karupatti) is nature's perfect sweetener, packed with nutrients that refined sugar completely lacks.</p>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px" class="reveal">
            ${[
              { icon: '⚡', title: 'Iron-Rich', desc: 'Natural source of iron that helps prevent anaemia and boosts energy levels.' },
              { icon: '🦴', title: 'Calcium & Magnesium', desc: 'Supports bone health and muscle function with naturally occurring minerals.' },
              { icon: '🛡️', title: 'Antioxidant Powerhouse', desc: 'Rich in antioxidants that fight free radicals and support immune health.' },
              { icon: '🩺', title: 'Better Glycaemic Profile', desc: 'Has a lower glycaemic index than white sugar, making it gentler on blood sugar.' },
              { icon: '🌱', title: 'Digestive Benefits', desc: 'Traditional medicine has long used palm jaggery to aid digestion and gut health.' },
              { icon: '🧬', title: 'Unrefined Goodness', desc: 'Minimal processing means more nutrients are retained compared to white sugar.' },
            ].map(b => `
              <div class="feature-card">
                <div class="feature-icon">${b.icon}</div>
                <h3>${b.title}</h3>
                <p>${b.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="section" style="background:linear-gradient(135deg,var(--choco-dark),var(--choco-deep))">
        <div class="container text-center">
          <h2 style="color:var(--white);margin-bottom:16px" class="reveal">Ready to Try Karupatti Mittai?</h2>
          <p style="color:rgba(255,255,255,0.75);margin-bottom:36px" class="reveal">Order now or contact us to become a distributor in your area!</p>
          <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap" class="reveal">
            <button class="btn btn-primary" onclick="navigate('products')">🍫 See Our Products</button>
            <button class="btn btn-secondary" onclick="navigate('contact')">📞 Get in Touch</button>
          </div>
        </div>
      </section>
    </div>
  `;
}

// ===== PRODUCTS PAGE =====
function renderProductCard(p) {
  return `
    <div class="product-card">
      <div class="product-img-wrap">
        <span style="font-size:4.5rem">${p.emoji}</span>
        <span class="product-badge">${p.badge}</span>
      </div>
      <div class="product-info">
        <div class="product-name">${p.name} Choco</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-footer">
          <div>
            <div class="product-price">₹${p.price}</div>
            <div class="product-mrp">MRP ₹${p.mrp}</div>
          </div>
          <a href="https://wa.me/917305448343?text=Hi! I'm interested in ${p.name} Choco (₹${p.price})." 
             target="_blank" class="btn btn-whatsapp" style="padding:8px 16px;font-size:0.82rem">Order</a>
        </div>
      </div>
    </div>
  `;
}

function renderProducts() {
  return `
    <div style="padding-top:80px">
      <section class="section" id="products">
        <div class="container">
          <div class="text-center reveal">
            <div class="section-tag">🍫 Our Range</div>
            <h2 class="section-title">All Chocolate Varieties</h2>
            <p class="section-sub">8 delicious flavours of palm jaggery chocolates — classic, fruity, and millet-powered. All natural, all delicious!</p>
          </div>

          <div class="price-tabs">
            <button class="price-tab active" onclick="filterProducts('all', this)">All Flavours</button>
            <button class="price-tab" onclick="filterProducts('5', this)">₹5 Chocolates</button>
            <button class="price-tab" onclick="filterProducts('10', this)">₹10 Chocolates</button>
            <button class="price-tab" onclick="filterProducts('millets', this)">Millet Range</button>
          </div>

          <div class="products-grid" id="products-grid">
            ${products.map(p => `<div class="product-card" data-price="${p.price}" data-flavour="${p.flavour}">${renderProductCardInner(p)}</div>`).join('')}
          </div>

          <div class="millets-section reveal" style="margin-top:48px">
            <div class="millets-header">
              <div class="section-tag" style="background:rgba(255,255,255,0.2);color:white">🌾 Special Range</div>
              <h3>Millet-Infused Chocolates</h3>
              <p>We proudly offer chocolates made with 5 traditional Tamil Nadu millets — a perfect blend of nutrition and taste!</p>
            </div>
            <div class="millets-grid">
              ${millets.map(m => `
                <div class="millet-chip">${m.emoji} ${m.name}</div>
              `).join('')}
            </div>
            <p style="color:rgba(255,255,255,0.6);font-size:0.85rem;margin-top:20px">
              * All millet chocolates are available in the ₹10 range. Rich in fibre, protein, and essential minerals.
            </p>
          </div>

          <div style="background:var(--cream);border-radius:var(--radius);padding:40px;margin-top:40px;text-align:center" class="reveal">
            <h3 style="color:var(--choco-dark);margin-bottom:12px">📦 Bulk Orders & Wholesale</h3>
            <p style="max-width:500px;margin:0 auto 24px">Are you a retailer or distributor? We offer special pricing for bulk orders. Contact us to discuss wholesale rates and minimum order quantities.</p>
            <div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap">
              <button class="btn btn-primary" onclick="navigate('pricing')">View Pricing Table</button>
              <a href="https://wa.me/917305448343?text=Hi! I'm interested in bulk orders of Karupatti Mittai." target="_blank" class="btn btn-whatsapp">💬 WhatsApp Us</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderProductCardInner(p) {
  return `
    <div class="product-img-wrap">
      <span style="font-size:4.5rem">${p.emoji}</span>
      <span class="product-badge">${p.badge}</span>
    </div>
    <div class="product-info">
      <div class="product-name">${p.name} Choco</div>
      <div class="product-desc">${p.desc}</div>
      <div class="product-footer">
        <div>
          <div class="product-price">₹${p.price}</div>
          <div class="product-mrp">MRP ₹${p.mrp}</div>
        </div>
        <a href="https://wa.me/917305448343?text=Hi! I'm interested in ${p.name} Choco (₹${p.price})." 
           target="_blank" class="btn btn-whatsapp" style="padding:8px 16px;font-size:0.82rem">Order</a>
      </div>
    </div>
  `;
}

window.filterProducts = function(filter, btn) {
  document.querySelectorAll('.price-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  const cards = document.querySelectorAll('#products-grid .product-card');
  cards.forEach(card => {
    const price = card.dataset.price;
    const flavour = card.dataset.flavour;
    if (filter === 'all') card.style.display = '';
    else if (filter === '5' && price === '5') card.style.display = '';
    else if (filter === '10' && price === '10') card.style.display = '';
    else if (filter === 'millets' && flavour === 'millets') card.style.display = '';
    else card.style.display = 'none';
  });
};

// ===== PRICING PAGE =====
function renderPricing() {
  return `
    <div style="padding-top:80px">
      <section class="section" id="pricing">
        <div class="container">
          <div class="text-center reveal">
            <div class="section-tag">💰 Pricing</div>
            <h2 class="section-title">Transparent Pricing</h2>
            <p class="section-sub">Clear, competitive pricing for retailers, distributors, and bulk buyers. No hidden charges — just great chocolates at honest prices.</p>
          </div>

          <div class="pricing-table-wrap reveal">
            <table class="pricing-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>MRP</th>
                  <th>Distributor Price</th>
                  <th>Shop Price</th>
                  <th>Min. Quantity</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><span class="td-product">🍫 Palm Choco ₹5 — Coconut</span></td>
                  <td class="td-mrp">₹5.00</td>
                  <td class="td-dist">₹3.00</td>
                  <td class="td-shop">₹3.50</td>
                  <td><span class="qty-badge">100 pcs</span></td>
                </tr>
                <tr>
                  <td><span class="td-product">🥥 Palm Choco ₹5 — Ginger</span></td>
                  <td class="td-mrp">₹5.00</td>
                  <td class="td-dist">₹3.00</td>
                  <td class="td-shop">₹3.50</td>
                  <td><span class="qty-badge">100 pcs</span></td>
                </tr>
                <tr>
                  <td><span class="td-product">🥛 Palm Choco ₹5 — Milk</span></td>
                  <td class="td-mrp">₹5.00</td>
                  <td class="td-dist">₹3.00</td>
                  <td class="td-shop">₹3.50</td>
                  <td><span class="qty-badge">100 pcs</span></td>
                </tr>
                <tr>
                  <td><span class="td-product">🌿 Palm Choco ₹10 — Vanilla</span></td>
                  <td class="td-mrp">₹10.00</td>
                  <td class="td-dist">₹6.00</td>
                  <td class="td-shop">₹7.00</td>
                  <td><span class="qty-badge">50 pcs</span></td>
                </tr>
                <tr>
                  <td><span class="td-product">🍓 Palm Choco ₹10 — Strawberry</span></td>
                  <td class="td-mrp">₹10.00</td>
                  <td class="td-dist">₹6.00</td>
                  <td class="td-shop">₹7.00</td>
                  <td><span class="qty-badge">50 pcs</span></td>
                </tr>
                <tr>
                  <td><span class="td-product">🥭 Palm Choco ₹10 — Mango</span></td>
                  <td class="td-mrp">₹10.00</td>
                  <td class="td-dist">₹6.00</td>
                  <td class="td-shop">₹7.00</td>
                  <td><span class="qty-badge">50 pcs</span></td>
                </tr>
                <tr>
                  <td><span class="td-product">🌾 Palm Choco ₹10 — Millet Range</span></td>
                  <td class="td-mrp">₹10.00</td>
                  <td class="td-dist">₹6.00</td>
                  <td class="td-shop">₹7.00</td>
                  <td><span class="qty-badge">50 pcs</span></td>
                </tr>
                <tr>
                  <td><span class="td-product">📦 Mixed Box (₹5 variants)</span></td>
                  <td class="td-mrp">₹5.00/pc</td>
                  <td class="td-dist">₹2.80</td>
                  <td class="td-shop">₹3.30</td>
                  <td><span class="qty-badge">500 pcs</span></td>
                </tr>
                <tr>
                  <td><span class="td-product">📦 Mixed Box (₹10 variants)</span></td>
                  <td class="td-mrp">₹10.00/pc</td>
                  <td class="td-dist">₹5.80</td>
                  <td class="td-shop">₹6.80</td>
                  <td><span class="qty-badge">250 pcs</span></td>
                </tr>
              </tbody>
            </table>
          </div>

          <p style="font-size:0.82rem;color:var(--text-light);text-align:center;margin-bottom:64px">
            * Prices are indicative. Final pricing may vary based on order quantity and location. Contact us for exact quotes.
          </p>

          <div class="dist-section reveal">
            <div class="dist-content">
              <div class="section-tag" style="background:rgba(212,160,23,0.25);color:var(--gold-light)">🤝 Partner With Us</div>
              <h3>Become a Distributor</h3>
              <p>Join our growing family of distributors and retail partners. We provide everything you need to succeed — great products, competitive pricing, and full support.</p>
              <div class="dist-perks">
                <div class="dist-perk"><span class="dist-perk-icon">✅</span> Exclusive territory options available</div>
                <div class="dist-perk"><span class="dist-perk-icon">✅</span> High-demand, fast-moving product</div>
                <div class="dist-perk"><span class="dist-perk-icon">✅</span> Attractive profit margins</div>
                <div class="dist-perk"><span class="dist-perk-icon">✅</span> Regular stock availability guaranteed</div>
                <div class="dist-perk"><span class="dist-perk-icon">✅</span> Marketing materials provided</div>
                <div class="dist-perk"><span class="dist-perk-icon">✅</span> Dedicated support from our team</div>
              </div>
              <div style="margin-top:28px;display:flex;gap:14px;flex-wrap:wrap">
                <a href="tel:+917305448343" class="btn btn-primary">📞 Call Now</a>
                <a href="https://wa.me/917305448343?text=Hi! I'm interested in becoming a distributor for Karupatti Mittai." target="_blank" class="btn btn-whatsapp">💬 WhatsApp</a>
              </div>
            </div>
            <div class="dist-form-wrap">
              <h4>📋 Distributor Enquiry</h4>
              <div class="form-group">
                <label>Full Name *</label>
                <input type="text" placeholder="Your name" id="dist-name">
              </div>
              <div class="form-group">
                <label>Phone Number *</label>
                <input type="tel" placeholder="+91 XXXXX XXXXX" id="dist-phone">
              </div>
              <div class="form-group">
                <label>City / Area *</label>
                <input type="text" placeholder="Your city or area" id="dist-city">
              </div>
              <div class="form-group">
                <label>Type of Business</label>
                <select id="dist-type">
                  <option value="">Select type</option>
                  <option>Retail Shop</option>
                  <option>Wholesale Distributor</option>
                  <option>Super Stockist</option>
                  <option>Online Seller</option>
                </select>
              </div>
              <button class="btn btn-primary" style="width:100%;justify-content:center" onclick="submitDistForm()">Submit Enquiry</button>
              <div class="success-msg" id="dist-success">✅ Thank you! We'll contact you within 24 hours.</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

window.submitDistForm = function() {
  const name = document.getElementById('dist-name').value;
  const phone = document.getElementById('dist-phone').value;
  const city = document.getElementById('dist-city').value;
  if (!name || !phone || !city) { alert('Please fill all required fields.'); return; }
  const msg = `Hi! Distributor Enquiry\nName: ${name}\nPhone: ${phone}\nCity: ${city}\nType: ${document.getElementById('dist-type').value}`;
  window.open(`https://wa.me/917305448343?text=${encodeURIComponent(msg)}`, '_blank');
  document.getElementById('dist-success').classList.add('show');
};

// ===== GALLERY PAGE =====
function renderGallery() {
  return `
    <div style="padding-top:80px">
      <section class="section" id="gallery">
        <div class="container">
          <div class="text-center reveal">
            <div class="section-tag">📸 Gallery</div>
            <h2 class="section-title">A Peek Inside Our World</h2>
            <p class="section-sub">Explore our range of palm jaggery chocolates, packaging, and flavour variety — crafted with love at VJS Food Industries.</p>
          </div>
          <div class="gallery-grid reveal">
            ${galleryItems.map(g => `
              <div class="gallery-item ${g.cls}">
                <span class="gallery-emoji">${g.emoji}</span>
                <div class="gallery-overlay">
                  <span class="gallery-label">${g.label}</span>
                </div>
              </div>
            `).join('')}
          </div>
          <div style="background:var(--choco-dark);border-radius:var(--radius);padding:48px;text-align:center;margin-top:48px" class="reveal">
            <h3 style="color:var(--white);margin-bottom:12px">Want to See More?</h3>
            <p style="color:rgba(255,255,255,0.7);margin-bottom:28px">Contact us on WhatsApp to receive our full product catalogue with packaging images and all available variants.</p>
            <a href="https://wa.me/917305448343?text=Hi! Can you send me the Karupatti Mittai product catalogue?" target="_blank" class="btn btn-whatsapp">💬 Get Full Catalogue</a>
          </div>
        </div>
      </section>
    </div>
  `;
}

// ===== CONTACT PAGE =====
function renderContact() {
  return `
    <div style="padding-top:80px">
      <section class="section" id="contact">
        <div class="container">
          <div class="text-center reveal">
            <div class="section-tag">📞 Contact Us</div>
            <h2 class="section-title">Get in Touch</h2>
            <p class="section-sub">Have questions about our products or interested in distributing Karupatti Mittai? We'd love to hear from you!</p>
          </div>
          <div class="contact-grid">
            <div class="contact-info reveal">
              <h3>Contact Information</h3>
              <div class="contact-details">
                <div class="contact-detail">
                  <div class="cd-icon">📞</div>
                  <div class="cd-text">
                    <strong>Phone / WhatsApp</strong>
                    <span><a href="tel:+917305448343">+91 73054 48343</a></span>
                  </div>
                </div>
                <div class="contact-detail">
                  <div class="cd-icon">🏭</div>
                  <div class="cd-text">
                    <strong>Company</strong>
                    <span>VJS Food Industries</span>
                  </div>
                </div>
                <div class="contact-detail">
                  <div class="cd-icon">📍</div>
                  <div class="cd-text">
                    <strong>Location</strong>
                    <span>Tamil Nadu, India</span>
                  </div>
                </div>
                <div class="contact-detail">
                  <div class="cd-icon">⏰</div>
                  <div class="cd-text">
                    <strong>Business Hours</strong>
                    <span>Mon–Sat: 9:00 AM – 6:00 PM</span>
                  </div>
                </div>
              </div>
              <div class="contact-actions">
                <a href="https://wa.me/917305448343?text=Hi Karupatti Mittai! I'd like to know more about your products." target="_blank" class="btn btn-whatsapp">💬 Chat on WhatsApp</a>
                <a href="tel:+917305448343" class="btn btn-dark">📞 Call Now: +91 73054 48343</a>
              </div>
            </div>
            <div class="contact-form-wrap reveal">
              <h3>Send Us a Message</h3>
              <div class="cf-row">
                <div class="cf-group">
                  <label>Your Name *</label>
                  <input type="text" placeholder="Full name" id="cf-name">
                </div>
                <div class="cf-group">
                  <label>Phone Number *</label>
                  <input type="tel" placeholder="+91 XXXXX XXXXX" id="cf-phone">
                </div>
              </div>
              <div class="cf-group">
                <label>Subject</label>
                <input type="text" placeholder="e.g. Product enquiry, Distributor, Bulk order" id="cf-subject">
              </div>
              <div class="cf-group">
                <label>Your Message *</label>
                <textarea placeholder="Tell us how we can help you..." id="cf-message" rows="5"></textarea>
              </div>
              <button class="btn btn-primary" style="width:100%;justify-content:center" onclick="submitContact()">Send Message 🚀</button>
              <div class="success-msg" id="cf-success">✅ Your message has been sent! We'll get back to you soon.</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

window.submitContact = function() {
  const name = document.getElementById('cf-name').value;
  const phone = document.getElementById('cf-phone').value;
  const subject = document.getElementById('cf-subject').value;
  const message = document.getElementById('cf-message').value;
  if (!name || !phone || !message) { alert('Please fill in name, phone, and message.'); return; }
  const text = `Hi! Message from Website\nName: ${name}\nPhone: ${phone}\nSubject: ${subject || 'General Enquiry'}\nMessage: ${message}`;
  window.open(`https://wa.me/917305448343?text=${encodeURIComponent(text)}`, '_blank');
  document.getElementById('cf-success').classList.add('show');
};

// ===== FOOTER =====
function renderFooter() {
  return `
    <footer>
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="nav-logo">
            <div class="nav-logo-icon">🍫</div>
            <div class="nav-logo-text">
              <strong>Karupatti Mittai</strong>
              <span>VJS Food Industries</span>
            </div>
          </div>
          <p>Handcrafted palm jaggery chocolates made with love and natural ingredients. A healthier indulgence for every generation.</p>
          <div class="footer-social">
            <a href="https://wa.me/917305448343" target="_blank" class="social-icon" title="WhatsApp">💬</a>
            <a href="tel:+917305448343" class="social-icon" title="Call">📞</a>
            <a href="#" class="social-icon" title="Facebook">📘</a>
            <a href="#" class="social-icon" title="Instagram">📷</a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#" onclick="navigate('home');return false">Home</a></li>
            <li><a href="#" onclick="navigate('about');return false">About Us</a></li>
            <li><a href="#" onclick="navigate('products');return false">Products</a></li>
            <li><a href="#" onclick="navigate('pricing');return false">Pricing</a></li>
            <li><a href="#" onclick="navigate('gallery');return false">Gallery</a></li>
            <li><a href="#" onclick="navigate('contact');return false">Contact</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Our Products</h4>
          <ul>
            <li><a href="#" onclick="navigate('products');return false">Coconut Choco</a></li>
            <li><a href="#" onclick="navigate('products');return false">Ginger Choco</a></li>
            <li><a href="#" onclick="navigate('products');return false">Milk Choco</a></li>
            <li><a href="#" onclick="navigate('products');return false">Vanilla Choco</a></li>
            <li><a href="#" onclick="navigate('products');return false">Millet Range</a></li>
            <li><a href="#" onclick="navigate('pricing');return false">Bulk Orders</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href="tel:+917305448343">+91 73054 48343</a></li>
            <li><a href="https://wa.me/917305448343" target="_blank">WhatsApp Us</a></li>
            <li><a href="#">Tamil Nadu, India</a></li>
            <li><a href="#">Mon–Sat: 9AM–6PM</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2025 VJS Food Industries. All rights reserved. | Karupatti Mittai</p>
        <p>Made with 🍫 in Tamil Nadu, India</p>
      </div>
    </footer>
  `;
}

// ===== SCROLL REVEAL =====
function setupScrollReveal() {
  setTimeout(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }, 100);
}

// ===== INIT =====
renderNav();
setupNavbar();
setupScrollReveal();
