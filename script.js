/* ------------------------------------------------------------------
   Content lives here. Edit these arrays to update the site.
   ------------------------------------------------------------------ */

// Quote builder: each need adds its line items to the quote.
const NEEDS = [
  { id: 'roadmap', label: 'Discovery and transformation roadmaps', on: true, lines: [
    { item: 'Discovery workshops and 3-year roadmaps to one quoting platform', at: 'nVent, SPX Flow' },
    { item: 'Future-state process design, estimates and phased timelines', at: 'nVent, SPX Flow' }] },
  { id: 'arch', label: 'Solution design and blueprints', lines: [
    { item: 'Blueprints, functional and technical specifications', at: 'Schlumberger' },
    { item: 'Configuration and pricing model overhaul', at: 'Exo Imaging' }] },
  { id: 'impl', label: 'End-to-end implementations', on: true, lines: [
    { item: 'Five full-lifecycle CPQ implementations across five global product lines', at: 'Schlumberger' },
    { item: 'Took a project near its critical path through to go-live', at: 'Pregis Innovative' }] },
  { id: 'price', label: 'Pricing and approval workflows', lines: [
    { item: 'Pricing, gross profit calculations and automated approvals', at: 'Toyota Material Handling' },
    { item: 'Redesigned approval matrices and removed redundant statuses', at: 'Pregis Innovative' }] },
  { id: 'integ', label: 'ERP and API integration', on: true, lines: [
    { item: 'SAP S/4HANA product data into SAP CPQ without mapping errors', at: 'Grundfos' },
    { item: 'Custom currency conversion APIs', at: 'Grundfos' },
    { item: 'Custom APIs to back-end systems through SAP CPI', at: 'Schlumberger' }] },
  { id: 'scale', label: 'Performance on large quotes', lines: [
    { item: 'Mass quote item upload that removed reconfiguration bottlenecks', at: 'Grundfos' },
    { item: 'Script benchmarking for quotes over 200 line items', at: 'Grundfos' }] },
  { id: 'data', label: 'Reporting and analytics', lines: [
    { item: 'Embedded Google Charts dashboards on won-quote data', at: 'Schlumberger' },
    { item: 'SQL reporting for real-time quote visibility', at: 'Toyota Material Handling' }] },
  { id: 'people', label: 'Stakeholder playbacks and QA', lines: [
    { item: 'Functional designs, QA triage and sprint playbacks with stakeholders', at: 'United Farmers of Alberta' },
    { item: 'User stories and stakeholder playback sessions', at: 'Insight Enterprises' }] }
];

// Past projects.
const WORK = [
  { when: 'Sep 2025–now, Avanade', name: 'Toyota Material Handling', text: 'Leading enhancements to pricing, gross profit calculations and automated approvals, with JavaScript automation and faster SQL reporting.' },
  { when: 'May 2023–Aug 2025, Avanade', name: 'Grundfos', text: 'Designed and shipped a mass quote upload, integrated S/4HANA product data, and built currency APIs tuned for 200+ line quotes.' },
  { when: 'VASS Canada', name: 'Schlumberger', text: 'Five full-lifecycle CPQ implementations, from blueprints to custom APIs, pricing logic, document templates and embedded analytics.' },
  { when: 'VASS Canada', name: 'Pregis Innovative', text: 'Took over an active implementation near its critical path and drove it to go-live, redesigning approvals and UI scripts.' },
  { when: 'VASS Canada', name: 'Exo Imaging', text: 'Overhauled configuration and pricing models with the chief solution architect to make the system faster and simpler.' },
  { when: 'VASS Canada', name: 'nVent and SPX Flow', text: 'Ran discovery workshops and delivered 3-year roadmaps to consolidate legacy quoting tools into one SAP CPQ architecture.' },
  { when: 'VASS Canada', name: 'SAP Commerce programs', text: 'Business analyst for United Farmers of Alberta and Insight Enterprises: functional designs, QA triage and sprint playbacks.' }
];

// Side projects. Replace the placeholders with { name, text, link }.
const SIDE = [
  { name: 'Side project coming soon', text: 'One line on what it does, the stack, and a link to try it.', placeholder: true },
  { name: 'Side project coming soon', text: 'A good spot for an AI experiment, like an assistant for quote configuration.', placeholder: true },
  { name: 'Side project coming soon', text: 'One line on what it does, the stack, and a link to try it.', placeholder: true }
];

/* ------------------------------------------------------------------ */
{
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const picked = new Set(NEEDS.filter((n) => n.on).map((n) => n.id));
  let approved = false;

  $('opts').innerHTML = NEEDS.map((n) =>
    `<button class="opt" type="button" data-id="${esc(n.id)}" aria-pressed="${picked.has(n.id)}"><span class="box" aria-hidden="true"></span><span>${esc(n.label)}</span></button>`
  ).join('');

  function render() {
    const lines = NEEDS.filter((n) => picked.has(n.id)).flatMap((n) => n.lines);
    $('lines').innerHTML = lines.map((l) => `<li class="line"><b>${esc(l.item)}</b><span>${esc(l.at)}</span></li>`).join('');
    $('empty').hidden = lines.length > 0;
    $('count').textContent = lines.length;
    const clients = new Set(lines.flatMap((l) => l.at.split(', ')));
    $('clients').textContent = clients.size;
    $('approve').disabled = lines.length === 0;
    $('approve').hidden = approved;
    $('approved').hidden = !approved;
    $('stamp').hidden = !approved;
    $('status').textContent = approved ? 'Approved' : 'Draft';
    $('status').classList.toggle('ok', approved);
    for (const b of document.querySelectorAll('.opt')) b.setAttribute('aria-pressed', picked.has(b.dataset.id));
  }

  $('opts').addEventListener('click', (e) => {
    const b = e.target.closest('.opt');
    if (!b) return;
    const id = b.dataset.id;
    picked.has(id) ? picked.delete(id) : picked.add(id);
    approved = false;
    render();
  });
  $('approve').addEventListener('click', () => { approved = true; render(); $('approved').querySelector('a').focus(); });
  $('reset').addEventListener('click', () => { approved = false; render(); $('approve').focus(); });
  render(); // fill the quote first, so nothing below can leave it empty

  const card = (c) => `<article class="card${c.placeholder ? ' slot' : ''}">${c.when ? `<span class="when">${esc(c.when)}</span>` : ''}<h3>${c.link ? `<a href="${esc(c.link)}">${esc(c.name)}</a>` : esc(c.name)}</h3><p>${esc(c.text)}</p></article>`;
  $('work-grid').innerHTML = WORK.map(card).join('');
  if ($('side-grid')) $('side-grid').innerHTML = SIDE.map(card).join('');

  // Contact form: sends through Formspree so your email address stays private.
  const form = $('form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const note = $('form-note');
    const btn = form.querySelector('button');
    if (form.action.includes('YOUR_FORM_ID')) { note.textContent = 'The form is not connected yet. Please reach me on LinkedIn for now.'; return; }
    btn.disabled = true;
    note.textContent = 'Sending…';
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      note.textContent = 'Message sent. Thanks, I’ll get back to you soon.';
    } catch (err) {
      note.textContent = 'That didn’t send. Please try again, or message me on LinkedIn.';
    } finally {
      btn.disabled = false;
    }
  });

  render();
}
