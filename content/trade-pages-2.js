// Ten trade pages rebuilt on 24 December 2026: electrician, HVAC, graphic design, flooring, cleaning, architect, wedding
// planning, photography, personal training and landscaping. Until now each had the same generic checklist and FAQ and about
// 200 words. Each entry replaces the page's own text; slug, label and name stay as in server.js.
// Prices in the examples are illustrations, not market rates. Rules and dates were read on the official pages named in the
// links on 24 December 2026 (CHECKED).
const { tpl, escapeHtml } = require('./helpers');
const { PRESETS } = require('./presets');

const UPDATED = '2026-12-24';
const CHECKED = '24 December 2026';
const SYMBOL = { GBP: '£', USD: '$' };
const money = (currency, n) => SYMBOL[currency] + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const out = (href, text) => '<a href="' + href + '" rel="nofollow noopener" target="_blank">' + text + '</a>';
const source = html => '<p><small>Source: ' + html + '. Read ' + CHECKED + '.</small></p>';

// The example quote as a table, worked out from the preset the tool loads, so the page and the tool cannot disagree.
function example(p) {
  let sub = 0;
  const rows = p.items.map(([text, qty, rate]) => {
    const amount = Math.round(qty * rate * 100) / 100;
    sub += amount;
    return '<tr><td>' + escapeHtml(text) + '</td><td class="n">' + qty + '</td><td class="n">' + money(p.currency, rate) + '</td><td class="n">' + money(p.currency, amount) + '</td></tr>';
  });
  const tax = Math.round(sub * p.taxRate) / 100;
  const foot = p.taxRate
    ? '<tr><td colspan="3">Subtotal</td><td class="n">' + money(p.currency, sub) + '</td></tr><tr><td colspan="3">' + p.taxLabel + ' at ' + p.taxRate + '%</td><td class="n">' + money(p.currency, tax) + '</td></tr><tr><td colspan="3"><strong>Total including ' + p.taxLabel + '</strong></td><td class="n"><strong>' + money(p.currency, sub + tax) + '</strong></td></tr>'
    : '<tr><td colspan="3"><strong>Total</strong></td><td class="n"><strong>' + money(p.currency, sub) + '</strong></td></tr>';
  return '<table><thead><tr><th>Description</th><th class="n">Qty</th><th class="n">Rate</th><th class="n">Amount</th></tr></thead><tbody>' + rows.join('') + foot + '</tbody></table>';
}

// seoUpdated is the older date in server.js; clearing it lets the sitemap use `updated`.
const page = o => Object.assign({ updated: UPDATED, published: '2026-09-02', custom: true, seoUpdated: undefined }, o);

// ---------------------------------------------------------------------------------------------------------------------
const ELECTRICIAN = page({
  title: 'Electrical Quote Template for Electricians (Free PDF)',
  desc: 'Free electrical quote template with two examples: price by the point, testing and certificates, making good and exclusions. Edit online, download a PDF.',
  h1: 'Electrical quote template for electricians',
  lead: 'Quote electrical work point by point, with testing, the certificate the client will get, making good and exclusions on their own lines. Load an example, change the lines to yours and download a PDF.',
  heroCta: { preset: 'electrician', label: 'Load an example electrical quote' },
  presetButtons: [{ key: 'electrician', label: 'Kitchen sockets and consumer unit' }, { key: 'electrician-shower', label: 'New shower circuit' }],
  presets: {
    'electrician-shower': {
      label: 'Electric shower circuit (example prices)', currency: 'GBP', taxRate: 0, taxLabel: 'VAT', validDays: 30,
      items: [
        ['New 10 mm² circuit for an electric shower, 14 m cable run through the loft', 1, 320],
        ['Shower isolator switch and RCBO in the consumer unit', 1, 85],
        ['Connect the shower supplied by you', 1, 60],
        ['Testing, certification and notification', 1, 110]
      ],
      notes: 'Plumbing, tiling and boxing in are not included.\nWe check that the main supply can carry the shower before we order anything.\nPayment: balance on completion. Valid for 30 days.'
    }
  },
  guide: `
<h2 id="example">Example: kitchen sockets and a new consumer unit</h2>
<p>This is the first example in the tool above. The prices are examples, not market rates.</p>
${example(PRESETS.electrician)}
<p>The client can see what the money buys: four sockets, one board, one set of tests. “Kitchen electrics” with a single figure next to it invites the question you did not want.</p>

<h2 id="certificate">Say which certificate the client will get</h2>
<p>In England, some electrical work in a home has to be notified under the Building Regulations. Planning Portal names a new circuit, a new consumer unit, and changes to a circuit in the space around a bath or shower. An electrician registered with a competent person scheme can certify this work and gives the client a Building Regulations Compliance Certificate and an Electrical Installation Certificate. If you are not registered, building control or a third-party certifier must be told before the work starts, and that fee belongs in your quote.</p>
<table>
<thead><tr><th>Work in a home</th><th>Notifiable in England?</th><th>Line to put in the quote</th></tr></thead>
<tbody>
<tr><td>Extra socket on an existing circuit, away from a bath or shower</td><td>No</td><td>Test the altered circuit and hand over the results</td></tr>
<tr><td>New circuit for a cooker, shower or immersion heater</td><td>Yes</td><td>Testing, certification and notification</td></tr>
<tr><td>New consumer unit</td><td>Yes</td><td>The same, with the number of circuits tested</td></tr>
<tr><td>Changes to a circuit around a bath or shower</td><td>Yes</td><td>Testing, certification and notification</td></tr>
</tbody></table>
${source(out('https://www.planningportal.co.uk/permission/common-projects/electrics/building-regulations', 'Planning Portal, electrics and the Building Regulations') + '. Wales, Scotland and Northern Ireland have their own rules')}

<h2 id="pricing">By the point, by the circuit or by the day</h2>
<ul>
<li><strong>By the point</strong> suits sockets, switches and lights. Say whether the price covers the faceplate and chasing the cable into the wall.</li>
<li><strong>By the circuit</strong> suits a cooker, a shower or an outbuilding, where the cable run matters more than the number of points.</li>
<li><strong>By the day</strong> suits fault finding and old wiring, when you cannot see the job before you start. Put a limit on it: “up to one day, then we call you”.</li>
</ul>

<h2 id="exclusions">What to leave out, in writing</h2>
${tpl('elec-exclusions', 'Exclusions and hidden faults', `Not included: plastering beyond filling the chases, painting, tiling, and moving furniture or floor coverings.

This price is for the work listed above. If testing shows a fault in the existing wiring, or the main earthing and bonding need to be upgraded, we will stop, show you the result and give you a written price before doing anything more.

If you buy the fittings yourself, please have them on site on the first morning. Our guarantee covers our work, not parts you supply.`)}
<p>If you are VAT registered, see <a href="/blog/vat-on-quotes-explained">how to show VAT on a quote</a>: a price that says nothing about VAT is read as including it.</p>`,
  faq: [
    { q: 'Do I need to mention Part P in a quote?', a: 'Name the result rather than the rule. Write that the work will be certified through your competent person scheme, or that building control will be notified and what that costs. For notifiable work in England the client should end up with a Building Regulations Compliance Certificate.' },
    { q: 'How do I quote when I cannot see the wiring?', a: 'Give a fixed price for the part you can see, and a day rate with a limit for opening up and fault finding. Say in the quote that anything else is priced in writing first.' },
    { q: 'How do I quote a full rewire?', a: 'List the circuits and the number of points in each room, then put the consumer unit, testing and certification, and making good on separate lines. Say whether the house can be lived in during the work and who lifts the floors.' },
    { q: 'Should an electrical quote list the parts?', a: 'List the parts the client will see or may want to choose, such as faceplates, light fittings and the make of the consumer unit. Cable, clips and boxes can be one materials line.' }
  ]
});

// ---------------------------------------------------------------------------------------------------------------------
const HVAC = page({
  title: 'HVAC Quote Template: Free PDF with Example Quote',
  desc: 'Free HVAC quote template with two examples: equipment by model, labor, permit, refrigerant and warranties, and why the federal tax credit is out.',
  h1: 'HVAC quote template with an example quote',
  lead: 'Quote an HVAC replacement or repair with the exact equipment, the labor, the permit and both warranties on separate lines. Load an example, change the lines to yours and download a PDF.',
  heroCta: { preset: 'hvac', label: 'Load an example HVAC quote' },
  presetButtons: [{ key: 'hvac', label: 'Replace a central air conditioner' }, { key: 'hvac-repair', label: 'Repair visit' }],
  presets: {
    'hvac-repair': {
      label: 'Air conditioner repair (example prices)', currency: 'USD', taxRate: 0, taxLabel: 'Sales tax', validDays: 15,
      items: [
        ['Diagnostic visit', 1, 95],
        ['Replace dual run capacitor, part and labor', 1, 185],
        ['Clean condenser coil', 1, 120],
        ['Refrigerant added, per pound', 2, 90]
      ],
      notes: 'Adding refrigerant does not fix a leak. If the system loses charge again, we will quote a leak search separately.\nRepair warranty: 90 days on parts and labor listed above.\nPayment on completion. Valid for 15 days.'
    }
  },
  guide: `
<h2 id="example">Example: replacing a central air conditioner</h2>
<p>This is the first example in the tool above. The prices are examples, not market rates.</p>
${example(PRESETS.hvac)}

<h2 id="equipment">Name the equipment, not just the tonnage</h2>
<p>Two “3 ton systems” can be far apart in price. A homeowner comparing quotes needs to see what is different, so write down:</p>
<ul>
<li>Brand and model number of the outdoor unit, and of the coil, air handler or furnace it is matched with</li>
<li>Capacity, and how you sized it: a load calculation, or like for like</li>
<li>Efficiency rating of the matched system (SEER2, and HSPF2 for a heat pump)</li>
<li>Refrigerant type</li>
<li>What is reused: line set, pad, disconnect, thermostat, ductwork</li>
</ul>

<h2 id="tax-credit">Take the federal tax credit out of your template</h2>
<p>The federal Energy Efficient Home Improvement Credit covered improvements made <strong>through December 31, 2025</strong>. It was worth up to $2,000 a year for a heat pump and up to $600 for a central air conditioner. If your old template still mentions it, delete the line before you quote work for 2026 or later. State and utility rebates are separate: name the program, say who applies, and keep the rebate out of your total until it is approved.</p>
${source(out('https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit', 'IRS, Energy Efficient Home Improvement Credit'))}

<h2 id="refrigerant">Refrigerant, permit and inspection</h2>
<p>EPA rules under Section 608 require technicians who maintain, service, repair or dispose of equipment that could release refrigerant to be certified. Put your certification on the quote, and add a line for recovering the refrigerant from the old unit. List the permit and the inspection at cost. A cheaper quote that leaves them out is then easy to spot.</p>
${source(out('https://www.epa.gov/section608/section-608-technician-certification-requirements', 'EPA, Section 608 technician certification'))}

<h2 id="options">Two or three options on one quote</h2>
<table>
<thead><tr><th>Option</th><th>What you do</th><th>What to tell the homeowner</th></tr></thead>
<tbody>
<tr><td>Repair</td><td>Replace the failed part, clean and test</td><td>Age of the unit and what is likely to fail next</td></tr>
<tr><td>Like for like</td><td>Same capacity, current minimum efficiency</td><td>Lowest price for a new system with a new warranty</td></tr>
<tr><td>Step up</td><td>Higher SEER2 or a heat pump</td><td>Expected difference on the energy bill, and how you worked it out</td></tr>
</tbody></table>
${tpl('hvac-terms', 'Exclusions and warranties', `Not included: duct repair or replacement, electrical panel upgrades, drywall and painting, and testing or removal of asbestos. If we find a problem with the existing ducts or wiring, we will show you and price it in writing first.

Equipment prices are held until the valid-until date on this quote. After that date we will confirm the price with our supplier.

Manufacturer warranty: [x] years on parts, registered by us within [x] days of installation. Labor warranty: [x] year(s).`)}
<p>If the homeowner picks another option after you have sent the quote, send a <a href="/revised-quotation">revised quotation</a> with a new number instead of editing the old one.</p>`,
  faq: [
    { q: 'What should an HVAC quote include?', a: 'The make, model and capacity of each unit, the efficiency rating, labor, line set and electrical work, the permit, removal of the old unit, the parts and labor warranties, what is not included, and the date the price is valid until.' },
    { q: 'Is an HVAC estimate the same as a quote?', a: 'An estimate is your best guess and can change. A quote is the price you offer for the work you list. If you have not opened the system yet, send an estimate for the repair, then a quote once you know the fault.' },
    { q: 'How long should an HVAC quote stay valid?', a: 'As long as your supplier holds the equipment price. If that is 15 days, write 15 days and put the date on the quote.' },
    { q: 'How do I quote a heat pump?', a: 'List the outdoor and indoor units by model, the heating output at the outdoor temperature you design for, any backup heat, the electrical work and the thermostat. Do not subtract the federal tax credit: it covered improvements made through December 31, 2025.' }
  ]
});

// ---------------------------------------------------------------------------------------------------------------------
const GRAPHIC = page({
  title: 'Graphic Design Quote Template and Sample Quotation',
  desc: 'Graphic design quotation sample with concepts, revision rounds, file formats and copyright wording to copy. Edit it online and download a PDF.',
  h1: 'Graphic design quote template and sample quotation',
  lead: 'Quote a design project with the pieces you will make, the number of concepts and revision rounds, the files you will hand over and the rights the client gets. Load a sample, change it and download a PDF.',
  heroCta: { preset: 'graphic-designer', label: 'Load a sample graphic design quote' },
  presetButtons: [{ key: 'graphic-designer', label: 'Logo and brand guidelines' }, { key: 'graphic-designer-social', label: 'Monthly social media design' }],
  presets: {
    'graphic-designer': Object.assign({}, PRESETS['graphic-designer'], {
      items: [
        ['Logo design: 3 initial concepts, 2 rounds of revisions', 1, 1200],
        ['Brand guidelines (colors, type, usage), 8 pages', 1, 650],
        ['Business card and letterhead design', 1, 300]
      ]
    }),
    'graphic-designer-social': {
      label: 'Monthly social media design (example prices)', currency: 'USD', taxRate: 0, taxLabel: 'Tax', validDays: 30,
      items: [
        ['Post designs, per month', 12, 45],
        ['Story and reel covers, per month', 8, 20],
        ['Planning call and content calendar', 1, 90]
      ],
      notes: 'One round of changes per design. Text and photos supplied by you by the 20th of the month before.\nMonth to month; 30 days notice to stop.\nInvoiced on the 1st, due in 7 days. Valid for 30 days.'
    }
  },
  get guide() {
    return `
<h2 id="example">Sample quotation: a logo and brand guidelines</h2>
<p>This is the first sample in the tool above. The prices are examples, not market rates.</p>
${example(this.presets['graphic-designer'])}

<h2 id="rights">Say who owns the design, and from when</h2>
<p>Paying for a design does not by itself move the copyright to the client. In the United States a transfer of copyright is not valid unless it is in writing and signed by the owner of the rights. In the UK the person or company that created the work is the first legal owner, not the client who commissioned it, unless you agree otherwise in writing. The quote, or the agreement it points to, has to say what the client is buying.</p>
<table>
<thead><tr><th>What you sell</th><th>What the client may do</th><th>Where it fits</th></tr></thead>
<tbody>
<tr><td>License</td><td>Use the design for the purposes, places and time you list</td><td>Illustrations, campaigns, one product line</td></tr>
<tr><td>Full transfer</td><td>Anything, including changing it</td><td>Logos and brand identity</td></tr>
<tr><td>Transfer on final payment</td><td>The same, once the last invoice is paid</td><td>Any project with a deposit</td></tr>
</tbody></table>
${source(out('https://www.copyright.gov/title17/92chap2.html', 'US Copyright Office, Title 17, section 204(a)') + ' and ' + out('https://www.gov.uk/guidance/ownership-of-copyright-works', 'GOV.UK, ownership of copyright works'))}
${tpl('design-rights', 'Rights wording', `On receipt of the final payment, [designer] transfers the copyright in the approved final design to [client]. Concepts that were not chosen, sketches and working files stay with [designer].

[Designer] may show the finished work in a portfolio unless [client] asks otherwise in writing before the project starts.

Fonts, stock photos and other items are licensed by their owners. Any license the client needs is listed above as a separate line.`)}

<h2 id="revisions">Count revisions by round</h2>
<p>A round is one list of changes, sent together, by one person on the client’s side. Write that sentence into the quote, then the number of rounds and the price of the next one. In the sample, the logo price covers three first concepts and two rounds. Without a definition, five emails with one change each can all be “round one”.</p>

<h2 id="files">List the files the client will receive</h2>
<table>
<thead><tr><th>Piece</th><th>Files to promise</th><th>Ask before you quote</th></tr></thead>
<tbody>
<tr><td>Logo</td><td>SVG and PDF for any size, PNG with a clear background</td><td>One-color and dark-background versions?</td></tr>
<tr><td>Card, flyer, brochure</td><td>Print-ready PDF with bleed</td><td>Which printer, which size and stock?</td></tr>
<tr><td>Social media</td><td>PNG or JPG at the size each platform asks for</td><td>Which platforms, and who writes the text?</td></tr>
<tr><td>Working files</td><td>Illustrator, InDesign or Figma, if included</td><td>Are they part of the price?</td></tr>
</tbody></table>
<p>If the project includes a site, use the <a href="/quote-template-web-designer">web design quote template</a> for that part: it splits the work into milestones and adds running costs.</p>`;
  },
  faq: [
    { q: 'What is a graphic design quotation?', a: 'A written offer to do a named design job for a stated price. It lists the pieces, the number of concepts and revision rounds, the files the client receives, the rights they get, the price and the date it is valid until.' },
    { q: 'Should I quote per hour or per project?', a: 'Per project when you can count the pieces and the rounds. Per hour for open-ended work such as changes to old files, with an upper limit. You can put both on one quote: a fixed price for the logo and an hourly rate for extras.' },
    { q: 'Does the client own the logo once they have paid?', a: 'Only if the agreement says so. In the United States a copyright transfer has to be in writing and signed by the owner. A common choice is a transfer that takes effect when the final payment arrives.' },
    { q: 'What if the client does not like any of the concepts?', a: 'Decide it before you start. Say whether one more concept is included, what it costs if it is not, and what is owed if the project stops there. The deposit usually covers the first concepts.' }
  ]
});

// ---------------------------------------------------------------------------------------------------------------------
const FLOORING = page({
  title: 'Flooring Quote Template: Free Example and PDF Download',
  desc: 'Free flooring quote template: floor area and waste worked out, wording for the subfloor and old tiles, and two example quotes. Edit and download a PDF.',
  h1: 'Flooring quote template with an example quote',
  lead: 'Quote a floor by measured area, with material and waste, subfloor preparation, fitting and removal of the old floor on separate lines. Load an example, change the lines to yours and download a PDF.',
  heroCta: { preset: 'flooring', label: 'Load an example flooring quote' },
  presetButtons: [{ key: 'flooring', label: '30 m² vinyl tile' }, { key: 'flooring-oak', label: '20 m² engineered oak' }],
  presets: {
    'flooring-oak': {
      label: 'Engineered oak floor (example prices)', currency: 'GBP', taxRate: 0, taxLabel: 'VAT', validDays: 30,
      items: [
        ['Engineered oak boards, supply (m², includes 10% waste)', 22, 58],
        ['Fitting, glued down (m²)', 20, 28],
        ['Moisture test and primer', 1, 75],
        ['Trim doors', 2, 25],
        ['Oak beading, supply and fit (metres)', 18, 6]
      ],
      notes: 'Boards are delivered to your home before fitting so they can settle to the room, for the time the maker asks.\nPrice assumes a sound, dry and level subfloor.\nPayment: materials in advance, balance on completion. Valid for 30 days.'
    }
  },
  guide: `
<h2 id="example">Example: 30 m² of luxury vinyl tile</h2>
<p>This is the first example in the tool above. The prices are examples, not market rates.</p>
${example(PRESETS.flooring)}

<h2 id="measure">From the tape measure to the order</h2>
<p>A flooring quote has two areas in it: the floor you fit and the material you buy. The room in the example is 6 m by 5 m.</p>
<ol>
<li><strong>Floor area:</strong> 6 × 5 = 30 m². Fitting and levelling are priced on this.</li>
<li><strong>Add waste for cuts:</strong> 30 m² + 10% = 33 m². The material is priced on this. Herringbone, diagonal laying and rooms with many corners need more; use the figure in the maker’s instructions.</li>
<li><strong>Round up to full packs:</strong> if a pack covers 2.2 m², 33 ÷ 2.2 = 15 packs.</li>
</ol>
<p>Write both areas on the quote. A client who sees 33 m² for a 30 m² room, with no reason given, will ask you about it.</p>

<h2 id="subfloor">The subfloor is where the price moves</h2>
<p>You often cannot judge it until the old floor is up. Give a fixed price for what you can see and a rate for what you may find: levelling compound per m², plywood per m², new boards per metre. Then nobody is surprised on day one.</p>
${tpl('floor-subfloor', 'Subfloor wording', `This price assumes a sound, dry and level subfloor. We test it for moisture before we start. If it needs more preparation than the lines above, we will show you why and charge [£x] per m² for [levelling compound / plywood], agreed with you first.

Furniture is to be cleared before we arrive. We can move it for [£x] per room.`)}

<h2 id="asbestos">Old vinyl tiles: check before you price the removal</h2>
<p>The Health and Safety Executive says asbestos can be found in any building built or refurbished before the year 2000, and its list for homes includes vinyl floor tiles backed with asbestos paper and bitumen adhesive. In an older house, keep the removal of old tiles out of the price until the tiles and the adhesive have been tested, and say so in the quote.</p>
${source(out('https://www.hse.gov.uk/asbestos/diagrams.htm', 'HSE, where asbestos can occur in buildings'))}

<h2 id="small-lines">Small lines that are easy to forget</h2>
<ul>
<li>Door bars and thresholds, and trimming doors that no longer clear the floor</li>
<li>Beading, or taking off and refitting skirting</li>
<li>Moving a cooker, washing machine or toilet</li>
<li>Taking away the old floor and the packaging</li>
<li>Stairs, priced per step and not per m²</li>
</ul>
<p>Kitchens and bathrooms in ceramic or porcelain have their own page: the <a href="/quote-template-tiling">tiling quote template</a>.</p>`,
  faq: [
    { q: 'Does the client pay for the waste?', a: 'Yes, because the material has to be bought. Show the floor area and the ordered area next to each other, and offer to leave the full spare pieces behind for repairs.' },
    { q: 'Should I quote per square metre or per room?', a: 'Work it out per square metre and show the total per room. The client compares totals, and you keep the rates for changes.' },
    { q: 'Who moves the furniture?', a: 'Say it in the quote. Either the room is empty when you arrive, or moving it is a line with a price.' },
    { q: 'What if the floor is damp?', a: 'Stop and tell the client before you lay anything. Your quote should say that the price assumes a dry subfloor, that you test it, and what a damp-proof membrane costs per square metre.' }
  ]
});

// ---------------------------------------------------------------------------------------------------------------------
const CLEANER = page({
  title: 'Free Cleaning Quote Template for Cleaning Services (PDF)',
  desc: 'Free cleaning quote template for homes, end of tenancy and offices: a task list, cancellation wording and two example quotes. Edit, download a PDF.',
  h1: 'Free cleaning quote template for cleaning services',
  lead: 'Quote a regular home clean, an end of tenancy job or an office contract, with the hours, the task list, the supplies and the cancellation terms. Load an example, change it and download a PDF.',
  heroCta: { preset: 'cleaner', label: 'Load an example cleaning quote' },
  presetButtons: [{ key: 'cleaner', label: 'Weekly house clean' }, { key: 'cleaner-office', label: 'Office contract, monthly' }],
  presets: {
    'cleaner-office': {
      label: 'Office cleaning contract, per month (example prices)', currency: 'GBP', taxRate: 20, taxLabel: 'VAT', validDays: 30,
      items: [
        ['Office clean, 2 hours per visit, Monday to Friday (21 visits a month, 42 hours)', 42, 18],
        ['Washroom supplies, monthly', 1, 45],
        ['Inside windows, monthly', 1, 60]
      ],
      notes: 'Task list attached. Visits after 6 pm; we hold a key and set the alarm.\nBank holidays are not worked and not charged.\nInvoiced at the end of the month, due in 14 days. One month notice on either side. Valid for 30 days.'
    }
  },
  guide: `
<h2 id="example">Example: a weekly house clean with two extras</h2>
<p>This is the first example in the tool above. The prices are examples, not market rates.</p>
${example(PRESETS.cleaner)}

<h2 id="three-kinds">Home, end of tenancy or office: three ways to price</h2>
<table>
<thead><tr><th>Job</th><th>Price it by</th><th>Write in the quote</th></tr></thead>
<tbody>
<tr><td>Regular home clean</td><td>Hours per visit</td><td>The day, the length of the visit, the rooms, and who brings the products</td></tr>
<tr><td>End of tenancy, after builders</td><td>The whole job, after a visit or photos</td><td>The checklist you work to, oven and carpets as separate lines, and how long the client has to report something you missed</td></tr>
<tr><td>Office or shop</td><td>The month</td><td>Visits per week, hours, the task list, supplies, keys and alarm</td></tr>
</tbody></table>

<h2 id="task-list">A task list for a small office</h2>
<p>Attach a list like this one. It is the part the client reads twice, and it settles later questions about what was agreed.</p>
<table>
<thead><tr><th>Every visit</th><th>Every week</th><th>Every month</th></tr></thead>
<tbody>
<tr><td>Empty bins, wipe desks and door handles</td><td>Dust sills, skirting and monitors</td><td>Dust above head height</td></tr>
<tr><td>Clean toilets and basins, refill soap and paper</td><td>Mop all hard floors, corners included</td><td>Descale taps and toilets</td></tr>
<tr><td>Wipe kitchen worktops and sink, run the dishwasher</td><td>Clean glass doors and mirrors</td><td>Clean inside the fridge and the windows</td></tr>
</tbody></table>

<h2 id="tupe">Taking over an office contract: ask about the staff first</h2>
<p>When a cleaning contract ends and goes to a new contractor in the UK, the people who do that work may be protected by TUPE. Their jobs and their contracts can then move to you. GOV.UK uses a cleaner as its example. A single event or a short-term task is not covered. So before you price, ask the client how many people clean there now, their hours, pay and length of service, and write in the quote what you were told.</p>
${source(out('https://www.gov.uk/transfers-takeovers', 'GOV.UK, business transfers, takeovers and TUPE'))}
${tpl('clean-terms', 'Access and cancellation', `Please give us [24] hours' notice to move or cancel a visit. With less notice the visit is charged, because the cleaner's time is already booked.

We keep your key under a code, not under your address. If we cannot get in at the agreed time, the visit is charged.

We bring our own products and equipment. Please tell us about natural stone, waxed wood or anything that needs a special product.`)}
<p>Send the quote with one of our <a href="/how-to-send-a-quote-to-a-client">quote email templates</a>, and offer a first visit date in the same message.</p>`,
  faq: [
    { q: 'How do I quote for cleaning an office?', a: 'Walk round, count the toilets, kitchens and desks, and time the tasks for one visit. Multiply by the visits in a month, add supplies and the monthly jobs, and quote one monthly price with the task list attached.' },
    { q: 'Is it better to quote per hour or a fixed price?', a: 'Hours per visit work for regular home cleans, because the client can see what a longer visit adds. A fixed price works for end of tenancy, where the result is agreed and the time is your risk, so see the place first.' },
    { q: 'What should an end of tenancy cleaning quote say?', a: 'The number of rooms, the checklist you work to, whether the oven, carpets and inside windows are included, that the property must be empty with water and power on, and how long the client has to report anything missed.' },
    { q: 'Do I add VAT to a cleaning quote?', a: 'Only if you are VAT registered. If you are, show VAT on its own line and the total including VAT. If you are not, set the tax rate in the tool to 0.' }
  ]
});

// ---------------------------------------------------------------------------------------------------------------------
const ARCHITECT = page({
  title: 'Architect Quote Template: Fee Proposal by Stage (Free PDF)',
  desc: 'Free architect quote template: a fee proposal by RIBA stage with an example, exclusions to copy and what the Architects Code asks for in writing.',
  h1: 'Architect quote template: a fee proposal by stage',
  lead: 'Quote architectural fees stage by stage, with what each stage delivers, the rounds of changes included and the fees of others left out. Load the example, change it and download a PDF.',
  heroCta: { preset: 'architect', label: 'Load an example fee proposal' },
  presetButtons: [{ key: 'architect', label: 'House extension, four stages' }, { key: 'architect-planning', label: 'Planning drawings only' }],
  presets: {
    'architect-planning': {
      label: 'Planning drawings only (example prices)', currency: 'GBP', taxRate: 20, taxLabel: 'VAT', validDays: 30,
      items: [
        ['Site visit and measured survey', 1, 750],
        ['Existing and proposed plans and elevations', 1, 1100],
        ['Householder planning application: forms, site plan, submission', 1, 350],
        ['Answering questions from the planning officer, up to 3 hours', 3, 70]
      ],
      notes: 'Not included: the council\'s application fee, structural design, building regulations drawings.\nOne round of changes to the proposed drawings is included.\nInvoiced when the application is submitted. Valid for 30 days.'
    }
  },
  guide: `
<h2 id="example">Example: fees for a house extension</h2>
<p>This is the first example in the tool above. The prices are examples, not market rates.</p>
${example(PRESETS.architect)}

<h2 id="stages">Tie each fee to a stage</h2>
<p>The RIBA Plan of Work divides a project into stages 0 to 7. Put a fee against each stage you are offering and name the ones you are not. The client can then stop after planning, and both of you know what is owed.</p>
<table>
<thead><tr><th>RIBA stage</th><th>What the client gets</th><th>One way to price it</th></tr></thead>
<tbody>
<tr><td>0 and 1: Strategic Definition, Preparation and Briefing</td><td>Visit, written brief, measured survey</td><td>Fixed fee</td></tr>
<tr><td>2: Concept Design</td><td>[Two] options and one round of changes</td><td>Fixed fee</td></tr>
<tr><td>3: Spatial Coordination</td><td>Drawings for the planning application</td><td>Fixed fee</td></tr>
<tr><td>4: Technical Design</td><td>Building regulations and construction drawings</td><td>Fixed fee</td></tr>
<tr><td>5 and 6: Manufacturing and Construction, Handover</td><td>Site visits, contract administration, snagging</td><td>Per visit or per month</td></tr>
</tbody></table>

<h2 id="written-terms">Written terms come before the work</h2>
<p>The Architects Code in effect since 1 September 2025 asks architects, in Standard 4.1, to give clients clear, understandable, written terms of engagement before starting work. A quote can carry the scope and the fee, but attach your terms to it and ask the client to accept both. If you design buildings but are not on the register of the Architects Registration Board, call the document a design fee proposal: “architect” is a protected title in the UK.</p>
${source(out('https://arb.org.uk/architect-information/architects-code-standards-of-conduct-and-practice/', 'Architects Registration Board, the Architects Code') + ' and ' + out('https://arb.org.uk/about-arb/regulate-use-title-architect/', 'use of the title architect'))}

<h2 id="fee-basis">Lump sum, percentage or hourly</h2>
<p>A percentage fee moves with the building cost, so say which cost it is a percentage of and when it is fixed. On a £150,000 build, 8% is £12,000. If the tenders come back at £180,000, the same 8% is £14,400 for the same drawings. When neither side wants that surprise, agree a lump sum for each stage and an hourly rate for changes.</p>
${tpl('arch-exclusions', 'Not included in the fee', `Not included: planning and building control fees, structural engineer, party wall surveyor, ground investigation, tree or ecology reports, and the principal designer role unless it is listed above. We will tell you when one of these is needed and ask for quotes in your name.

The fee includes [one] round of changes at each stage. Further changes are charged at £[x] an hour, agreed before we start them.

Each stage is invoiced when it is complete. You can stop at the end of any stage and pay only for the stages done.`)}
<p>More clauses, such as payment, changes and liability, are in our <a href="/quotation-terms-and-conditions">quotation terms and conditions</a>.</p>`,
  faq: [
    { q: 'What is the difference between a quote and a fee proposal?', a: 'They do the same job. Architects usually say fee proposal, because the document also describes the stages and what each one delivers. The client accepts it in the same way as a quote.' },
    { q: 'Is the planning application fee part of the quote?', a: 'Normally not. The council sets it and the client pays it. Name it under exclusions so nobody reads your planning stage as covering it.' },
    { q: 'Can I quote for planning drawings only?', a: 'Yes. Quote stages 0 to 3 and state that building regulations drawings, tendering and site visits are not included. The second example in the tool is set up like that.' },
    { q: 'What if the client changes the design after planning?', a: 'Treat it as extra work. The quote should give the number of rounds included and an hourly rate for changes, and say that you agree the cost before starting.' }
  ]
});

// ---------------------------------------------------------------------------------------------------------------------
const WEDDING = page({
  title: 'Wedding Planner Quote Template: Free PDF With Example',
  desc: 'Free wedding planner quote template: full, partial and day-of packages, a payment plan with dates and wording for a moved date. Edit, download a PDF.',
  h1: 'Wedding planner quote template',
  lead: 'Quote a wedding planning package with the meetings, the suppliers you manage, the hours on the day and a payment plan with dates. Load an example, change it and download a PDF.',
  heroCta: { preset: 'wedding-planner', label: 'Load an example wedding planning quote' },
  presetButtons: [{ key: 'wedding-planner', label: 'Full planning, 12 months' }, { key: 'wedding-planner-dayof', label: 'Day-of coordination' }],
  presets: {
    'wedding-planner-dayof': {
      label: 'Day-of coordination (example prices)', currency: 'USD', taxRate: 0, taxLabel: 'Tax', validDays: 30,
      items: [
        ['Two planning calls and one venue walk-through', 1, 350],
        ['Check supplier contracts and write the timeline', 1, 300],
        ['On the day: lead coordinator, 10 hours', 10, 75],
        ['Assistant, 8 hours', 8, 35]
      ],
      notes: 'Starts 6 weeks before the wedding. All suppliers are booked and paid by you.\nOvertime: $75 per hour for the coordinator.\nRetainer: 30% to hold the date, balance 14 days before. Valid for 30 days.'
    }
  },
  guide: `
<h2 id="example">Example: a full planning package</h2>
<p>This is the first example in the tool above. The prices are examples, not market rates.</p>
${example(PRESETS['wedding-planner'])}
<p>Supplier booking is on the list at $0.00 on purpose. It shows the couple that the work is part of the package, so they do not expect a bill for it later.</p>

<h2 id="packages">Full, partial or day-of: write the difference down</h2>
<table>
<thead><tr><th>Package</th><th>Starts</th><th>What you do</th><th>What the couple does</th></tr></thead>
<tbody>
<tr><td>Full planning</td><td>When the date is set</td><td>Budget, venue search, every supplier, timeline, rehearsal, the day</td><td>Chooses and signs</td></tr>
<tr><td>Partial planning</td><td>Once the venue is booked</td><td>The suppliers still open, timeline, the day</td><td>The bookings already made</td></tr>
<tr><td>Day-of coordination</td><td>A few weeks before</td><td>Check contracts, final timeline, run the day</td><td>All planning and booking</td></tr>
</tbody></table>
<p>“Day-of” is the package that causes the most confusion, because nobody can run a day they have not prepared. Give the start week and the number of calls.</p>

<h2 id="money">Your fee and the suppliers’ bills</h2>
<p>Say who pays the florist, the caterer and the band. If the couple pays them directly, write that their prices are not part of your quote. If a supplier pays you a referral fee, tell the couple in the quote. It is an easy sentence to write now and a hard one to explain later.</p>

<h2 id="payment-plan">A payment plan with dates</h2>
<p>The example comes to $6,150. Split like this, no payment is a surprise:</p>
<table>
<thead><tr><th>When</th><th class="n">Share</th><th class="n">Amount</th></tr></thead>
<tbody>
<tr><td>On signing, to hold the date</td><td class="n">30%</td><td class="n">$1,845.00</td></tr>
<tr><td>Six months before the wedding</td><td class="n">40%</td><td class="n">$2,460.00</td></tr>
<tr><td>30 days before the wedding</td><td class="n">30%</td><td class="n">$1,845.00</td></tr>
<tr><td><strong>Total</strong></td><td class="n"><strong>100%</strong></td><td class="n"><strong>$6,150.00</strong></td></tr>
</tbody></table>
${tpl('wed-dates', 'If the date moves', `If you move the wedding and I am free on the new date, everything you have paid moves with it. If I am not free, you pay for the work done so far and I refund the rest, except the retainer.

If you cancel, I keep the retainer because I have turned down other couples for your date. Work beyond the retainer is charged up to the day you tell me.

If I cannot be there because of illness, [name] will run the day with the same timeline.`)}
<p>Once the couple says yes, answer with a short <a href="/quotation-confirmation">quotation confirmation</a> that repeats the date, the package and the first payment.</p>`,
  faq: [
    { q: 'What should a wedding planner quote include?', a: 'The package and when it starts, the number of meetings and venue visits, the suppliers you will manage, the hours and staff on the day, travel, your fee, the payment dates and what happens if the date moves.' },
    { q: 'Flat fee or a percentage of the budget?', a: 'A flat fee is easier for the couple to compare. With a percentage, say which budget it is taken from and what happens when the budget grows.' },
    { q: 'Is the retainer refundable?', a: 'That depends on your agreement and on the law where you work. Say in the quote what the retainer pays for and from when it is no longer refundable.' },
    { q: 'How do I quote travel?', a: 'Name the distance that is included and the rate beyond it, and list hotel nights for destination weddings as their own line.' }
  ]
});

// ---------------------------------------------------------------------------------------------------------------------
const PHOTO = page({
  title: 'Photography Quote Template (Free PDF) with License Terms',
  desc: 'Free photography quote template: coverage hours, edited images, delivery dates and license wording to copy, with two example quotes. Download a PDF.',
  h1: 'Photography quote template',
  lead: 'Quote a shoot with the hours, the number of edited images, the delivery date, the license and the booking fee. Load an example, change it and download a PDF.',
  heroCta: { preset: 'photographer', label: 'Load an example photography quote' },
  presetButtons: [{ key: 'photographer', label: 'Six-hour event' }, { key: 'photographer-product', label: 'Product shoot, 20 images' }],
  presets: {
    photographer: Object.assign({}, PRESETS.photographer, {
      items: [
        ['Event coverage (hours)', 6, 150],
        ['Editing and color correction, 300+ images', 1, 450],
        ['Online gallery for 12 months', 1, 0],
        ['Travel', 1, 60]
      ],
      notes: 'License: personal and social media use. A commercial license is priced separately.\nBooking fee: 30%, non-refundable within 30 days of the date. Balance 7 days before.\nValid for 30 days.'
    }),
    'photographer-product': {
      label: 'Product photography (example prices)', currency: 'USD', taxRate: 0, taxLabel: 'Tax', validDays: 30,
      items: [
        ['Studio half day, lighting and white background', 1, 400],
        ['Retouched product images', 20, 28],
        ['License: your website, online shops and social media, 2 years', 1, 150]
      ],
      notes: 'Products delivered to the studio 3 days before the shoot and returned after approval.\nOne round of retouching changes included. Paid advertising is not included in this license.\nPayment: 50% to book, balance before the files are released. Valid for 30 days.'
    }
  },
  get guide() {
    return `
<h2 id="example">Example: a six-hour event</h2>
<p>This is the first example in the tool above. The prices are examples, not market rates.</p>
${example(this.presets.photographer)}

<h2 id="license">Quote the license as well as the hours</h2>
<p>A client who pays for a shoot does not automatically own the copyright. In the United States a transfer of copyright is not valid unless it is in writing and signed by the owner. In the UK the photographer is the first legal owner of a commissioned photo unless the two of you agree otherwise in writing. What you normally sell is permission to use the pictures, so say for what, where and for how long.</p>
<table>
<thead><tr><th>Use</th><th>What to state</th><th>Where to price it</th></tr></thead>
<tbody>
<tr><td>Personal: family, wedding, portrait</td><td>Print and share, no resale</td><td>In the package</td></tr>
<tr><td>A business’s own channels</td><td>Website and social media, for [2] years</td><td>In the package or a small line</td></tr>
<tr><td>Advertising</td><td>Paid ads, packaging, billboards: which countries, how long</td><td>Its own line</td></tr>
<tr><td>Exclusive use, or the copyright itself</td><td>Who may no longer use the pictures, you included</td><td>Its own line</td></tr>
</tbody></table>
${source(out('https://www.copyright.gov/title17/92chap2.html', 'US Copyright Office, Title 17, section 204(a)') + ' and ' + out('https://www.gov.uk/guidance/ownership-of-copyright-works', 'GOV.UK, ownership of copyright works'))}

<h2 id="delivery">Promise numbers and dates</h2>
<ul>
<li>How many edited images the client gets, as a number or a range</li>
<li>When the first preview arrives and when the full set is ready</li>
<li>File type and size, and that RAW files are not included</li>
<li>How long the online gallery stays open, and who keeps a copy after that</li>
</ul>

<h2 id="units">Events, products and portraits have different units</h2>
<table>
<thead><tr><th>Job</th><th>Price it by</th><th>Watch for</th></tr></thead>
<tbody>
<tr><td>Wedding or event</td><td>Hours of coverage</td><td>Overtime rate, second photographer, meal, travel</td></tr>
<tr><td>Products</td><td>Finished image</td><td>Retouching level, props, a reshoot when the product changes</td></tr>
<tr><td>Portraits and headshots</td><td>Session or person</td><td>Number of final images, studio or location fee</td></tr>
<tr><td>Property</td><td>Property size</td><td>Access, weather, tidying before you arrive</td></tr>
</tbody></table>
${tpl('photo-terms', 'Booking and rescheduling', `The date is held for you once the booking fee of [30%] is paid. The balance is due [7] days before the shoot.

If you need to move the date, tell me at least [14] days before and the booking fee moves with it. With less notice the fee is kept, because the day cannot be sold again.

Extra time on the day is $[x] per started half hour, agreed with the person who booked.`)}
<p>When the client accepts, ask for the yes in writing. Our <a href="/quote-acceptance-template">quote acceptance wording</a> has a version they can send back in one line.</p>`;
  },
  faq: [
    { q: 'How do I write a photography quote?', a: 'State the date, place and hours, the number of edited images, the delivery date, the license, travel, the booking fee and when the balance is due. Then put a valid-until date on it, because two clients may ask for the same day.' },
    { q: 'Should I list editing separately?', a: 'It helps. Clients see the hours on the day and forget the hours after it. A line for editing, even at a fixed price, shows where the time goes.' },
    { q: 'Do I hand over the RAW files?', a: 'Decide before the job and write it down. Most quotes say that RAW files are not included, and offer them at a price if the client has their own retoucher.' },
    { q: 'What if the client wants to use the photos in an ad later?', a: 'If the license in your quote covers personal and social media use only, the ad needs a new license. Offer it as a separate quote with the countries and the period.' }
  ]
});

// ---------------------------------------------------------------------------------------------------------------------
const TRAINER = page({
  title: 'Personal Training Quote Template: Free PDF With Example',
  desc: 'Free personal training quote template: single session, block or monthly price, missed session rules and the 14-day right to cancel. Download a PDF.',
  h1: 'Personal training quote template',
  lead: 'Quote sessions, a block or a monthly plan, with the length, the place, the time limit and the rule for missed sessions. Load an example, change it and download a PDF.',
  heroCta: { preset: 'personal-trainer', label: 'Load an example personal training quote' },
  presetButtons: [{ key: 'personal-trainer', label: 'Block of 12 sessions' }, { key: 'personal-trainer-monthly', label: 'Monthly, twice a week' }],
  presets: {
    'personal-trainer-monthly': {
      label: 'Personal training, monthly (example prices)', currency: 'GBP', taxRate: 0, taxLabel: 'VAT', validDays: 14,
      items: [
        ['Personal training, 60 minutes, twice a week (8 sessions a month)', 8, 42],
        ['Gym plan for your own sessions, updated every month', 1, 35]
      ],
      notes: 'Sessions do not carry over to the next month, except when I cancel.\n24 hours notice to move a session. Gym entry is not included.\nPaid by standing order on the 1st. One month notice to stop. Valid for 14 days.'
    }
  },
  guide: `
<h2 id="example">Example: a block of 12 sessions</h2>
<p>This is the first example in the tool above. The prices are examples, not market rates.</p>
${example(PRESETS['personal-trainer'])}

<h2 id="options">Single, block or monthly: show the difference</h2>
<table>
<thead><tr><th>Option (example prices)</th><th class="n">Total</th><th class="n">Per session</th></tr></thead>
<tbody>
<tr><td>One session</td><td class="n">£50.00</td><td class="n">£50.00</td></tr>
<tr><td>Block of 12, used within 8 weeks</td><td class="n">£540.00</td><td class="n">£45.00</td></tr>
<tr><td>Monthly, twice a week (8 sessions)</td><td class="n">£336.00</td><td class="n">£42.00</td></tr>
</tbody></table>
<p>Give the total and the price per session. A client who only sees £540 compares it with one session, and one who only sees £45 is surprised by the bill.</p>

<h2 id="cancel">Clients who sign up online or by phone can change their mind</h2>
<p>In the UK, a consumer who buys a service at a distance usually has 14 days to cancel, starting the day after the contract is made. You can start training within those 14 days only if the client expressly asks you to. If they then cancel, they pay for the sessions they have had, in proportion to the full price. So get the request in writing before the first session. Leisure services booked for a set date or period are an exception; the guide below explains it.</p>
${source(out('https://www.businesscompanion.info/en/quick-guides/distance-sales/consumer-contracts-distance-sales', 'Business Companion, consumer contracts: distance sales'))}
${tpl('pt-start', 'Request to start within 14 days', `I would like my sessions to start on [date], within the 14-day cancellation period. I understand that if I cancel within the 14 days I will pay for the sessions I have had up to then.

Name: ____________________   Date: ____________`)}

<h2 id="rules">Rules to agree before the first session</h2>
<ul>
<li><strong>Missed sessions:</strong> how much notice moves a session, and that a late cancellation counts as used</li>
<li><strong>Time limit:</strong> the date by which the block must be used, and what happens after illness or injury</li>
<li><strong>Your own absence:</strong> the session moves, or the money comes back</li>
<li><strong>Place:</strong> gym, home or park, who pays the gym entry, and the plan for rain</li>
<li><strong>Health:</strong> a questionnaire before the assessment, and a doctor’s advice first if an answer calls for it</li>
</ul>
<p>Send the quote soon after the taster session. Our <a href="/how-to-send-a-quote-to-a-client">quote email templates</a> have a short one for this.</p>`,
  faq: [
    { q: 'What should a personal training quote include?', a: 'The number and length of the sessions, where they take place, the date they must be used by, what is included besides the sessions, the price in total and per session, how to pay, and the notice needed to move a session.' },
    { q: 'Should sessions expire?', a: 'A time limit keeps the client training and your diary predictable. Make it realistic, such as 8 weeks for 12 sessions, and say that illness or injury stops the clock.' },
    { q: 'Do I charge for a missed session?', a: 'Say so in the quote. A common rule is that a session cancelled with less than 24 hours’ notice counts as used, and that you waive it once if there is a good reason.' },
    { q: 'How do I quote online coaching?', a: 'List what the client gets each month: the plan, the number of check-ins, how fast you answer messages, and any video calls. Price it per month, with the notice needed to stop.' }
  ]
});

// ---------------------------------------------------------------------------------------------------------------------
const LANDSCAPER = page({
  title: 'Landscaping Quote Template: Free PDF With Example',
  desc: 'Free landscaping quote template: patio, turf and planting by quantity, the front garden paving rule, and ground condition wording. Download a PDF.',
  h1: 'Landscaping quote template',
  lead: 'Quote a garden job with areas and depths the client can check, machinery, waste, the start date and aftercare. Load an example, change it and download a PDF.',
  heroCta: { preset: 'landscaper', label: 'Load an example landscaping quote' },
  presetButtons: [{ key: 'landscaper', label: 'Patio, turf and planting' }, { key: 'landscaper-maintenance', label: 'Garden maintenance, monthly' }],
  presets: {
    'landscaper-maintenance': {
      label: 'Garden maintenance, per month (example prices)', currency: 'GBP', taxRate: 0, taxLabel: 'VAT', validDays: 30,
      items: [
        ['Mow and edge lawn, every two weeks (2 visits)', 2, 45],
        ['Weed beds and sweep paths (2 visits)', 2, 30],
        ['Hedge trim, one twelfth of the yearly price', 1, 25],
        ['Green waste taken away', 2, 12]
      ],
      notes: 'March to October every two weeks, November to February one visit a month at half price.\nIf rain stops a visit, it moves to the next dry day that week.\nInvoiced monthly. One month notice on either side. Valid for 30 days.'
    }
  },
  guide: `
<h2 id="example">Example: patio, turf and planting</h2>
<p>This is the first example in the tool above. The prices are examples, not market rates.</p>
${example(PRESETS.landscaper)}

<h2 id="quantities">Quantities the client can check</h2>
<p>Give the size, the depth and the volume. It shows that you measured, and it is the easiest way to explain why a cheaper quote is cheaper: often there is less under the slabs.</p>
<table>
<thead><tr><th>Item</th><th>Worked out from</th><th class="n">Quantity</th></tr></thead>
<tbody>
<tr><td>Patio</td><td>6 m × 4 m</td><td class="n">24 m²</td></tr>
<tr><td>Sub-base under the patio, 100 mm deep</td><td>24 m² × 0.10 m</td><td class="n">2.4 m³</td></tr>
<tr><td>Turf</td><td>12 m × 5 m</td><td class="n">60 m²</td></tr>
<tr><td>Topsoil under the turf, 50 mm deep</td><td>60 m² × 0.05 m</td><td class="n">3 m³</td></tr>
</tbody></table>

<h2 id="front-garden">Front gardens: the five square metre rule</h2>
<p>For a house in England, planning permission is needed to cover more than five square metres of front garden with a traditional, impermeable surface that does not let the water run to a permeable area. It is not needed when the new surface is permeable, whatever its size, or when the rain is led to a lawn or border to drain. So a quote for a front drive should name the surface and say where the water goes.</p>
${source(out('https://www.planningportal.co.uk/permission/common-projects/paving-your-front-garden/planning-permission', 'Planning Portal, paving your front garden'))}

<h2 id="before-you-dig">Before anyone digs</h2>
<p>Ask what the client knows about pipes, cables and drains, and write in the quote who checks. In the United States, anyone who plans to dig should ${out('https://811beforeyoudig.com/Before-You-Dig', 'call 811 a few business days before')}, and that includes planting and fence posts.</p>
${tpl('land-ground', 'What we cannot see', `This price assumes normal digging. If we find concrete, old foundations, large roots, pipes or standing water, we will stop, show you and agree a price before going on.

Access is through the side gate, which is [x] m wide. If a machine cannot pass, the work takes longer and we will tell you the difference before we start.

We guarantee the paving for [x] months. Turf and plants are guaranteed for [x] weeks if they are watered as described in the aftercare note.`)}

<h2 id="season">Season, weather and aftercare</h2>
<ul>
<li>Give a start week, not a start date, and say that heavy rain or frost can move it</li>
<li>Say when the planting will be done if it has to wait for the season</li>
<li>Attach an aftercare note: who waters, how often and for how many weeks</li>
<li>Name who keeps the turned-out soil and slabs, and the size of the skip you have priced</li>
</ul>
<p>If the job includes a new boundary, the <a href="/quote-template-fence">fence quote template</a> has the lines for posts, panels and gates.</p>`,
  faq: [
    { q: 'How do I price a landscaping job?', a: 'Measure the areas, work out materials by area and depth, estimate days for each part, then add machinery, skips and delivery. Put paving, turf and planting on separate lines, so the client can move one of them to next year without a new quote.' },
    { q: 'Should plants be itemised?', a: 'List the larger ones by name, size and number. Group the smaller ones as a planting allowance and attach the plant list.' },
    { q: 'How much deposit should a landscaper ask for?', a: 'Enough to cover the materials you order first. The example uses 25%. On longer jobs, add stage payments: one when the ground work is done, one when the paving is laid.' },
    { q: 'What if the ground is worse than expected?', a: 'Your quote should say what you assumed and that anything else is priced before the work goes on. Take photos on the day you find it and send them with the new price.' }
  ]
});

const REBUILT = {
  electrician: ELECTRICIAN, hvac: HVAC, 'graphic-designer': GRAPHIC, flooring: FLOORING, cleaner: CLEANER,
  architect: ARCHITECT, 'wedding-planner': WEDDING, photographer: PHOTO, 'personal-trainer': TRAINER, landscaper: LANDSCAPER
};
module.exports = { REBUILT, REBUILT_UPDATED: UPDATED };
