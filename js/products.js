/* ===== PRODUCT CATEGORIES DATA (NO CONFIDENTIAL DATA) ===== */
const productCategories = [
  {
    id: "dropper-bottles",
    name: "Dropper Bottles",
    capacityRange: "5ML - 100ML",
    description: "Precision-engineered dropper bottles with secure lock mechanism for pharmaceutical and cosmetic liquids.",
    applications: ["Pharmaceutical", "Eye Care", "Cosmetic"],
    image: "assets/images/products/dropper-bottles.jpg"
  },
  {
    id: "flat-droppers",
    name: "Flat Droppers",
    capacityRange: "10ML - 20ML",
    description: "Compact flat-profile dropper bottles designed for easy handling and precise liquid dispensing.",
    applications: ["Pharmaceutical", "Cosmetic"],
    image: "assets/images/products/flat-droppers.jpg"
  },
  {
    id: "cyno-bottles",
    name: "Cyno Bottles",
    capacityRange: "10GM - 50GM",
    description: "Specialized bottles for cyano/instant glue and adhesive applications with secure ring and normal cap options.",
    applications: ["Adhesives", "Industrial", "Chemical"],
    image: "assets/images/products/cyno-bottles.jpg"
  },
  {
    id: "tablet-containers",
    name: "Tablet Containers",
    capacityRange: "10CC - 250CC",
    description: "Versatile tablet and capsule containers available in multiple sizes with child-resistant and standard closures.",
    applications: ["Pharmaceutical", "Nutraceutical", "Healthcare"],
    image: "assets/images/products/tablet-containers.jpg"
  },
  {
    id: "ribbed-jars",
    name: "Ribbed Jars",
    capacityRange: "150GM - 450GM",
    description: "Textured ribbed jars providing enhanced grip and a premium look for cosmetic and personal care products.",
    applications: ["Cosmetic", "Personal Care", "Pharmaceutical"],
    image: "assets/images/products/ribbed-jars.jpg"
  },
  {
    id: "lotion-bottles",
    name: "Lotion Bottles",
    capacityRange: "30ML - 500ML",
    description: "Round and flat lotion/shampoo bottles in a wide range of sizes, ideal for creams, lotions, and liquid formulations.",
    applications: ["Cosmetic", "Personal Care", "Skincare"],
    image: "assets/images/products/lotion-bottles.jpg"
  },
  {
    id: "applicators",
    name: "Applicators",
    capacityRange: "Tablet / Gel / Cream",
    description: "Precision applicators for controlled product dispensing across pharmaceutical and cosmetic applications.",
    applications: ["Pharmaceutical", "Cosmetic", "Medical"],
    image: "assets/images/products/applicators.jpg"
  },
  {
    id: "caps-closures",
    name: "Caps & Closures",
    capacityRange: "18MM - 38MM",
    description: "Complete range of caps and closures including dropper caps, ring caps, solvent caps, and child-resistant options.",
    applications: ["Pharmaceutical", "Industrial", "Cosmetic"],
    image: "assets/images/products/caps-closures.jpg"
  },
  {
    id: "plugs-inserts",
    name: "Plugs & Inserts",
    capacityRange: "Multiple Types",
    description: "Dropper plugs, parachute plugs, and specialty inserts engineered for secure sealing and controlled dispensing.",
    applications: ["Pharmaceutical", "Industrial", "Packaging"],
    image: "assets/images/products/plugs-inserts.jpg"
  },
  {
    id: "ink-bottles",
    name: "Ink Bottles",
    capacityRange: "25ML - 100ML",
    description: "Durable ink bottles designed for secure storage and easy pouring of inks and liquid pigments.",
    applications: ["Stationery", "Industrial", "Art Supplies"],
    image: "assets/images/products/ink-bottles.jpg"
  },
  {
    id: "dry-syrup",
    name: "Dry Syrup Bottles",
    capacityRange: "30ML - 100ML",
    description: "Pharmaceutical-grade dry syrup bottles designed for reconstitution and storage of powdered medications.",
    applications: ["Pharmaceutical", "Healthcare"],
    image: "assets/images/products/dry-syrup-bottles.jpg"
  },
  {
    id: "measuring-cups",
    name: "Measuring Cups",
    capacityRange: "10ML - 30ML",
    description: "Graduated measuring cups with clear markings for precise dosage measurement in pharmaceutical applications.",
    applications: ["Pharmaceutical", "Healthcare", "Laboratory"],
    image: "assets/images/products/dry-syrup-bottles.jpg"
  },
  {
    id: "long-nozzle-bottles",
    name: "Long Nozzle Bottles",
    capacityRange: "3ML - 12ML",
    description: "Slim long-nozzle bottles designed for precise dispensing of small volumes in pharmaceutical and ophthalmic applications.",
    applications: ["Pharmaceutical", "Eye Care", "Medical"],
    image: "assets/images/products/long-nozzle-bottles.jpg"
  },
  {
    id: "enema-bottles",
    name: "Enema Bottles",
    capacityRange: "20ML - 30ML",
    description: "Specially designed enema bottles for medical and pharmaceutical applications with ergonomic dispensing tips.",
    applications: ["Pharmaceutical", "Medical", "Healthcare"],
    image: "assets/images/products/enema-bottles.jpg"
  },
  {
    id: "homeopathy-bottles",
    name: "Homeopathy Bottles",
    capacityRange: "0.5 - 4 Dram",
    description: "Compact dram-sized bottles specifically designed for homeopathic medicine storage and dispensing.",
    applications: ["Pharmaceutical", "Homeopathy", "Healthcare"],
    image: "assets/images/products/homeopathy-bottles.jpg"
  },
  {
    id: "wide-mouth-containers",
    name: "Wide Mouth Containers",
    capacityRange: "150GM - 500GM",
    description: "Wide mouth containers ideal for creams, powders, and personal care products with easy-access openings.",
    applications: ["Cosmetic", "Personal Care", "Pharmaceutical"],
    image: "assets/images/products/wide-mouth-containers.jpg"
  },
  {
    id: "cone-containers",
    name: "Cone Containers",
    capacityRange: "100GM - 300GM",
    description: "Cone-shaped containers for cosmetic and personal care products with distinctive tapered profile.",
    applications: ["Cosmetic", "Personal Care"],
    image: "assets/images/products/cone-containers.jpg"
  }
];

/* ===== RENDER PRODUCTS ===== */
function renderProducts() {
  const grid = document.getElementById('product-grid');
  const filtersContainer = document.getElementById('product-filters');
  if (!grid || !filtersContainer) return;

  // Render filter pills
  const categories = ['All', ...productCategories.map(c => c.name)];
  filtersContainer.innerHTML = categories.map((cat, i) =>
    `<button class="filter-pill${i === 0 ? ' active' : ''}" data-filter="${i === 0 ? 'all' : productCategories[i-1].id}">${cat}</button>`
  ).join('');

  // Render product cards
  grid.innerHTML = productCategories.map(cat => `
    <div class="product-card animate-on-scroll" data-category="${cat.id}">
      <div class="product-card-image">
        <img src="${cat.image}" alt="${cat.name}" loading="lazy">
      </div>
      <div class="product-card-body">
        <h3 class="product-card-title">${cat.name}</h3>
        <span class="product-card-capacity">${cat.capacityRange}</span>
        <p class="product-card-desc">${cat.description}</p>
        <div class="product-card-tags">
          ${cat.applications.map(app => `<span class="product-tag">${app}</span>`).join('')}
        </div>
        <a href="#contact" class="btn btn-accent product-quote-btn" data-product="${cat.id}">Request Quote</a>
      </div>
    </div>
  `).join('');

  // Add filter functionality
  const pills = filtersContainer.querySelectorAll('.filter-pill');
  const cards = grid.querySelectorAll('.product-card');

  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      // Update active pill
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const filter = pill.dataset.filter;

      cards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.classList.remove('hidden');
          card.classList.remove('filtering-out');
          card.classList.add('filtering-in');
          // Remove animation class after it completes
          setTimeout(() => card.classList.remove('filtering-in'), 400);
        } else {
          card.classList.add('filtering-out');
          setTimeout(() => {
            card.classList.add('hidden');
            card.classList.remove('filtering-out');
          }, 300);
        }
      });
    });
  });

  // Product quote buttons - pre-fill form
  grid.addEventListener('click', (e) => {
    const quoteBtn = e.target.closest('.product-quote-btn');
    if (quoteBtn) {
      e.preventDefault();
      const productId = quoteBtn.dataset.product;
      const select = document.getElementById('product-interest');
      if (select) {
        select.value = productId;
      }
      // Smooth scroll to contact
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', renderProducts);
