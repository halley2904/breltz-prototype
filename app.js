const demoRows = [
  { product: 'Commuter 28L', sku: 'Laptop backpack · V2', channel: 'Website', colour: 'Black', reason: 'Size / fit', count: 84 },
  { product: 'Commuter 28L', sku: 'Laptop backpack · V2', channel: 'Website', colour: 'Sage Green', reason: 'Not as expected', count: 63 },
  { product: 'Commuter 28L', sku: 'Laptop backpack · V2', channel: 'Myntra', colour: 'Dusty Rose', reason: 'Colour differs', count: 47 },
  { product: 'Commuter 28L', sku: 'Laptop backpack · V2', channel: 'Amazon', colour: 'Black', reason: 'Other / unspecified', count: 24 },
  { product: 'Voyager 40L', sku: 'Travel backpack', channel: 'Website', colour: 'Sage Green', reason: 'Size / fit', count: 32 },
  { product: 'Daypack 18L', sku: 'Everyday backpack', channel: 'Myntra', colour: 'Dusty Rose', reason: 'Not as expected', count: 18 },
];

const screens = ['overview', 'explorer', 'investigation', 'review'];
const screenTitles = { overview: 'Overview', explorer: 'Return explorer', investigation: 'Commuter 28L investigation', review: 'Creative & listing review' };
function navigate(screen) {
  if (!screens.includes(screen)) return;
  document.querySelectorAll('.screen').forEach(el => el.classList.toggle('active', el.id === `screen-${screen}`));
  document.querySelectorAll('.nav-item').forEach(el => el.classList.toggle('active', el.dataset.screen === screen || (screen === 'investigation' && el.dataset.screen === 'investigation')));
  document.getElementById('crumb-current').textContent = screenTitles[screen];
  history.replaceState(null, '', `#${screen}`);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
document.querySelectorAll('[data-screen]').forEach(el => el.addEventListener('click', () => navigate(el.dataset.screen)));
document.querySelectorAll('[data-go]').forEach(el => el.addEventListener('click', () => navigate(el.dataset.go)));
document.querySelectorAll('.bar-group').forEach(el => el.addEventListener('click', () => {
  document.getElementById('filter-channel').value = el.querySelector('span').textContent;
  renderRows(); navigate('explorer');
}));

const productFilter = document.getElementById('filter-product');
const channelFilter = document.getElementById('filter-channel');
const colourFilter = document.getElementById('filter-colour');
const reasonFilter = document.getElementById('filter-reason');
function renderRows() {
  const filters = [productFilter.value, channelFilter.value, colourFilter.value, reasonFilter.value];
  const matches = demoRows.filter(row => [row.product, row.channel, row.colour, row.reason].every((value, i) => filters[i] === 'all' || filters[i] === value));
  document.getElementById('result-count').textContent = matches.length;
  document.getElementById('showing-count').textContent = matches.length;
  document.getElementById('returns-body').innerHTML = matches.length ? matches.map(row => {
    const drilldown = row.product === 'Commuter 28L'
      ? '<button class="open-row" aria-label="Open Commuter 28L investigation">→</button>'
      : '<span class="not-included">Not included</span>';
    return `<tr data-row-product="${row.product}"><td><b>${row.product}</b><small>${row.sku}</small></td><td>${row.channel}</td><td>${row.colour}</td><td><span class="reason-pill">${row.reason}</span></td><td><span class="demo-count">${row.count}</span></td><td>${drilldown}</td></tr>`;
  }).join('') : '<tr><td colspan="6" class="empty-row">No illustrative rows match these filters.</td></tr>';
  document.querySelectorAll('#returns-body tr[data-row-product]').forEach(row => row.addEventListener('click', () => {
    const product = row.dataset.rowProduct;
    if (product === 'Commuter 28L') navigate('investigation');
    else showToast(`Detailed investigation for ${product} is not included in this prototype.`);
  }));
}
[productFilter, channelFilter, colourFilter, reasonFilter].forEach(el => el.addEventListener('change', renderRows));
document.getElementById('reset-filters').addEventListener('click', () => {
  [productFilter, channelFilter, colourFilter, reasonFilter].forEach(el => el.value = 'all'); renderRows();
});

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast'); toast.textContent = message; toast.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}
const reviewState = { claim: null, myntra: null };
function setReview(kind, state, label, owner) {
  reviewState[kind] = { state, label, owner };
  const status = document.getElementById(`status-${kind}`);
  status.textContent = 'Decision recorded'; status.className = 'review-status recorded';
  document.getElementById(`queue-${kind}`).textContent = `Decision: ${label} · Owner: ${owner}`;
  const dot = document.getElementById(`dot-${kind}`);
  dot?.classList.remove('amber-dot');
  dot?.classList.add('recorded-dot');
  showToast(`${kind === 'claim' ? 'Creative claim' : 'Myntra listing'} decision and owner saved locally.`);
}
document.getElementById('save-claim').addEventListener('click', () => {
  const select = document.getElementById('claim-action');
  if (select.value === 'pending') { showToast('Choose a review action first.'); return; }
  setReview('claim', select.value, select.options[select.selectedIndex].text, document.getElementById('claim-owner').value);
});
document.getElementById('save-myntra').addEventListener('click', () => {
  const select = document.getElementById('myntra-action');
  if (select.value === 'pending') { showToast('Choose a review action first.'); return; }
  setReview('myntra', select.value, select.options[select.selectedIndex].text, document.getElementById('myntra-owner').value);
});
document.getElementById('review-reset').addEventListener('click', () => {
  ['claim', 'myntra'].forEach(kind => {
    reviewState[kind] = null;
    const status = document.getElementById(`status-${kind}`); status.textContent = 'Needs review'; status.className = 'review-status pending';
    document.getElementById(`queue-${kind}`).textContent = 'Needs review';
    const dot = document.getElementById(`dot-${kind}`);
    dot?.classList.remove('recorded-dot');
    dot?.classList.add('amber-dot');
    document.getElementById(`${kind}-action`).value = 'pending';
    document.getElementById(`${kind}-owner`).value = kind === 'claim' ? 'Product + Growth' : 'Marketplace + Product';
  });
  showToast('Review state reset.');
});
document.querySelector('.notice-close')?.addEventListener('click', e => e.currentTarget.closest('.notice').remove());
renderRows();
const initialScreen = location.hash.slice(1);
if (screens.includes(initialScreen)) navigate(initialScreen);
