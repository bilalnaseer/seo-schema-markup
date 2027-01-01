/* ==========================================================================
   home-generator.js — quick generator on the homepage: pick a type, fill a few
   fields, copy the snippet. The full generators cover every other property.
   ========================================================================== */
import { boot, el, prune, renderJsonInto, copyText, asScriptTag } from './shared.js';
import { validateObject, summarize } from './validator.js';

boot();

const TYPES = {
  LocalBusiness: {
    href: '/local-business-schema-generator/',
    fields: [['name', 'Business name', 'Joe’s Pizza'], ['street', 'Street address', '12 Main St'], ['city', 'City', 'Austin'], ['country', 'Country code', 'US'], ['phone', 'Phone', '+1-512-555-0100']],
    build: (v) => ({ name: v.name, telephone: v.phone, address: (v.street || v.city || v.country) ? { '@type': 'PostalAddress', streetAddress: v.street, addressLocality: v.city, addressCountry: v.country } : undefined }),
  },
  Product: {
    href: '/product-schema-generator/',
    fields: [['name', 'Product name', 'Wireless Headphones'], ['price', 'Price', '79.99'], ['currency', 'Currency code', 'USD'], ['image', 'Image URL', 'https://example.com/photo.jpg', 'url']],
    build: (v) => ({ name: v.name, image: v.image, offers: v.price ? { '@type': 'Offer', price: v.price, priceCurrency: v.currency || 'USD' } : undefined }),
  },
  Article: {
    href: '/article-schema-generator/',
    fields: [['headline', 'Headline', 'How to brew better coffee'], ['author', 'Author name', 'Jane Doe'], ['date', 'Date published', '', 'date'], ['image', 'Image URL', 'https://example.com/photo.jpg', 'url']],
    build: (v) => ({ headline: v.headline, image: v.image, datePublished: v.date, author: v.author ? { '@type': 'Person', name: v.author } : undefined }),
  },
  Organization: {
    href: '/organization-schema-generator/',
    fields: [['name', 'Organization name', 'Acme Inc.'], ['url', 'Website URL', 'https://example.com', 'url'], ['logo', 'Logo URL', 'https://example.com/logo.png', 'url'], ['profile', 'Social profile URL', 'https://linkedin.com/company/acme', 'url']],
    build: (v) => ({ name: v.name, url: v.url, logo: v.logo, sameAs: v.profile ? [v.profile] : undefined }),
  },
};

const chips = document.querySelectorAll('[data-type]');
const form = document.getElementById('quickForm');
const code = document.getElementById('quickCode');
const status = document.getElementById('quickStatus');
const copy = document.getElementById('copyScript');
const full = document.getElementById('quickFull');
const values = {};
let type = 'LocalBusiness';
let snippet = '';

function render() {
  const t = TYPES[type];
  const data = prune(t.build(values[type] || {})) || {};
  const obj = { '@context': 'https://schema.org', '@type': type, ...data };
  // "<" is escaped so typed text can't close the <script> tag early.
  snippet = asScriptTag(renderJsonInto(code, obj).replace(/</g, '\\u003c'));

  const started = Object.keys(data).length > 0;
  const { errors } = summarize(validateObject(obj, { skipRootRecommended: true }));
  copy.disabled = !started || errors > 0;
  copy.style.opacity = copy.disabled ? '.5' : '';
  copy.style.cursor = copy.disabled ? 'not-allowed' : '';
  status.textContent = !started ? 'Start typing and your code appears here.'
    : errors ? 'Almost there: fill in the ' + (type === 'LocalBusiness' ? 'name, street, city and country.' : 'first field.')
    : '✓ Ready to copy. Paste it into your page’s HTML.';
}

function draw() {
  const store = values[type] || (values[type] = {});
  form.replaceChildren(...TYPES[type].fields.map(([name, label, example, kind]) => {
    const input = el('input', { id: 'q_' + name, name, type: kind || 'text', placeholder: example });
    input.value = store[name] || '';
    input.addEventListener('input', () => { store[name] = input.value; render(); });
    return el('div', { class: 'field' }, [el('label', { for: 'q_' + name }, [label]), input]);
  }));
  chips.forEach((c) => {
    const on = c.dataset.type === type;
    c.className = 'btn btn-sm ' + (on ? 'btn-primary' : 'btn-ghost');
    c.setAttribute('aria-pressed', String(on));
  });
  full.href = TYPES[type].href;
  render();
}

chips.forEach((c) => c.addEventListener('click', () => { type = c.dataset.type; draw(); }));
form.addEventListener('submit', (e) => e.preventDefault());
copy.addEventListener('click', () => copyText(snippet, 'Schema code copied'));
draw();
