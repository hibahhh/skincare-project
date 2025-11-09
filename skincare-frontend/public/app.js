// Plain JS frontend that calls the backend API
const API_BASE = (location.hostname === 'localhost') ? 'http://localhost:5000' : '';

function createNode(tag, attrs={}, ...children){
  const el = document.createElement(tag);
  for(const k in attrs){
    if(k === 'class') el.className = attrs[k];
    else if(k.startsWith('on') && typeof attrs[k] === 'function') el.addEventListener(k.substring(2).toLowerCase(), attrs[k]);
    else el.setAttribute(k, attrs[k]);
  }
  for(const c of children) if(typeof c === 'string') el.appendChild(document.createTextNode(c)); else if(c) el.appendChild(c);
  return el;
}

function formatPrice(p){ return '$' + p.toFixed(2); }

async function fetchProducts(){
  try{
    const res = await fetch(API_BASE + '/api/products');
    const json = await res.json();
    return json;
  }catch(err){
    console.error('Failed to fetch products', err);
    return [];
  }
}

function ProductCard(p){
  const img = createNode('img', { src: p.image, alt: p.name });
  const title = createNode('h3', {}, p.name);
  const desc = createNode('p', {}, p.description);
  const price = createNode('div', { class: 'price' }, formatPrice(p.price));
  const btn = createNode('a', { href:'#', class:'btn', onclick: (e)=>{ e.preventDefault(); alert('Added "'+p.name+'" to cart (demo)'); } }, 'Add to cart');
  const card = createNode('div', { class:'card' }, img, title, desc, price, btn);
  return card;
}

async function render(){
  const root = document.getElementById('root');
  root.innerHTML = '';
  const header = createNode('header', {}, 
    createNode('div', { class:'brand' }, createNode('div', { class:'logo' }, 'B'), createNode('div', {}, createNode('div', { style:'font-weight:700' }, 'Blossom Skin'), createNode('div', { class:'small' }, 'Gentle skincare — made pretty'))),
    createNode('nav', {}, createNode('a', { href:'#' }, 'Home'))
  );
  root.appendChild(header);

  const container = createNode('div', { class:'container' });
  const hero = createNode('section', { class:'hero' },
    createNode('div', { class:'left' }, createNode('h1', {}, 'Blossom Skin — Skincare Essentials'), createNode('p', { class:'lead' }, 'A demo skincare storefront with product list. Built for assignment submission.')),
    createNode('div', { class:'right' }, createNode('img', { src:'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=800&q=80&auto=format&fit=crop', style:'width:100%;border-radius:12px;object-fit:cover' }))
  );
  container.appendChild(hero);

  const productsWrap = createNode('div', { class:'grid', id:'products' }, 'Loading products...');
  container.appendChild(productsWrap);
  root.appendChild(container);

  const footer = createNode('footer', {}, createNode('div', {}, '© Blossom Skin — Section: YourSectionName | Group: 1'));
  root.appendChild(footer);

  const products = await fetchProducts();
  productsWrap.innerHTML = '';
  if(products && products.length){
    for(const p of products){
      productsWrap.appendChild(ProductCard(p));
    }
  } else {
    productsWrap.appendChild(createNode('div', {}, 'No products available.'));
  }
}

// Initialize
document.addEventListener('DOMContentLoaded', render);
