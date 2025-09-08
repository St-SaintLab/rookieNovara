/* properties.js
   - Maintains the PROPERTIES dataset
   - Renders search results based on ?q= query param
   - Filters by category client-side (no refresh)
   - Contact actions open WhatsApp with prefilled, URI-encoded message and mailto for email

   IMPORTANT: agentPhone values are digits-only (no '+' characters).
   Example: "254701234567" (Kenya country code included, digits only).
*/

/* ===== helpers ===== */
const $ = (sel, r = document) => r.querySelector(sel);
const $$ = (sel, r = document) => Array.from((r || document).querySelectorAll(sel));

/* ===== DATASET =====
   Each property includes: id, title, city, price, beds, baths, sqft, image, category, description, agentPhone, agentEmail
   NOTE: agentPhone must be digits only (no '+').
*/
const PROPERTIES = [
  {
    id: 1,
    title: "New York, Brooklyn",
    city: "New York",
    price: 330000,
    beds: 3,
    baths: 2,
    sqft: 2500,
    image: "assets/property1.jpg",
    category: "Private House",
    description: "Beautiful modern private house in Brooklyn with spacious living areas and sunlight-filled rooms.",
    agentPhone: "254741491775",         // digits only (example: Kenya +254701234567 -> 254701234567)
    agentEmail: "meshackkiboma7@gmail.com"
  },
  {
    id: 2,
    title: "Los Angeles, Acton",
    city: "Los Angeles",
    price: 640000,
    beds: 4,
    baths: 3,
    sqft: 3500,
    image: "assets/property2.jpg",
    category: "Executive Hotel",
    description: "Luxury villa-like property near Acton with a modern design and top finishes.",
    agentPhone: "254741491775",
    agentEmail: "meshackkiboma7@gmail.com"
  },
  {
    id: 3,
    title: "Chicago, Uptown",
    city: "Chicago",
    price: 880000,
    beds: 5,
    baths: 4,
    sqft: 4200,
    image: "assets/property3.jpg",
    category: "Apartments",
    description: "Expansive apartment complex unit with panoramic city views and contemporary styling.",
    agentPhone: "254741491775",
    agentEmail: "meshackkiboma7@gmail.com"
  },
  {
    id: 4,
    title: "San Francisco, Downtown",
    city: "San Francisco",
    price: 720000,
    beds: 3,
    baths: 2,
    sqft: 2200,
    image: "assets/property4.jpg",
    category: "Popular",
    description: "Popular downtown unit with close access to amenities and transit.",
    agentPhone: "254741491775",
    agentEmail: "meshackkiboma7@gmail.com"
  },
  {
    id: 5,
    title: "Miami, South Beach",
    city: "Miami",
    price: 550000,
    beds: 2,
    baths: 2,
    sqft: 1600,
    image: "assets/property5.jpg",
    category: "Private Room",
    description: "Stylish ocean-adjacent unit with modern finishes and great rental potential.",
    agentPhone: "254741491775",
    agentEmail: "meshackkiboma7@gmail.com"
  }
];

/* ===== utilities ===== */
function getQueryParam(name) {
  const params = new URLSearchParams(location.search);
  return params.get(name) || '';
}
function formatCurrency(n) {
  return `$${Number(n).toLocaleString()}`;
}
function whatsappUrl(phone, text) {
  // phone must be digits only (no '+'). text must be URI encoded.
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

/* ===== render list (main) ===== */
function renderPropertiesList(items) {
  const container = $('#propertiesList');
  if (!container) return;
  container.innerHTML = '';

  if (!items || items.length === 0) {
    container.innerHTML = `<p class="muted">No properties found for your search.</p>`;
    return;
  }

  items.forEach(p => {
    const card = document.createElement('article');
    card.className = 'property-card';
    card.innerHTML = `
      <div class="price-ribbon">${formatCurrency(p.price)}</div>
      <img src="${p.image}" alt="${p.title}" />
      <div class="property-card__body">
        <h4>${p.title}</h4>
        <p class="muted">${p.beds} beds • ${p.baths} baths • ${p.sqft} sqft</p>
        <p class="muted small">Category: ${p.category}</p>
        <div style="margin-top:10px;display:flex;gap:8px;">
          <button class="btn btn--small moreinfo-btn" data-id="${p.id}">More info</button>
          <button class="btn btn--small contact-btn" data-phone="${p.agentPhone}" data-title="${encodeURIComponent(p.title)}">Contact</button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });

  // attach hooks for buttons
  $$('.moreinfo-btn').forEach(btn => btn.addEventListener('click', (e) => {
    const id = Number(e.currentTarget.dataset.id);
    openPropertyModal(id);
  }));

  $$('.contact-btn').forEach(btn => btn.addEventListener('click', (e) => {
    const phone = e.currentTarget.dataset.phone;
    const title = decodeURIComponent(e.currentTarget.dataset.title || '');
    const msg = `Hello, I'm interested in ${title}. Could you provide more details?`;
    // open WhatsApp in new tab; phone is digits-only; text is URI-encoded inside whatsappUrl
    window.open(whatsappUrl(phone, msg), '_blank');
  }));
}

/* ===== modal: open property details ===== */
function openPropertyModal(id) {
  const p = PROPERTIES.find(x => x.id === id);
  if (!p) return;
  const overlay = $('#modalOverlay');
  const content = $('#modalContent');
  if (!overlay || !content) return;

  content.innerHTML = `
    <h3 id="modalTitle">${p.title}</h3>
    <img src="${p.image}" alt="${p.title}">
    <p><strong>Price:</strong> ${formatCurrency(p.price)}</p>
    <p><strong>Beds:</strong> ${p.beds} &nbsp; <strong>Baths:</strong> ${p.baths} &nbsp; <strong>Size:</strong> ${p.sqft} sqft</p>
    <p class="muted">${p.description}</p>
    <p><strong>Agent:</strong> <a href="mailto:${p.agentEmail}">${p.agentEmail}</a></p>
    <div style="margin-top:12px;display:flex;gap:8px;">
      <button class="btn btn--dark" id="modalContactBtn">Contact Agent</button>
      <button class="btn" id="modalCloseAction">Close</button>
    </div>
  `;
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');

  // attach modal inner button actions
  setTimeout(() => {
    $('#modalCloseAction')?.addEventListener('click', closeModal);
    $('#modalContactBtn')?.addEventListener('click', () => {
      const msg = `Hello, I'm interested in ${p.title}. Could you provide more details?`;
      window.open(whatsappUrl(p.agentPhone, msg), '_blank');
    });
  }, 10);
}

function closeModal() {
  const overlay = $('#modalOverlay');
  if (!overlay) return;
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  $('#modalContent').innerHTML = '';
}

/* ===== filters hookup ===== */
function setupFilters(initialItems) {
  $$('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const cat = btn.dataset.cat;
      $$('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
      if (cat === 'All') renderPropertiesList(initialItems);
      else renderPropertiesList(initialItems.filter(p => p.category === cat || (cat === 'Popular' && p.category === 'Popular')));
    });
  });
}

/* ===== boot: handle ?q= param, render results, attach events ===== */
document.addEventListener('DOMContentLoaded', () => {
  const q = getQueryParam('q').trim();
  let results;
  if (!q) {
    results = PROPERTIES.slice();
  } else {
    const low = q.toLowerCase();
    results = PROPERTIES.filter(p => p.city.toLowerCase().includes(low) || p.title.toLowerCase().includes(low));
  }

  renderPropertiesList(results);
  setupFilters(PROPERTIES);

  // modal close hooks (overlay close & button)
  $('#modalClose')?.addEventListener('click', closeModal);
  $('#modalOverlay')?.addEventListener('click', (e) => {
    if (e.target === $('#modalOverlay')) closeModal();
  });
});
