const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => Array.from((root||document).querySelectorAll(sel));

/* dataset for landing (matching properties.js entries) */
const PROPERTIES = [
  { id:1, title:"New York, Brooklyn", city:"New York", price:330000, beds:3, baths:2, sqft:2500, image:"assets/property1.jpg", category:"Private House", description:"Beautiful modern private house in Brooklyn with spacious living areas and sunlight-filled rooms.", agentPhone:"+254741491775", agentEmail:"meshackkiboma7@gmail.com" },
  { id:2, title:"Los Angeles, Acton", city:"Los Angeles", price:640000, beds:4, baths:3, sqft:3500, image:"assets/property2.jpg", category:"Executive Hotel", description:"Luxury villa-like property near Acton with a modern design and top finishes.", agentPhone:"+254741491775", agentEmail:"meshackkiboma7@gmail.com" },
  { id:3, title:"Chicago, Uptown", city:"Chicago", price:880000, beds:5, baths:4, sqft:4200, image:"assets/property3.jpg", category:"Apartments", description:"Expansive apartment complex unit with panoramic city views and contemporary styling.", agentPhone:"+254741491775", agentEmail:"meshackkiboma7@gmail.com" }
];

document.addEventListener('DOMContentLoaded', () => {
  // year
  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();

  // render landing thumbnails (in case you need dynamic re-render)
  // attach handlers for More info buttons
  $$('.moreinfo-btn').forEach(btn => btn.addEventListener('click', openPropertyModalFromButton));

  // feature More info buttons
  $$('.feature-more').forEach(btn => btn.addEventListener('click', (e) => {
    const key = e.currentTarget.dataset.feature;
    openFeatureModal(key);
  }));

  // modal close
  $('#modalClose')?.addEventListener('click', closeModal);
  $('#modalOverlay')?.addEventListener('click', (ev) => { if(ev.target === $('#modalOverlay')) closeModal(); });

  // smooth scroll anchors
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (ev) => {
      const target = document.querySelector(a.getAttribute('href'));
      if(target){
        ev.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });

  // newsletter form
  const newsletterForm = document.getElementById('newsletterForm');
  if(newsletterForm){
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = newsletterForm.name.value.trim();
      const email = newsletterForm.email.value.trim();
      const msg = newsletterForm.querySelector('.newsletter__msg');
      if(!name || !email || !email.includes('@')){
        msg.style.color = 'crimson';
        msg.textContent = 'Please enter a valid name and email.';
        return;
      }
      msg.style.color = 'green';
      msg.textContent = 'Thanks! You are now subscribed.';
      newsletterForm.reset();
      setTimeout(()=> msg.textContent = '', 4000);
    });
  }

  // attach footer interactions for Guides/Careers (open modal)
  $('#footerGuides')?.addEventListener('click', (e) => { e.preventDefault(); openGuidesModal(); });
  $('#footerCareers')?.addEventListener('click', (e) => { e.preventDefault(); openCareersModal(); });

  // animate on scroll setup
  attachAnimateOnScroll();

  // hero image parallax
  const heroImage = document.querySelector('.hero__image');
  if(heroImage){
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      const y = Math.max(-20, Math.min(20, scrolled * 0.08));
      heroImage.style.transform = `translateY(${y}px) scale(1.02)`;
    }, {passive:true});
  }
});

/* modal helpers for landing */
function openPropertyModalFromButton(e){
  const id = Number(e.currentTarget.dataset.id);
  const p = PROPERTIES.find(x => x.id === id);
  if(!p) return;
  const msg = `Hello, I'm interested in ${p.title}. Could you provide more details?`;
  const wa = `https://wa.me/${p.agentPhone}?text=${encodeURIComponent(msg)}`;
  const html = `
    <h3 id="modalTitle">${p.title}</h3>
    <img src="${p.image}" alt="${p.title}">
    <p><strong>Price:</strong> $${p.price.toLocaleString()}</p>
    <p><strong>Beds:</strong> ${p.beds} &nbsp; <strong>Baths:</strong> ${p.baths} &nbsp; <strong>Size:</strong> ${p.sqft} sqft</p>
    <p class="muted">${p.description}</p>
    <p><strong>Agent:</strong> <a href="mailto:${p.agentEmail}">${p.agentEmail}</a></p>
    <div style="margin-top:12px;display:flex;gap:8px;">
      <a class="btn btn--dark" href="${wa}" target="_blank" rel="noopener">Contact Agent</a>
      <button class="btn" id="modalCloseAction">Close</button>
    </div>
  `;
  openModal(html);
  setTimeout(()=> { document.getElementById('modalCloseAction')?.addEventListener('click', closeModal); }, 8);
}

function openFeatureModal(key){
  let title='', image='', htmlDesc='';
  if(key === 'guarantee'){ title='Our Guarantee'; image='assets/feature1.jpg'; htmlDesc='<p>We provide best services with guarantee. Our team works closely with you to ensure satisfaction.</p>'; }
  else if(key === 'bestprice'){ title='Best Price'; image='assets/feature2.jpg'; htmlDesc='<p>We provide the best price with customer satisfaction as priority. We will find a plan that fits your needs.</p>'; }
  else { title='Our Process'; image='assets/feature3.jpg'; htmlDesc='<ol><li>Choose your type</li><li>See the property directly</li><li>Complete purchase</li></ol>'; }

  const html = `<h3 id="modalTitle">${title}</h3>
    <img src="${image}" alt="${title}">
    ${htmlDesc}
    <div style="margin-top:12px;display:flex;gap:8px;">
      <a class="btn btn--dark" href="mailto:info@novaraestates.com">Contact</a>
      <button class="btn" id="modalCloseAction">Close</button>
    </div>`;
  openModal(html);
  setTimeout(()=> { document.getElementById('modalCloseAction')?.addEventListener('click', closeModal); }, 8);
}

function openModal(htmlContent){
  const overlay = document.getElementById('modalOverlay');
  const content = document.getElementById('modalContent');
  if(!overlay || !content) return;
  content.innerHTML = htmlContent;
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden','false');
}
function closeModal(){
  const overlay = document.getElementById('modalOverlay');
  if(!overlay) return;
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden','true');
  $('#modalContent').innerHTML = '';
}

/* guides & careers modals */
function openGuidesModal(){
  const html = `<h3 id="modalTitle">Guides & Instructions</h3>
    <p class="muted">Helpful guides about buying, selling, renting.</p>
    <ul><li>How to prepare your home for sale</li><li>How to evaluate a property</li></ul>
    <div style="margin-top:12px;display:flex;gap:8px;"><button class="btn" id="modalCloseAction">Close</button></div>`;
  openModal(html);
  setTimeout(()=> { $('#modalCloseAction')?.addEventListener('click', closeModal); }, 8);
}
function openCareersModal(){
  const html = `<h3 id="modalTitle">Careers</h3>
    <p class="muted">Currently there are no open positions. Please check back later.</p>
    <div style="margin-top:12px;display:flex;gap:8px;"><button class="btn" id="modalCloseAction">Close</button></div>`;
  openModal(html);
  setTimeout(()=> { $('#modalCloseAction')?.addEventListener('click', closeModal); }, 8);
}

/* animate-on-scroll (IntersectionObserver) and counters */
function attachAnimateOnScroll(){
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){ entry.target.classList.add('in-view'); const counters = entry.target.querySelectorAll('[data-target]'); counters.forEach(c=> startCounter(c)); }
    });
  }, {threshold: 0.18});
  $$('.animate-on-scroll').forEach(el => observer.observe(el));
}
function startCounter(node){
  if(node.dataset.started) return;
  node.dataset.started = '1';
  const target = parseInt(node.dataset.target,10) || 0;
  const duration = 1200; const start = performance.now();
  function tick(ts){
    const progress = Math.min((ts - start) / duration, 1);
    const val = Math.floor(progress * target);
    node.textContent = (target >= 1000) ? `${Math.floor(val/1000)}k+` : val;
    if(progress < 1) requestAnimationFrame(tick);
    else node.textContent = (target >= 1000) ? `${Math.floor(target/1000)}k+` : target;
  }
  requestAnimationFrame(tick);
}
