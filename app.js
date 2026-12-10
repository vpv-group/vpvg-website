// Scroll position where the laptop is settled and in view. With the scroll intro (index.html)
// that is the end of the intro; without it, the top of the page.
const laptopTop = () => (typeof window.vpvLaptopTop === 'function' ? window.vpvLaptopTop() : 0);

// ============================================================
// BRAND + UTILITY APP DATA
// ============================================================
const brands = {
  future: {
    name: 'Future.dev',
    tagline: 'AI software built around how your business runs',
    stage: 'Live',
    desc: 'Your POS, CRM, EMR, and accounting tools don\'t talk to each other, so your team fills the gaps by hand. Future.dev builds custom AI software on the systems you already run, so the busywork disappears and you own the code.',
    link: 'future.dev', linkActive: true,
    gradient: 'bg-future', color: '#1D57F3',
    badge: null,
    // Real future.dev favicon mark, rendered in white (uses currentColor from dock CSS)
    icon: '<svg viewBox="-163.5 0 1600 1600" fill="currentColor"><path fill-rule="evenodd" d="M636.5 0H1273V963.5A636.5 636.5 0 0 1 0 963.5V636.5A636.5 636.5 0 0 1 636.5 0ZM636.5 323H965A328.5 328.5 0 0 1 636.5 651.5H308A328.5 328.5 0 0 1 636.5 323ZM636.5 651.5H965A328.5 328.5 0 0 1 636.5 980V1308.5A328.5 328.5 0 0 1 636.5 651.5Z"/></svg>'
  },
  dream: {
    name: 'Meet Dream', tagline: 'AI Chief of Staff for software and app founders', stage: 'Live',
    desc: 'Founders lose months to setup before they build anything new: company paperwork, developer accounts, login, payments, and admin. Dream AI, your AI Chief of Staff, works through it with you, and the free Dream Starter Kit covers the code, so you launch months sooner.',
    link: 'meetdream.com', linkActive: true, gradient: 'bg-dream', color: '#009B53',
    badge: null,
    // Real meetdream.com favicon mark, rendered in white
    icon: '<svg viewBox="0 0 1273 1273" fill="currentColor"><path fill-rule="evenodd" d="M0 0H636.5C988.03 0 1273 284.97 1273 636.5C1273 988.03 988.03 1273 636.5 1273H0ZM540.28 926.86 1004.85 462.29 888.71 346.14 540.28 694.57 424.14 578.43 308 694.57Z"/></svg>'
  },
  gutcheck: {
    name: 'Gut Check', tagline: 'In stealth', stage: 'Stealth',
    desc: 'In development. Be the first to hear when it launches.',
    link: '—', linkActive: false, gradient: 'bg-gutcheck', color: '#0da075',
    badge: null,
    icon: '<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2"><circle cx="22" cy="22" r="13"/><path d="M15 22 L20 27 L30 17" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"/></svg>'
  },
  tripbingo: {
    name: 'Trip Bingo', tagline: 'In stealth', stage: 'Stealth',
    desc: 'In development. Be the first to hear when it launches.',
    link: '—', linkActive: false, gradient: 'bg-tripbingo', color: '#f0632d',
    badge: null,
    icon: '<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="26" height="26" rx="2"/><line x1="9" y1="17.5" x2="35" y2="17.5"/><line x1="9" y1="26" x2="35" y2="26"/><line x1="17.5" y1="9" x2="17.5" y2="35"/><line x1="26" y1="9" x2="26" y2="35"/><rect x="17.5" y="17.5" width="8.5" height="8.5" fill="currentColor"/></svg>'
  },
  roofcloud: {
    name: 'RoofCloud', tagline: 'Unbiased reports. Continuous watch. Never on your roof.', stage: 'Beta',
    desc: 'Roof problems usually show up as leaks after the damage is done, and inspections often come from the people selling the repair. RoofCloud watches commercial roofs every day from satellite, drone, and thermal imaging, so you catch problems early with reports you can trust.',
    link: 'roofcloud.io', linkActive: true, gradient: 'bg-roofcloud', color: '#507695',
    badge: 'Beta',
    icon: '<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 26 L22 14 L36 26"/><path d="M13 28 Q13 23 19 23 Q22 19 26 21 Q32 21 32 27 Q36 27 36 31 L8 31 Q8 27 13 28 Z" fill="currentColor" fill-opacity="0.9" stroke="none"/></svg>'
  },
  headache: {
    name: 'Headache Day', tagline: 'In stealth', stage: 'Stealth',
    desc: 'In development. Be the first to hear when it launches.',
    link: '—', linkActive: false, gradient: 'bg-headache', color: '#be1839',
    badge: null,
    icon: '<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 22 L13 22 L16 14 L22 32 L28 16 L31 22 L38 22" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  }
};
const utilities = {
  launchpad: {
    name: 'Launchpad', tagline: 'All apps', gradient: 'bg-launchpad', color: '#636366', dockOnly: true,
    icon: '<svg viewBox="0 0 44 44" fill="currentColor"><circle cx="13" cy="13" r="3"/><circle cx="22" cy="13" r="3"/><circle cx="31" cy="13" r="3"/><circle cx="13" cy="22" r="3"/><circle cx="22" cy="22" r="3"/><circle cx="31" cy="22" r="3"/><circle cx="13" cy="31" r="3"/><circle cx="22" cy="31" r="3"/><circle cx="31" cy="31" r="3"/></svg>'
  },
  mission: {
    name: 'Mission Control', tagline: 'See everything', gradient: 'bg-mission', color: '#5e5ce6', dockOnly: true,
    icon: '<svg viewBox="0 0 44 44" fill="currentColor"><rect x="7" y="8" width="13" height="10" rx="1.5"/><rect x="24" y="8" width="13" height="10" rx="1.5"/><rect x="7" y="22" width="13" height="14" rx="1.5"/><rect x="24" y="22" width="13" height="14" rx="1.5"/></svg>'
  },
  hire: {
    name: 'Hire the team', tagline: 'Start a project', gradient: 'bg-hire', color: '#0a84ff',
    icon: '<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2"><rect x="7" y="12" width="30" height="22" rx="3"/><path d="M7 16 L22 25 L37 16" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  },
  files: {
    name: 'Files', tagline: 'Browse the company', gradient: 'bg-files', color: '#0a84ff',
    icon: '<svg viewBox="0 0 44 44" fill="currentColor"><path d="M8 11 C8 9.5 9 8.5 10.5 8.5 L18 8.5 L21 12 L33 12 C34.5 12 36 13 36 15 L36 32 C36 33.5 34.5 35 33 35 L11 35 C9.5 35 8 33.5 8 32 Z"/></svg>'
  },
  about: {
    name: 'About', tagline: 'About VPV Group', gradient: 'bg-about', color: '#48484a',
    icon: '<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2"><circle cx="22" cy="22" r="14"/><text x="22" y="28" text-anchor="middle" fill="currentColor" font-size="16" font-weight="700" stroke="none">i</text></svg>'
  },
  terminal: {
    name: 'Terminal', tagline: 'Command line', gradient: 'bg-terminal', color: '#1c1c1e',
    icon: '<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2"><rect x="7" y="9" width="30" height="26" rx="3"/><path d="M13 17 L19 22 L13 27" stroke-linecap="round" stroke-linejoin="round"/><line x1="21" y1="28" x2="29" y2="28" stroke-linecap="round"/></svg>'
  },
  messages: {
    name: 'Messages', tagline: 'Team chat', gradient: 'bg-messages', color: '#30d158',
    icon: '<svg viewBox="0 0 44 44" fill="currentColor"><path d="M22 7 C32 7 37 13 37 20 C37 27 32 32 22 32 C20 32 18 31.5 16 30.5 L8 34 L11 27 C8 24 7 22 7 19 C7 12 12 7 22 7 Z"/></svg>'
  }
};
const brandOrder = ['future', 'dream', 'roofcloud', 'gutcheck', 'tripbingo', 'headache'];
const dockOrder = ['mission', 'launchpad', 'future', 'dream', 'roofcloud', 'gutcheck', 'tripbingo', 'headache', 'hire', 'files', 'messages', 'terminal', 'about'];
const allApps = { ...brands, ...utilities };

// ============================================================
// RENDER HELPERS (shared)
// ============================================================
// Website button for brands with a live site: loads it in the laptop's browser (a new tab on phones)
function siteButton(b) {
  return b.linkActive ? `<button type="button" class="app-site-btn" data-open-url="https://${b.link}" title="Open ${b.link} in the browser"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.25"/><path d="M1.75 8h12.5M8 1.75c1.9 1.9 2.75 3.9 2.75 6.25S9.9 12.35 8 14.25C6.1 12.35 5.25 10.35 5.25 8S6.1 3.65 8 1.75Z"/></svg>Website</button>` : '';
}
function renderHero(b) {
  return `
    <div class="app-hero ${b.gradient}">
      <div class="app-hero-top">
        <div class="app-icon-chip">${b.icon}</div>
        <div class="app-hero-text">
          <div class="app-hero-name">${b.name}</div>
          <div class="app-hero-tagline">${b.tagline}</div>
        </div>
        ${b.stage ? `<div class="app-stage-chip">${b.stage}</div>` : ''}
        ${siteButton(b)}
      </div>
    </div>
  `;
}
// The brand one-liner opens the scrolling page (above the first section), not the coloured header.
// Stealth brands skip it: their card already says the same thing.
function appLead(b) {
  return b.stage === 'Stealth' ? '' : `<p class="app-lead" style="--stagger: 0">${b.desc}</p>`;
}

// ============================================================
// BRAND APP CONTENT (same as V3 — tight)
// ============================================================
const bodyRenderers = {
  future: (b) => `
    <div style="--stagger: 0">
      <div class="section-label">Three ways to start</div>
      <div class="project-list">
        ${[{n:'FranchiseOS',m:'Franchisors and multi-unit operators'},{n:'HealthOS',m:'Practices, med spas, and clinics'},{n:'ServiceOS',m:'Trades, distribution, and professional services'}].map(p => `
          <div class="project-card">
            <div class="project-head"><div class="project-name">${p.n}</div></div>
            <div class="project-meta">${p.m}</div>
          </div>
        `).join('')}
      </div>
    </div>
    <div style="--stagger: 1">
      <div class="section-label">How it works</div>
      <div class="journey-list">
        ${['See a demo built for your domain','Scope it on a 30-minute call with a product manager','Start a monthly plan from $3,500/month and follow progress in your client portal'].map(t => `
          <div class="journey-item"><div class="journey-check"></div><div class="journey-text">${t}</div></div>
        `).join('')}
      </div>
    </div>
    <div style="--stagger: 2" class="app-cta-row">
      <a href="#" data-open-url="https://www.future.dev" class="app-cta" style="background: linear-gradient(135deg, #1D57F3, #0e3dbd)">See a demo →</a>
      <button class="app-cta app-cta-secondary" data-open-files="/brands/future-dev/context.md">See the plan</button>
    </div>
  `,
  dream: (b) => `
    <div style="--stagger: 0">
      <div class="section-label">What Dream AI handles</div>
      <div class="journey-list">
        ${['Apple and Google developer account setup, with the exact values for each step','Company formation with an EIN and registered agent (Business plan)','Checks that your name, address, domain, and email match before anything goes to Apple','Your App Store launch checklist','Nothing is sent without your approval'].map(t => `
          <div class="journey-item done feature">
            <div class="journey-check"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M2 6 L5 9 L10 3" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
            <div class="journey-text">${t}</div>
          </div>
        `).join('')}
      </div>
    </div>
    <div style="--stagger: 1">
      <div class="section-label">Free tools for founders</div>
      <div class="project-list">
        <div class="project-card"><div class="project-head"><div class="project-name">Dream Starter Kit</div></div><div class="project-meta">Open source: login, payments, admin, and an AI assistant for web, iPhone, and Android on one backend</div></div>
        <div class="project-card"><div class="project-head"><div class="project-name">Idea library and launch checklist</div></div><div class="project-meta">App ideas to start from and the steps to get into the App Store</div></div>
      </div>
    </div>
    <div style="--stagger: 1">
      <div class="section-label">How it works</div>
      <div class="journey-list">
        ${['Tell Dream AI what you want to launch','Start from the free starter kit','Launch on web, iPhone, and Android'].map(t => `
          <div class="journey-item"><div class="journey-check"></div><div class="journey-text">${t}</div></div>
        `).join('')}
      </div>
    </div>
    <div style="--stagger: 1">
      <div class="section-label">Plans</div>
      <div class="project-list">
        <div class="project-card"><div class="project-head"><div class="project-name">Free</div></div><div class="project-meta">Dream AI, the starter kit and its updates, and free modules</div></div>
        <div class="project-card"><div class="project-head"><div class="project-name">Business · $599/year</div></div><div class="project-meta">Per production site: every paid module and its updates, company formation, and higher Dream AI limits</div></div>
      </div>
    </div>
    <div style="--stagger: 2" class="app-cta-row">
      <a href="#" data-open-url="https://meetdream.com" class="app-cta" style="background: linear-gradient(135deg, #009B53, #006638)">Meet Dream AI →</a>
      <button class="app-cta app-cta-secondary" data-open-external="https://github.com/vpv-group/dream-starter-kit">Get the free kit ↗</button>
    </div>
  `,
  gutcheck: (b) => `
    <div style="--stagger: 0">
      <div class="coming-soon"><div class="coming-soon-inner">
        <div class="coming-soon-badge">Stealth</div>
        <h3>Gut Check</h3>
        <p>Gut Check is in development and not public yet. Subscribe on Substack to hear first when it launches.</p>
      </div></div>
    </div>
    <div style="--stagger: 1" class="app-cta-row">
      <button class="app-cta app-cta-secondary" data-open-url="https://vpvg.substack.com/subscribe">Get launch updates</button>
    </div>
  `,
  tripbingo: (b) => `
    <div style="--stagger: 0">
      <div class="coming-soon"><div class="coming-soon-inner">
        <div class="coming-soon-badge">Stealth</div>
        <h3>Trip Bingo</h3>
        <p>Trip Bingo is in development and not public yet. Subscribe on Substack to hear first when it launches.</p>
      </div></div>
    </div>
    <div style="--stagger: 1" class="app-cta-row">
      <button class="app-cta app-cta-secondary" data-open-url="https://vpvg.substack.com/subscribe">Get launch updates</button>
    </div>
  `,
  roofcloud: (b) => `
    <div style="--stagger: 0">
      <div class="section-label">What it watches</div>
      <div class="journey-list">
        ${['Daily satellite monitoring','Drone inspections with thermal imaging for trapped moisture','AI flags anomalies and drafts reports; a certified thermographer reviews each one','Dashboard with alerts, condition history, and exportable reports'].map(t => `
          <div class="journey-item done feature">
            <div class="journey-check"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M2 6 L5 9 L10 3" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
            <div class="journey-text">${t}</div>
          </div>
        `).join('')}
      </div>
    </div>
    <div style="--stagger: 1">
      <div class="section-label">Join the beta</div>
      <p style="font-size: 14px; line-height: 1.6; color: var(--text-secondary);">Now onboarding commercial roof owners and managers in Middle Tennessee. Plans start at $2,400 a year per roof.</p>
    </div>
    <div style="--stagger: 2" class="app-cta-row">
      <a href="#" data-open-url="https://roofcloud.io" class="app-cta" style="background: linear-gradient(135deg, #507695, #2c4a63)">Join the beta →</a>
    </div>
  `,
  headache: (b) => `
    <div style="--stagger: 0">
      <div class="coming-soon"><div class="coming-soon-inner">
        <div class="coming-soon-badge">Stealth</div>
        <h3>Headache Day</h3>
        <p>Headache Day is in development and not public yet. Subscribe on Substack to hear first when it launches.</p>
      </div></div>
    </div>
    <div style="--stagger: 1" class="app-cta-row">
      <button class="app-cta app-cta-secondary" data-open-url="https://vpvg.substack.com/subscribe">Get launch updates</button>
    </div>
  `
};


// ============================================================
// UTILITY APP RENDERERS
// ============================================================

// ABOUT THIS MAC
// Status link for the About window, built from the last status check (see initSiteStatus)
function aboutStatusHtml() {
  const s = window.__vpvStatus || { state: 'unknown', label: 'status.vpvg.com', url: 'https://status.vpvg.com/' };
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  return `<a class="about-status" data-status-sync href="${esc(s.url)}" target="_blank" rel="noopener" data-status="${esc(s.state)}"><span class="site-status-dot" aria-hidden="true"></span><span class="status-sync-text">${esc(s.label)}</span><svg class="about-status-ext" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg></a>`;
}
function renderAbout() {
  return `
    <div class="about-dialog">
      <svg class="about-logo"><use href="#vpv-logo"/></svg>
      <div class="about-head">
        <h1 class="about-title">VPV Group</h1>
        <div class="about-tagline">Software built to last.</div>
      </div>
      <div class="about-specs">
        <div class="about-spec-key">Founded</div><div class="about-spec-val">2026 · Nashville, TN</div>
        <div class="about-spec-key">Offices</div><div class="about-spec-val">Nashville · Denver · Buenos Aires</div>
        <div class="about-spec-key">Contact</div><div class="about-spec-val">hi@vpvg.com</div>
        <div class="about-spec-key">Status</div><div class="about-spec-val">${aboutStatusHtml()}</div>
      </div>
      <div class="about-buttons">
        <button class="about-btn" data-open-files="/brand-kit">Brand Kit</button>
        <button class="about-btn" data-open-app="hire">Hire the team</button>
      </div>
      <div class="about-legal">
        © <span data-year>${new Date().getFullYear()}</span> VPV Group, LLC.<br>All Rights Reserved.
        <div class="about-credit">Wallpaper photo by <a href="https://unsplash.com/@shutter_speed_?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText" target="_blank" rel="noopener">Shutter Speed<svg class="ext-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg></a> on <a href="https://unsplash.com/photos/dirt-path-through-autumn-forest-XAIQlqC1BfU?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText" target="_blank" rel="noopener">Unsplash<svg class="ext-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg></a></div>
        <div class="about-credit">Weather from the <a href="https://www.weather.gov/" target="_blank" rel="noopener">US National Weather Service<svg class="ext-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg></a> and <a href="https://www.met.no/en" target="_blank" rel="noopener">MET Norway<svg class="ext-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg></a> (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0<svg class="ext-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg></a>); location by <a href="https://www.geojs.io/" target="_blank" rel="noopener">GeoJS<svg class="ext-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg></a></div>
      </div>
    </div>
  `;
}

// HIRE THE TEAM
function renderHire() {
  // Salesforce Web-to-Lead (Slack CRM leads channel). Industry posts to the Lead's Industry picklist, so
  // its options must match Salesforce's values exactly. Timeline has no Salesforce field of its own, so
  // it goes into Description together with About your project on submit.
  return `
    <div class="hire-container" data-hire-root>
      <form class="hire-form" data-hire-form action="https://flow-force-4450.my.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8&amp;orgId=00Diw000003DKnBEAW" method="POST" accept-charset="UTF-8">
        <input type="hidden" name="oid" value="00Diw000003DKnB">
        <input type="hidden" name="lead_source" value="Web">
        <input type="hidden" name="retURL" value="https://vpvg.com/#form-success">
        <input type="hidden" name="captcha_settings" value='{"keyname":"vpvg_website_key","fallback":"true","orgId":"00Diw000003DKnB","ts":""}'>
        <input type="hidden" name="description" data-hire-description>
        <h2>Let's build software that fits.</h2>
        <p>Tell us about your business and what&rsquo;s slowing it down.</p>
        <input type="hidden" name="first_name" data-hire-first>
        <input type="hidden" name="last_name" data-hire-last>
        <div class="hire-row">
          <div class="hire-field"><label class="hire-label" for="hire_name">Full name</label><input class="hire-input" id="hire_name" data-hire="name" maxlength="80" autocomplete="name" placeholder="Jane Smith" required></div>
          <div class="hire-field"><label class="hire-label" for="company">Company</label><input class="hire-input" id="company" name="company" maxlength="40" autocomplete="organization" placeholder="Acme Inc." required></div>
        </div>
        <div class="hire-row">
          <div class="hire-field"><label class="hire-label" for="email">Work email</label><input class="hire-input" id="email" name="email" maxlength="40" type="email" autocomplete="email" placeholder="jane@acme.com" required></div>
          <div class="hire-field"><label class="hire-label" for="phone">Phone</label><input class="hire-input" id="phone" name="phone" maxlength="40" type="tel" autocomplete="tel" placeholder="(615) 555-0100" required></div>
        </div>
        <div class="hire-row">
          <div class="hire-field"><label class="hire-label" for="hire_industry">Industry</label><select class="hire-select" id="hire_industry" name="industry" data-hire="industry" required><option value="" disabled selected>Select industry</option><option>Agriculture</option><option>Apparel</option><option>Banking</option><option>Biotechnology</option><option>Chemicals</option><option>Communications</option><option>Construction</option><option>Consulting</option><option>Education</option><option>Electronics</option><option>Energy</option><option>Engineering</option><option>Entertainment</option><option>Environmental</option><option>Finance</option><option>Food &amp; Beverage</option><option>Government</option><option>Healthcare</option><option>Hospitality</option><option>Insurance</option><option>Machinery</option><option>Manufacturing</option><option>Media</option><option>Not For Profit</option><option>Other</option><option>Recreation</option><option>Retail</option><option>Shipping</option><option>Technology</option><option>Telecommunications</option><option>Transportation</option><option>Utilities</option></select></div>
          <div class="hire-field"><label class="hire-label" for="hire_timeline">Timeline</label><select class="hire-select" id="hire_timeline" data-hire="timeline"><option>ASAP</option><option>Next 30 days</option><option>Next quarter</option><option>Just exploring</option></select></div>
        </div>
        <div class="hire-field"><label class="hire-label" for="hire_details">About your project <span class="hire-count" data-hire-count></span></label><textarea class="hire-textarea" id="hire_details" data-hire="details" rows="3" maxlength="180" required placeholder="What do you want to build, and who is it for? Deadlines and the tools you use today all help."></textarea></div>
        <div class="hire-error" data-hire-error role="alert" hidden></div>
        <div class="hire-submit-row">
          <div class="hire-captcha" data-hire-captcha></div>
          <button type="submit" class="hire-submit" id="slack-crm-lead-form-submit" data-hire-submit disabled>Send inquiry</button>
        </div>
      </form>
      <div class="hire-sidebar">
        <h4>How it works</h4>
        <div class="hire-next"><div class="hire-next-n">1</div><div><strong>Tell us what you need.</strong> We review it and reply with a short Loom video.</div></div>
        <div class="hire-next"><div class="hire-next-n">2</div><div><strong>Scope the first sprint.</strong> A 30-minute call to match you with the right brand.</div></div>
        <div class="hire-next"><div class="hire-next-n">3</div><div><strong>See it working.</strong> A demo in your brand before the full project starts.</div></div>
        <p class="hire-proof">We&rsquo;ve built, scaled, and sold software companies ourselves.</p>
      </div>
    </div>
  `;
}

// BRAND KIT — logos and icons generated from the page's own logo artwork, in every brand colour
const BRAND_KIT = (() => {
  const COLORS = { black: '#000000', white: '#FFFFFF', gray: '#8F8F8F', stone: '#CBCEC4', brown: '#2B2625' };
  const sym = (id) => { const s = document.getElementById(id); return { vb: s.getAttribute('viewBox'), body: s.innerHTML.trim() }; };
  const MARK = sym('vpv-logo'), WORD = sym('vpv-wordmark');
  const paint = (body, color) => body.replace(/currentColor/g, color);
  const logo = (s, color) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${s.vb}">${paint(s.body, color)}</svg>`;
  // App icon: the mark on a rounded square (macOS / iOS proportions)
  const icon = (bg, fg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><rect width="1024" height="1024" rx="228" fill="${bg}"/>` +
    `<svg x="152" y="152" width="720" height="720" viewBox="${MARK.vb}">${paint(MARK.body, fg)}</svg></svg>`;
  const files = {};
  const add = (path, svg, png, note) => { files[path] = { svg, png, note }; };
  for (const [name, hex] of Object.entries(COLORS)) {
    add(`/brand-kit/logos/vpvg-mark-${name}.svg`, () => logo(MARK, hex), [1024, 1024], `Mark, ${name} ${hex}`);
    add(`/brand-kit/logos/vpvg-wordmark-${name}.svg`, () => logo(WORD, hex), [1500, 450], `Wordmark, ${name} ${hex}`);
  }
  add('/brand-kit/icons/vpvg-icon-dark.svg', () => icon('#000000', '#FFFFFF'), [1024, 1024], 'App icon, white mark on black');
  add('/brand-kit/icons/vpvg-icon-light.svg', () => icon('#FFFFFF', '#000000'), [1024, 1024], 'App icon, black mark on white');
  add('/brand-kit/icons/vpvg-icon-gray.svg', () => icon('#8F8F8F', '#FFFFFF'), [1024, 1024], 'App icon, white mark on gray');
  // Site icon (favicon, home-screen and app icon): the V mark traced from the 2000 px artwork, light
  // stone on dark brown. Rounded with transparent corners, and square for places that round it themselves.
  const SITE_D = 'M418.5 424.5 L418.5 1279.5 L419.5 1280.5 L419.5 1293.5 L420.5 1294.5 L420.5 1303.5 L421.5 1304.5 L424.5 1328.5 L429.5 1349.5 L437.5 1374.5 L446.5 1396.5 L466.5 1434.5 L482.5 1458.5 L498.5 1478.5 L511.5 1492.5 L532.5 1512.5 L555.5 1530.5 L594.5 1554.5 L637.5 1573.5 L659.5 1580.5 L684.5 1586.5 L689.5 1586.5 L702.5 1589.5 L709.5 1589.5 L710.5 1590.5 L735.5 1591.5 L736.5 1592.5 L1066.5 1592.5 L1067.5 1591.5 L1087.5 1591.5 L1088.5 1590.5 L1111.5 1589.5 L1112.5 1588.5 L1139.5 1585.5 L1169.5 1579.5 L1203.5 1570.5 L1255.5 1551.5 L1291.5 1534.5 L1335.5 1509.5 L1382.5 1476.5 L1421.5 1442.5 L1449.5 1413.5 L1482.5 1372.5 L1499.5 1347.5 L1522.5 1307.5 L1537.5 1276.5 L1550.5 1244.5 L1564.5 1199.5 L1574.5 1153.5 L1574.5 1147.5 L1575.5 1146.5 L1575.5 1140.5 L1578.5 1125.5 L1578.5 1114.5 L1579.5 1113.5 L1579.5 1102.5 L1580.5 1101.5 L1580.5 1080.5 L1581.5 1079.5 L1581.5 424.5 L1233.5 424.5 L1232.5 425.5 L1221.5 425.5 L1220.5 426.5 L1206.5 427.5 L1187.5 431.5 L1162.5 439.5 L1139.5 450.5 L1137.5 450.5 L1116.5 462.5 L1097.5 475.5 L1077.5 492.5 L1063.5 506.5 L1045.5 528.5 L1025.5 559.5 L1013.5 583.5 L998.5 624.5 L992.5 648.5 L986.5 678.5 L986.5 683.5 L980.5 709.5 L980.5 714.5 L973.5 745.5 L973.5 750.5 L967.5 776.5 L967.5 781.5 L961.5 807.5 L961.5 812.5 L955.5 838.5 L955.5 843.5 L949.5 869.5 L949.5 874.5 L936.5 936.5 L936.5 941.5 L930.5 967.5 L930.5 972.5 L924.5 998.5 L924.5 1003.5 L918.5 1029.5 L918.5 1034.5 L905.5 1096.5 L905.5 1101.5 L899.5 1127.5 L899.5 1132.5 L893.5 1158.5 L893.5 1163.5 L880.5 1225.5 L880.5 1230.5 L874.5 1256.5 L874.5 1261.5 L868.5 1287.5 L868.5 1292.5 L862.5 1318.5 L862.5 1323.5 L843.5 1416.5 L843.5 1421.5 L838.5 1442.5 L837.5 1441.5 L837.5 1434.5 L838.5 1433.5 L841.5 1389.5 L842.5 1388.5 L842.5 1378.5 L843.5 1377.5 L843.5 1367.5 L844.5 1366.5 L844.5 1356.5 L845.5 1355.5 L845.5 1345.5 L846.5 1344.5 L846.5 1334.5 L847.5 1333.5 L847.5 1323.5 L848.5 1322.5 L848.5 1311.5 L849.5 1310.5 L849.5 1300.5 L850.5 1299.5 L850.5 1289.5 L851.5 1288.5 L851.5 1278.5 L852.5 1277.5 L852.5 1267.5 L853.5 1266.5 L853.5 1256.5 L854.5 1255.5 L854.5 1245.5 L855.5 1244.5 L855.5 1234.5 L856.5 1233.5 L856.5 1222.5 L857.5 1221.5 L857.5 1211.5 L858.5 1210.5 L858.5 1200.5 L859.5 1199.5 L859.5 1189.5 L860.5 1188.5 L860.5 1178.5 L861.5 1177.5 L861.5 1167.5 L862.5 1166.5 L862.5 1156.5 L863.5 1155.5 L863.5 1144.5 L864.5 1143.5 L864.5 1133.5 L865.5 1132.5 L865.5 1122.5 L866.5 1121.5 L866.5 1111.5 L867.5 1110.5 L867.5 1100.5 L868.5 1099.5 L868.5 1089.5 L869.5 1088.5 L869.5 1078.5 L870.5 1077.5 L870.5 1066.5 L871.5 1065.5 L871.5 1055.5 L872.5 1054.5 L872.5 1044.5 L873.5 1043.5 L873.5 1033.5 L874.5 1032.5 L874.5 1022.5 L875.5 1021.5 L875.5 1011.5 L876.5 1010.5 L876.5 1000.5 L877.5 999.5 L877.5 989.5 L878.5 988.5 L878.5 977.5 L879.5 976.5 L879.5 966.5 L880.5 965.5 L880.5 955.5 L881.5 954.5 L881.5 944.5 L882.5 943.5 L882.5 933.5 L883.5 932.5 L883.5 922.5 L884.5 921.5 L884.5 911.5 L885.5 910.5 L885.5 899.5 L886.5 898.5 L886.5 888.5 L887.5 887.5 L887.5 877.5 L888.5 876.5 L888.5 866.5 L889.5 865.5 L889.5 855.5 L890.5 854.5 L890.5 844.5 L891.5 843.5 L891.5 833.5 L892.5 832.5 L892.5 822.5 L893.5 821.5 L893.5 810.5 L894.5 809.5 L894.5 799.5 L895.5 798.5 L895.5 788.5 L896.5 787.5 L896.5 777.5 L897.5 776.5 L897.5 766.5 L898.5 765.5 L898.5 755.5 L899.5 754.5 L899.5 744.5 L900.5 743.5 L900.5 732.5 L901.5 731.5 L901.5 721.5 L902.5 720.5 L902.5 710.5 L903.5 709.5 L903.5 699.5 L904.5 698.5 L904.5 688.5 L905.5 687.5 L905.5 677.5 L906.5 676.5 L906.5 666.5 L907.5 665.5 L907.5 654.5 L908.5 653.5 L908.5 643.5 L909.5 642.5 L909.5 632.5 L910.5 631.5 L910.5 599.5 L909.5 598.5 L908.5 583.5 L901.5 556.5 L894.5 538.5 L885.5 520.5 L872.5 500.5 L849.5 474.5 L832.5 460.5 L814.5 448.5 L790.5 436.5 L769.5 429.5 L748.5 425.5 L738.5 425.5 L737.5 424.5Z';
  const siteIcon = (rx) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 2000"><rect width="2000" height="2000"${rx ? ` rx="${rx}"` : ''} fill="#2B2625"/><path fill="#CBCEC4" d="${SITE_D}"/></svg>`;
  const SITE_SIZES = [16, 32, 48, 64, 128, 180, 192, 256, 512, 1024, 2000];
  add('/brand-kit/icons/vpvg-site-icon.svg', () => siteIcon(450), [2000, 2000], 'Site icon, rounded with transparent corners');
  add('/brand-kit/icons/vpvg-site-icon-square.svg', () => siteIcon(0), [2000, 2000], 'Site icon, square (for iOS, social avatars and anything that rounds it)');
  files['/brand-kit/icons/vpvg-site-icon.svg'].sizes = SITE_SIZES;
  files['/brand-kit/icons/vpvg-site-icon.svg'].ico = '/favicon.ico';
  files['/brand-kit/icons/vpvg-site-icon-square.svg'].sizes = SITE_SIZES;
  const cache = {};
  const dataUri = (path) => cache[path] || (cache[path] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(files[path].svg()));

  function toPng(path, size) {
    const [w, h] = size ? [size, size] : files[path].png;
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(img, 0, 0, w, h); c.toBlob(b => b ? resolve(b) : reject(new Error('png')), 'image/png'); };
      img.onerror = () => reject(new Error('svg'));
      img.src = dataUri(path);
    });
  }
  // Saving: inside Claude the page asks the viewer through the downloads capability; opened as a
  // plain web page it falls back to an ordinary download link.
  let downloads = null;
  try { window.claude && window.claude.use && window.claude.use('downloads').then(d => { downloads = d; }, () => {}); } catch (e) {}
  async function saveFile(filename, data, btn) {
    const label = btn ? btn.textContent : '';
    const flash = (t) => { if (!btn) return; btn.textContent = t; setTimeout(() => { btn.textContent = label; }, 1800); };
    if (downloads) {
      try { await downloads.save({ filename, data }); flash('Saved'); return; }
      catch (e) { if (e && (e.code === 'declined' || e.code === 'rate_limited')) { flash(e.code === 'declined' ? 'Cancelled' : 'Try again'); return; } }
    }
    try {
      const blob = data instanceof Blob ? data : new Blob([data], { type: filename.endsWith('.svg') ? 'image/svg+xml' : 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = filename;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      flash('Downloaded');
    } catch (e) { flash("Couldn't save"); }
  }
  async function save(path, format, btn) {
    const name = path.split('/').pop();
    try {
      if (format === 'md') return saveFile(name, fileTexts[path] || '', btn);
      if (format === 'ico') return saveFile(name.replace(/\.svg$/, '.ico'), await (await fetch(files[path].ico)).blob(), btn);
      if (/^png\d+$/.test(format)) { const px = +format.slice(3); return saveFile(name.replace(/\.svg$/, `-${px}.png`), await toPng(path, px), btn); }
      if (format === 'png') return saveFile(name.replace(/\.svg$/, '.png'), await toPng(path), btn);
      return saveFile(name, files[path].svg(), btn);
    } catch (e) { if (btn) { const l = btn.textContent; btn.textContent = "Couldn't save"; setTimeout(() => { btn.textContent = l; }, 1800); } }
  }
  // Whole kit as one zip (JSZip, loaded only when asked for)
  function loadZip() {
    if (window.JSZip) return Promise.resolve(window.JSZip);
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
      s.onload = () => window.JSZip ? resolve(window.JSZip) : reject(new Error('zip'));
      s.onerror = () => reject(new Error('zip'));
      document.head.appendChild(s);
    });
  }
  async function saveZip(btn) {
    const label = btn.textContent;
    btn.textContent = 'Preparing…';
    try {
      const JSZip = await loadZip();
      const zip = new JSZip();
      const root = zip.folder('vpvg-brand-kit');
      for (const path of Object.keys(files)) {
        const rel = path.replace('/brand-kit/', '');
        root.file(rel, files[path].svg());
        if (files[path].sizes) {
          for (const px of files[path].sizes) root.file(rel.replace(/\.svg$/, `-${px}.png`), await toPng(path, px));
          if (files[path].ico) root.file(rel.replace(/\.svg$/, '.ico'), await (await fetch(files[path].ico)).blob());
        } else root.file(rel.replace(/\.svg$/, '.png'), await toPng(path));
      }
      ['/brand-kit/README.md', '/brand-kit/vpvg-ascii.md'].forEach(p => root.file(p.split('/').pop(), fileTexts[p]));
      Object.keys(fileTexts).filter(p => p.startsWith('/brand-kit/company-descriptions/')).forEach(p => root.file(p.replace('/brand-kit/', ''), fileTexts[p]));
      const blob = await zip.generateAsync({ type: 'blob' });
      btn.textContent = label;
      await saveFile('vpvg-brand-kit.zip', blob, btn);
    } catch (e) {
      btn.textContent = "Couldn't build the zip";
      setTimeout(() => { btn.textContent = label; }, 2200);
    }
  }
  return { files, dataUri, save, saveZip, COLORS };
})();

// A folder shows its contents; a path with a file name opens that file
function filesView(path) { return /\.[a-z0-9]+$/i.test(path) ? renderFileViewer(path) : renderFiles(path); }

// Open the Files app at a folder or file (footer Brand Kit and Careers, About → Brand Kit). On the laptop an open
// Files window jumps to the folder; on phones the Files sheet opens there.
function openFilesAt(path) {
  const phone = window.matchMedia('(max-width: 767px)').matches;
  window.__filesStartPath = path;
  if (phone) {
    const icon = document.querySelector('.mobile-app[data-app="files"] .mobile-icon') || document.getElementById('siteMenuBtn');
    if (typeof openMobileApp === 'function') openMobileApp('files', icon);
    return;
  }
  const insideLaptop = document.activeElement && document.activeElement.closest && document.activeElement.closest('.macbook');
  if (!insideLaptop) window.scrollTo({ top: laptopTop(), behavior: 'smooth' });
  const existing = windowManager.windows.find(w => w.app === 'files');
  if (existing) {
    window.__filesStartPath = null;
    const main = existing.el.querySelector('.window-content');
    main.innerHTML = filesView(path);
    initFiles(main);
    if (existing.minimized) existing.restore();
    windowManager.focus(existing);
    return;
  }
  const dockIcon = document.querySelector('.dock-icon[data-app="files"]');
  openDesktopApp('files', dockIcon || document.body);
}
document.addEventListener('click', (e) => {
  // Sites with their own embeddable page open in the laptop's browser (a new tab on phones);
  // sites that refuse frames (GitHub) always open in a new tab
  const u = e.target.closest('[data-open-url]');
  if (u) {
    e.preventDefault();
    if (window.matchMedia('(max-width: 767px)').matches || typeof window.vpvOpenInBrowser !== 'function') window.open(u.dataset.openUrl, '_blank', 'noopener');
    else window.vpvOpenInBrowser(u.dataset.openUrl);
    return;
  }
  // Laptop menu bar: File opens Files, Window shows Mission Control, Help starts the welcome tour
  const m = e.target.closest('.menu-item[data-menu]');
  if (m) {
    const k = m.dataset.menu;
    if (k === 'file') openDesktopApp('files', document.querySelector('.dock-icon[data-app="files"]') || m);
    else if (k === 'window' && typeof openMissionControl === 'function') openMissionControl();
    else if (k === 'help' && typeof startTour === 'function') startTour();
    return;
  }
  const x = e.target.closest('[data-open-external]');
  if (x) { e.preventDefault(); window.open(x.dataset.openExternal, '_blank', 'noopener'); return; }
  const f = e.target.closest('[data-open-files]');
  if (f) { e.preventDefault(); openFilesAt(f.dataset.openFiles); return; }
  const a = e.target.closest('[data-open-app]');
  if (a) {
    e.preventDefault();
    const key = a.dataset.openApp;
    if (window.matchMedia('(max-width: 767px)').matches) {
      const icon = document.querySelector(`.mobile-app[data-app="${key}"] .mobile-icon`) || document.getElementById('siteMenuBtn');
      if (typeof openMobileApp === 'function') openMobileApp(key, icon);
    } else {
      openDesktopApp(key, document.querySelector(`.dock-icon[data-app="${key}"]`) || a);
    }
  }
});

// FILES — Finder-style
// MEDIA KIT — real files under /media-kit/ (built by scripts/build-media-kit.py): Vincent's headshots in
// several sizes and formats, the bio as .md / .docx / .pdf, and a zip of everything
const MEDIA_KIT = (() => {
  const DIR = '/media-kit/';
  const STYLES = { standing: 'Standing', casual: 'Casual', business: 'Business' };
  const SHAPES = { portrait: 'portrait', square: 'square' };
  const headshots = {};
  for (const st of Object.keys(STYLES)) for (const sh of Object.keys(SHAPES)) {
    const name = `vincent-phamvan-${st}-${sh}.jpg`;
    headshots['/brand-kit/media-kit/headshots/' + name] = { base: `${DIR}headshots/vincent-phamvan-${st}-${sh}`, label: `${STYLES[st]}, ${sh}`, shape: sh };
  }
  // Every download of one headshot: [format, long edge in px]
  const VARIANTS = [['jpg', 2000], ['jpg', 1000], ['jpg', 500], ['webp', 2000], ['webp', 1000], ['webp', 500], ['png', 1000], ['png', 500]];
  const dims = (shape, px) => shape === 'square' ? `${px}×${px}` : `${Math.round(px * 2 / 3)}×${px}`;
  const docs = {
    '/brand-kit/media-kit/vincent-phamvan-bio.docx': { url: DIR + 'vincent-phamvan-bio.docx', kind: 'DOCX', note: "Vincent Phamvan's bio as a Word document, with his business headshot" },
    '/brand-kit/media-kit/vincent-phamvan-bio.pdf': { url: DIR + 'vincent-phamvan-bio.pdf', kind: 'PDF', note: "Vincent Phamvan's bio as a PDF, with his business headshot" },
    '/brand-kit/media-kit/vincent-phamvan-media-kit.zip': { url: DIR + 'vincent-phamvan-media-kit.zip', kind: 'ZIP', note: 'Every headshot in every size and format, plus the bio as .md, .docx and .pdf (15.5 MB)' },
  };
  return { headshots, headshotNames: Object.keys(headshots).map(p => p.split('/').pop()), VARIANTS, dims, docs, zipUrl: DIR + 'vincent-phamvan-media-kit.zip', bioUrl: DIR + 'vincent-phamvan-bio.md' };
})();
const filesContent = {
  '/': ['brand-kit', 'brands', 'org', 'why-vpv-group.md', 'careers.md', 'privacy.md', 'terms.md', 'README.md', 'AGENTS.md'],
  // Brand Kit: every logo and icon is generated from the page's own logo artwork (see BRAND_KIT)
  '/brand-kit': ['media-kit', 'company-descriptions', 'logos', 'icons', 'README.md', 'vpvg-ascii.md'],
  '/brand-kit/company-descriptions': ['vpv-group', 'future-dev', 'meet-dream', 'roofcloud', 'README.md'],
  '/brand-kit/company-descriptions/vpv-group': ['vpv-group-description.md'],
  '/brand-kit/company-descriptions/future-dev': ['future-dev-description.md'],
  '/brand-kit/company-descriptions/meet-dream': ['meet-dream-description.md'],
  '/brand-kit/company-descriptions/roofcloud': ['roofcloud-description.md'],
  '/brand-kit/media-kit': ['headshots', 'README.md', 'vincent-phamvan-bio.md', 'vincent-phamvan-bio.docx', 'vincent-phamvan-bio.pdf', 'vincent-phamvan-media-kit.zip'],
  '/brand-kit/media-kit/headshots': MEDIA_KIT.headshotNames,
  '/brand-kit/logos': ['vpvg-mark-black.svg', 'vpvg-mark-white.svg', 'vpvg-mark-gray.svg', 'vpvg-mark-stone.svg', 'vpvg-mark-brown.svg', 'vpvg-wordmark-black.svg', 'vpvg-wordmark-white.svg', 'vpvg-wordmark-gray.svg', 'vpvg-wordmark-stone.svg', 'vpvg-wordmark-brown.svg'],
  '/brand-kit/icons': ['vpvg-site-icon.svg', 'vpvg-site-icon-square.svg', 'vpvg-icon-dark.svg', 'vpvg-icon-light.svg', 'vpvg-icon-gray.svg'],
  '/brands': ['future-dev', 'meet-dream', 'roofcloud', 'gut-check', 'trip-bingo', 'headache-day', 'README.md'],
  '/brands/roofcloud': ['context.md'],
  '/org': ['people', 'sops', 'decisions', 'policies', 'tools', 'company'],
  '/brands/future-dev': ['context.md', 'marketing-strategy.md', 'business-plan.md'],
  '/brands/meet-dream': ['context.md', 'business-plan.md', 'pricing-strategy.md']
};
const fileTexts = {
  '/brand-kit/media-kit/README.md': `# VPV Group Media Kit\n\nEverything press, partners, and event organizers need to write about VPV Group (VPVG) and its President, Vincent Phamvan.\n\n## Founder\n\n### Vincent Phamvan, President, VPV Group\n\n**Short bio (1 sentence)**\n\nVincent Phamvan is the President of VPV Group (VPVG), a Nashville holding company that builds and runs software brands.\n\n**Medium bio (2 sentences)**\n\nVincent Phamvan is the President of VPV Group (VPVG), a Nashville holding company that builds and runs software brands including Future.dev and Meet Dream. He founded Vyten, a no-code app builder acquired by Shoutem, and is a three-time CMO, a Nashville Business Journal 40 Under 40 honoree, and a Forbes Council member.\n\n**Full bio**\n\nVincent Phamvan is the President of VPV Group (VPVG), an independent holding company in Nashville that builds and runs focused software brands. The portfolio includes Future.dev, which builds custom AI software on the systems a business already runs, and Meet Dream, an AI Chief of Staff for software and app founders. Before VPVG, he founded Vyten, a no-code app builder that was acquired by Shoutem.\n\nHe is a three-time Chief Marketing Officer, formerly at Thrive Health Tech, which helps make health care easier; Teal, which simplifies the job search with career tools; and Simplr, an AI-powered enterprise CX startup, where he was responsible for the growth of new B2B enterprise clients, including Vans, The North Face, Allbirds, and Calendly.\n\nVincent is a 40 Under 40 Award recipient from the Nashville Business Journal and a Forbes Council member, and his work has been featured in Forbes, Inc., Entrepreneur, Fast Company, and The Tennessean. He holds a BA in Communication Studies from UCLA. His nonprofit interests are supporting and fundraising for at-risk youth development through organizations like Water Walkers, UCLA Unicamp, and St. Jude Children's Research Hospital.\n\n- **Forbes profile:** https://councils.forbes.com/profile/Vincent-Phamvan-Founder-Future-dev/6c2e2c5b-93f3-462d-9b27-5dc98af18e81\n- **VPV Group on LinkedIn:** https://www.linkedin.com/company/vpvg/\n- **LinkedIn:** https://www.linkedin.com/in/vincentpv/\n- **Instagram:** https://instagram.com/vincentpv\n- **X:** https://x.com/vphamvan\n- **YouTube:** https://www.youtube.com/vincentpv\n- **GitHub:** https://github.com/vincentpv2\n- **Substack:** https://vpvg.substack.com\n\n### Headshots\n\nSix headshots (standing, casual, and business; portrait and square) are in the **headshots** folder, as JPG and WebP at 2000, 1000, and 500 px and PNG at 1000 and 500 px. The bio is here as .md, .docx, and .pdf. **Download all (.zip)** in this folder saves every headshot and the bio in one file. Higher-resolution originals are available on request from **hi@vpvg.com**.\n\n## Company\n\n### Logos\n\nEvery VPVG logo, in black, white, gray, stone, and dark brown, and every app icon, as SVG and PNG, is in **Brand Kit**, along with the site icon (rounded and square, as SVG, PNG from 16 to 2000 px, and ICO). Use **Download all (.zip)** in the Brand Kit folder for the full set.\n\n### Tagline\n\nSoftware built to last.\n\n### One-liner\n\nMost software is built for someone else's business. VPV Group builds and runs focused software brands, from custom AI software to an AI Chief of Staff for app founders, so you get tools your team and customers actually use.\n\n### About us\n\nVPV Group is an independent holding company in Nashville. It builds and runs focused software brands, so businesses get tools that fit how they work. Offices in Nashville, Denver, and Buenos Aires.\n\n### Brands\n\n- **Future.dev** (live): custom AI software built on the systems a business already runs. https://www.future.dev\n- **Meet Dream** (live): an AI Chief of Staff for software and app founders, plus free tools like the open-source Dream Starter Kit. https://meetdream.com\n- **RoofCloud** (beta): commercial roof monitoring from satellite, drone, and thermal imaging. https://roofcloud.io\n- **Vyten**: a no-code builder for 15,000+ Shoutem apps, acquired by Shoutem.\n\n### Media mentions\n\nVincent and VPVG's brands have been featured in Forbes, Inc., Fast Company, Entrepreneur, and The Tennessean.\n\n## Contact\n\nPress and partnerships: **hi@vpvg.com**\n`,
  '/brand-kit/media-kit/vincent-phamvan-bio.md': `# Vincent Phamvan, President, VPV Group\n\n## Short\n\nVincent Phamvan is the President of VPV Group (VPVG), a Nashville holding company that builds and runs software brands.\n\n## Medium\n\nVincent Phamvan is the President of VPV Group (VPVG), a Nashville holding company that builds and runs software brands including Future.dev and Meet Dream. He founded Vyten, a no-code app builder acquired by Shoutem, and is a three-time CMO, a Nashville Business Journal 40 Under 40 honoree, and a Forbes Council member.\n\n## Full\n\nVincent Phamvan is the President of VPV Group (VPVG), an independent holding company in Nashville that builds and runs focused software brands. The portfolio includes Future.dev, which builds custom AI software on the systems a business already runs, and Meet Dream, an AI Chief of Staff for software and app founders. Before VPVG, he founded Vyten, a no-code app builder that was acquired by Shoutem.\n\nHe is a three-time Chief Marketing Officer, formerly at Thrive Health Tech, which helps make health care easier; Teal, which simplifies the job search with career tools; and Simplr, an AI-powered enterprise CX startup, where he was responsible for the growth of new B2B enterprise clients, including Vans, The North Face, Allbirds, and Calendly.\n\nVincent is a 40 Under 40 Award recipient from the Nashville Business Journal and a Forbes Council member, and his work has been featured in Forbes, Inc., Entrepreneur, Fast Company, and The Tennessean. He holds a BA in Communication Studies from UCLA. His nonprofit interests are supporting and fundraising for at-risk youth development through organizations like Water Walkers, UCLA Unicamp, and St. Jude Children's Research Hospital.\n\n## Headshots\n\nSix headshots (standing, casual and business; portrait and square), each as JPG and WebP at 2000, 1000 and 500 px on the long side, and PNG at 1000 and 500 px. They are in the headshots folder of this media kit, and in vincent-phamvan-media-kit.zip with this bio.\n\n## Links\n\n- Website: https://vpvg.com\n- Forbes Councils: https://councils.forbes.com/profile/Vincent-Phamvan-Founder-Future-dev/6c2e2c5b-93f3-462d-9b27-5dc98af18e81\n- VPV Group on LinkedIn: https://www.linkedin.com/company/vpvg/\n\n## Social\n\n- LinkedIn: https://www.linkedin.com/in/vincentpv/\n- Instagram: https://instagram.com/vincentpv\n- X: https://x.com/vphamvan\n- YouTube: https://www.youtube.com/vincentpv\n- GitHub: https://github.com/vincentpv2\n- Substack: https://vpvg.substack.com\n\n## Contact\n\nPress and partnerships: hi@vpvg.com\n`,
  '/brands/README.md': `# Brands\n\nEach folder holds one VPV Group brand's context. Brand-level docs take precedence over organization docs.\n\n- **future-dev**: custom AI software built on the systems a business already runs. Live.\n- **meet-dream**: AI Chief of Staff for software and app founders, plus free tools like the Dream Starter Kit. Live.\n- **roofcloud**: commercial roof monitoring from satellite, drone, and thermal imaging. Beta.\n- **gut-check**, **trip-bingo**, **headache-day**: in stealth.\n\nMore brands are added here as they launch.`,
  '/why-vpv-group.md': `# Why VPV Group\n\nMost software is built for someone else's business. VPV Group builds and runs focused software brands, from custom AI software to an AI Chief of Staff for app founders, so you get tools your team and customers actually use.\n\n## You shouldn't have to work around your software\n\nTools that don't fit turn every week into workarounds, and agencies that disappear after launch leave you holding the problem. We've built, scaled, and sold software companies ourselves, so we build what we'd want to rely on.\n\n- **Built and sold Vyten,** our no-code app builder, to Shoutem.\n- **Featured in** Inc., Forbes, Fast Company, and Entrepreneur.\n- **Offices** in Nashville, Denver, and Buenos Aires.\n\n## How it works\n\n1. **Tell us what you need.** Share your business and what's slowing it down.\n2. **Scope the first sprint.** On a 30-minute call, we match you with the right brand and agree on a focused first sprint.\n3. **See it working.** Get a working demo in your brand before the full project starts.\n\n## Stop paying for software nobody uses\n\nEvery month on the wrong tools costs you time, money, and customers. Work with a team that builds software your customers keep using, and keeps it running long after launch.\n\n**Hire the team:** open Hire the team in the dock, or email hi@vpvg.com.`,
  '/agent-view.md': `# vpvg.com (agent view)\n\nMost software is built for someone else's business. VPV Group builds and runs focused software brands, from custom AI software to an AI Chief of Staff for app founders, so businesses get tools their team and customers actually use. Offices in Nashville, Denver, and Buenos Aires.\n\n**Get started:** hire the team at https://vpvg.com (Hire the team) or email hi@vpvg.com.\n\n## How it works\n\n1. Tell us what you need.\n2. Scope the first sprint on a 30-minute call.\n3. See a working demo in your brand before the full project starts.\n\n## Track record\n\n- Built and sold Vyten, our no-code app builder, to Shoutem.\n- Featured in Inc., Forbes, Fast Company, and Entrepreneur.\n\n## Brands\n\n- **Future.dev** (live): custom AI software built on the systems a business already runs. https://www.future.dev\n- **Meet Dream** (live): an AI Chief of Staff for software and app founders, plus free tools like the open-source Dream Starter Kit. https://meetdream.com\n- **RoofCloud** (beta): commercial roof monitoring from satellite, drone, and thermal imaging. https://roofcloud.io\n- **Gut Check**, **Trip Bingo**, **Headache Day** (stealth)\n- **Vyten** was acquired by Shoutem.\n\n## Leadership\n\n- Vincent Phamvan, https://github.com/vincentpv2\n- Abby Landes, https://github.com/abbyvpv\n- Franco Galan, https://github.com/f-galan\n\n## Resources\n\n- Vincent's Substack: https://vpvg.substack.com\n- Dream Starter Kit: https://github.com/vpv-group/dream-starter-kit\n- Book a Consulting Call: https://book.vpvg.com/\n- Brand Kit: logos and icons in the Files app\n- Status: https://status.vpvg.com\n\n## Contact\n\n- Email: hi@vpvg.com\n- LinkedIn: https://www.linkedin.com/company/vpvg/\n- Careers: email hi@vpvg.com with a GitHub or LinkedIn profile`,
  '/privacy.md': `# Privacy\n\nThis page explains what vpvg.com does with information when you visit.\n\n## What we collect\n\n- **Nothing through accounts.** The site has no sign-up or login.\n- **Messages you send us.** If you email hi@vpvg.com or use Hire the team, we use what you send only to reply.\n- **Your widget layout.** If you rearrange the desktop widgets, your browser remembers the layout on your own device. It is not sent to us.\n- **Your approximate location, for the weather widget.** The page looks up the city your IP address points to with GeoJS, then asks a weather service for that spot. The city and the reading are kept in your browser for a few hours and are not sent to us.\n\n## Services the page loads\n\n- **GeoJS** to find your approximate city from your IP address\n- **US National Weather Service** for the weather widget in the US, and when your location can't be found (Nashville)\n- **MET Norway** for the weather widget outside the US\n- **GitHub** for the Dream Starter Kit buttons\n- **Substack** for the newsletter signup and the Latest Post widget's cover image\n- **rss2json** to read the latest post from the Substack feed\n\nEach of these receives the standard information a browser sends when it loads something, such as your IP address. Their own privacy policies apply.\n\n## Questions\n\nEmail **hi@vpvg.com**.`,
  '/terms.md': `# Terms\n\nBy using vpvg.com you agree to these terms.\n\n## Content\n\n- The site, its text, and the VPV Group logos are owned by VPV Group. The Brand Kit files may be used to refer to VPV Group.\n- Other names and logos shown, including press and partner logos, belong to their owners.\n\n## Links\n\nThe site links to other websites, including our brands, GitHub, LinkedIn, and Substack. We aren't responsible for their content or policies.\n\n## No warranty\n\nThe site is provided as is. Information on it may change without notice.\n\n## Contact\n\nEmail **hi@vpvg.com**.`,
  '/careers.md': `# Careers at VPV Group\n\nWant to build software people keep using, with a team that sticks around? We're always glad to hear from engineers, designers, marketers, and operators.\n\n## How to apply\n\nEmail **hi@vpvg.com** with:\n\n- your GitHub profile or LinkedIn profile\n- a line or two on what you'd like to work on\n\nWe read every message and reply when there's a fit.`,
  // Company descriptions for VPV Group and each public brand, one folder each
  '/brand-kit/company-descriptions/README.md': `# Company descriptions\n\nHow to describe VPV Group and each public brand. Every folder has one file with the same description at four lengths:\n\n- **Tagline:** a few words, for logos and headers\n- **One-liner:** problem, solution, result, for bios and introductions\n- **Short:** a paragraph, for About sections and press\n- **Full:** who the customer is, their problem, how the brand helps, the plan, the call to action, and what success and failure look like\n\n## Folders\n\n- \`vpv-group/\` the holding company\n- \`future-dev/\` custom AI software built on the systems a business already runs\n- \`meet-dream/\` AI Chief of Staff for software and app founders\n- \`roofcloud/\` commercial roof monitoring (beta)\n\nGut Check, Trip Bingo, and Headache Day are in stealth and get a description when they launch.\n\n## Using them\n\n- Click any part of a description to copy it.\n- The customer is always the hero of the story. The brand is the guide.\n- Use the lines as written where you can, so every page and pitch tells the same story.\n- Prices and offers in these files match the brand sites. Check the site before quoting one.\n\nQuestions: hi@vpvg.com`,
  '/brand-kit/company-descriptions/vpv-group/vpv-group-description.md': `# VPV Group company description\n\nHow to describe VPV Group, at four lengths. Copy the one that fits the space you have.\n\n## Tagline\n\nSoftware built to last.\n\n## One-liner\n\nMost software is built for someone else's business. VPV Group builds and runs focused software brands, from custom AI software to an AI Chief of Staff for app founders, so you get tools your team and customers actually use.\n\n## Short\n\nMost businesses run on software that was built for someone else, so their teams work around it every day. VPV Group is a Nashville holding company that builds and runs focused software brands, each made for one kind of customer and one problem. Tell us what you need, scope the first sprint on a 30-minute call, and see a working demo in your brand before the full project starts.\n\n## Full\n\n### 1. A character\n\nOwners and operators of established businesses, and founders building new software, who want tools that fit the way they work.\n\n### 2. Has a problem\n\n- **Villain:** software built for someone else's business.\n- **External:** generic tools don't fit, so the team fills the gaps by hand.\n- **Internal:** they feel stuck paying for software they work around instead of with.\n- **Philosophical:** a business shouldn't have to bend to its software. Software should fit the business.\n\n### 3. And meets a guide\n\n- **Empathy:** we've built, scaled, and sold software companies ourselves, so we know what it costs when the tools don't fit.\n- **Authority:** built and sold Vyten, a no-code app builder, to Shoutem. Featured in Inc., Forbes, Fast Company, and Entrepreneur. Offices in Nashville, Denver, and Buenos Aires.\n\n### 4. Who gives them a plan\n\n1. Tell us what you need. We review it and reply with a short Loom video.\n2. Scope the first sprint on a 30-minute call that matches you with the right brand.\n3. See a working demo in your brand before the full project starts.\n\n### 5. And calls them to action\n\n- **Direct:** Hire the team at vpvg.com, or email hi@vpvg.com.\n- **Transitional:** Subscribe to Vincent's Substack, or book a consulting call at book.vpvg.com.\n\n### 6. That ends in success\n\nSoftware that fits how the business runs, that the team and customers actually use, and that keeps working for years.\n\n### 7. And helps them avoid failure\n\nMore years of renting tools that almost fit, with people doing by hand what the software should do.\n\n### Transformation\n\nFrom working around software built for someone else, to running on software built for them.`,
  '/brand-kit/company-descriptions/future-dev/future-dev-description.md': `# Future.dev company description\n\nHow to describe Future.dev, at four lengths. Copy the one that fits the space you have.\n\n## Tagline\n\nAI software built around how your business runs.\n\n## One-liner\n\nYour POS, CRM, EMR, and accounting tools don't talk to each other, so your team fills the gaps by hand. Future.dev builds custom AI software on the systems you already run, so the busywork disappears and you own the code.\n\n## Short\n\nEstablished businesses run on a stack of tools that don't talk to each other, and their teams pay for it in manual work. Future.dev builds custom AI software on top of the systems you already run, starting from FranchiseOS, HealthOS, or ServiceOS. See a demo built for your domain, scope it on a 30-minute call, and start a monthly plan. You own the code.\n\n## Full\n\n### 1. A character\n\nOwners and operators of established businesses: franchisors and multi-unit operators, practices, med spas, and clinics, and trades, distribution, and professional services firms. They want their systems to work together without replacing them.\n\n### 2. Has a problem\n\n- **Villain:** disconnected systems and the busywork between them.\n- **External:** the POS, CRM, EMR, and accounting tools don't talk to each other, so the team fills the gaps by hand.\n- **Internal:** they're tired of paying more every year for software that still leaves the work to their people, and they worry AI is passing them by.\n- **Philosophical:** a business that has earned its way of working shouldn't have to rent software built for someone else. It should own software built around how it runs.\n\n### 3. And meets a guide\n\n- **Empathy:** we know your systems took years to set up, and that ripping them out isn't an option. We build on what you already run.\n- **Authority:** Future.dev is a VPV Group brand, from a team that has built, scaled, and sold software companies. Three launch products: FranchiseOS, HealthOS, and ServiceOS. Every project is scoped with a product manager.\n\n### 4. Who gives them a plan\n\n1. See a demo built for your domain.\n2. Scope it on a 30-minute call with a product manager.\n3. Start a monthly plan from $3,500/month and follow progress in your client portal.\n\n### 5. And calls them to action\n\n- **Direct:** See a demo at future.dev.\n- **Transitional:** See the plan and pricing.\n\n### 6. That ends in success\n\nThe systems you already run finally work together. The busywork disappears, the team gets its time back, and you own the code.\n\n### 7. And helps them avoid failure\n\nAnother year of staff re-keying data between tools, rising subscription bills for software you'll never own, and competitors putting AI to work first.\n\n### Transformation\n\nFrom renting software that doesn't fit, to owning AI software built around how the business runs.`,
  '/brand-kit/company-descriptions/meet-dream/meet-dream-description.md': `# Meet Dream company description\n\nHow to describe Meet Dream, at four lengths. Copy the one that fits the space you have.\n\n## Tagline\n\nAI Chief of Staff for software and app founders.\n\n## One-liner\n\nFounders lose months to setup before they build anything new: company paperwork, developer accounts, login, payments, and admin. Dream AI, your AI Chief of Staff, works through it with you, and the free Dream Starter Kit covers the code, so you launch months sooner.\n\n## Short\n\nEvery founder loses months to the same setup before building anything new: forming the company, opening Apple and Google developer accounts, and wiring up login, payments, and admin. Dream AI is an AI Chief of Staff that works through each step with you, and the free, open-source Dream Starter Kit covers the code for web, iPhone, and Android. Tell Dream AI what you want to launch, start from the kit, and ship months sooner.\n\n## Full\n\n### 1. A character\n\nSoftware and app founders who want to get their idea into customers' hands on web, iPhone, and Android.\n\n### 2. Has a problem\n\n- **Villain:** the months of setup that come before the real work.\n- **External:** company paperwork, Apple and Google developer accounts, login, payments, and admin all have to exist before the product does.\n- **Internal:** they feel buried in steps nobody warned them about, and afraid one mismatched detail will get them rejected by Apple.\n- **Philosophical:** founders should spend their time on what makes their product different, not on rebuilding what every app needs.\n\n### 3. And meets a guide\n\n- **Empathy:** we've launched apps ourselves and lost the same months to the same setup.\n- **Authority:** Dream AI gives the exact values for each step of developer account setup and checks that your name, address, domain, and email match before anything goes to Apple. Nothing is sent without your approval. The Dream Starter Kit is free and open source. Meet Dream is a VPV Group brand, from the team that built Vyten, a no-code app builder acquired by Shoutem.\n\n### 4. Who gives them a plan\n\n1. Tell Dream AI what you want to launch.\n2. Start from the free starter kit.\n3. Launch on web, iPhone, and Android.\n\n### 5. And calls them to action\n\n- **Direct:** Meet Dream AI at meetdream.com.\n- **Transitional:** Get the free Dream Starter Kit on GitHub, or use the idea library and App Store launch checklist.\n\n### 6. That ends in success\n\nThe company is formed, the developer accounts are approved, and login, payments, and admin already work. The founder launches months sooner and spends that time on the product.\n\n### 7. And helps them avoid failure\n\nMonths gone before a single customer sees the product, rejected App Store submissions, and an idea that stalls in setup.\n\n### Plans\n\n- **Free:** Dream AI, the starter kit and its updates, and free modules.\n- **Business, $599 a year per production site:** every paid module and its updates, company formation with an EIN and registered agent, and higher Dream AI limits.\n\n### Transformation\n\nFrom stuck in setup, to launched.`,
  '/brand-kit/company-descriptions/roofcloud/roofcloud-description.md': `# RoofCloud company description\n\nHow to describe RoofCloud (beta), at four lengths. Copy the one that fits the space you have.\n\n## Tagline\n\nUnbiased reports. Continuous watch. Never on your roof.\n\n## One-liner\n\nRoof problems usually show up as leaks after the damage is done, and inspections often come from the people selling the repair. RoofCloud watches commercial roofs every day from satellite, drone, and thermal imaging, so you catch problems early with reports you can trust.\n\n## Short\n\nMost commercial roof problems are found when water comes through the ceiling, and the inspection usually comes from whoever is selling the repair. RoofCloud watches your roof every day from satellite, drone, and thermal imaging, without anyone walking on it. AI flags anomalies and a certified thermographer reviews every report, so you catch problems early and know the findings are unbiased.\n\n## Full\n\n### 1. A character\n\nCommercial roof owners and property managers who want to protect their buildings and budget for repairs before they become emergencies.\n\n### 2. Has a problem\n\n- **Villain:** damage nobody sees until it leaks.\n- **External:** roof problems show up as leaks after the damage is done, and trapped moisture is invisible from the surface.\n- **Internal:** they don't know what condition the roof is really in, and they can't tell whether an inspection is honest when it comes from the people selling the repair.\n- **Philosophical:** a roof owner deserves the truth about their roof from someone with nothing to sell them.\n\n### 3. And meets a guide\n\n- **Empathy:** we know how it feels to hear about a roof problem for the first time from a tenant with a bucket.\n- **Authority:** daily satellite monitoring, drone inspections with thermal imaging for trapped moisture, and AI that flags anomalies and drafts reports. A certified thermographer reviews each one. RoofCloud doesn't sell repairs. It is a VPV Group brand.\n\n### 4. Who gives them a plan\n\n1. Join the beta and add your roof.\n2. RoofCloud watches it every day from satellite, drone, and thermal imaging. Nobody walks on your roof.\n3. Get alerts, condition history, and exportable reports in your dashboard.\n\n### 5. And calls them to action\n\n- **Direct:** Join the beta at roofcloud.io. Now onboarding commercial roof owners and managers in Middle Tennessee, with plans from $2,400 a year per roof.\n- **Transitional:** See what RoofCloud watches at roofcloud.io.\n\n### 6. That ends in success\n\nProblems are caught early, while they're small. Repairs are planned and budgeted, the condition history is on record, and every report can be trusted.\n\n### 7. And helps them avoid failure\n\nFinding out from a leak, paying for emergency repairs and interior damage, and replacing a roof early on the word of someone selling the replacement.\n\n### Transformation\n\nFrom guessing about the roof, to knowing its condition every day.`,
  '/brand-kit/README.md': `# VPV Group Brand Kit\n\nLogos and icons for VPV Group (VPVG). Every file comes as SVG and PNG; **Download all (.zip)** in this folder saves the whole kit.\n\n## What's inside\n\n- \`media-kit/\` Vincent Phamvan's bio and headshots, for press and event organizers\n- \`logos/\` the VPVG mark (square) and wordmark (horizontal), each in black, white, gray, stone and dark brown\n- \`icons/\` the site icon (the V mark in stone on dark brown, as used for vpvg.com's favicon and home-screen icon), rounded with transparent corners and square, as SVG, PNG from 16 to 2000 px and ICO; and app icons: the mark on a rounded square, in dark, light and gray\n- \`company-descriptions/\` how to describe VPV Group, Future.dev, Meet Dream and RoofCloud, one folder each: tagline, one-liner, short, and full\n- \`vpvg-ascii.md\` the VPVG wordmark as ASCII art in four sizes, for terminals and READMEs\n\n## Colors\n\n- **Black** \`#000000\` on light backgrounds\n- **White** \`#FFFFFF\` on dark backgrounds and photos\n- **Gray** \`#8F8F8F\` for quiet placements, such as partner and press rows\n- **Stone** \`#CBCEC4\` on dark brown backgrounds, as in the site icon\n- **Dark brown** \`#2B2625\` on stone and other light backgrounds\n\n## Using the logo\n\n- Keep clear space around the logo of at least a quarter of its height.\n- Use the wordmark where there is room and the mark where space is tight, such as avatars and favicons.\n- Don't stretch, rotate, outline, or recolor the logo outside the colors above.\n\nQuestions: hi@vpvg.com`,
  '/README.md': `# vpvg-context\n\nOur shared repository of Markdown that holds how we work, what we are building, and why.\n\n## Map\n\n- \`org/\` organization-wide context\n- \`brands/<slug>/\` per-brand context\n- \`templates/\` doc templates\n- \`ai/\` how AI tools connect\n\n## Rules\n\nA brand doc at the same relative path as an org doc replaces it and declares \`overrides:\`.`,
  '/AGENTS.md': `# AGENTS.md\n\nRules every AI agent follows in this repo.\n\n## Precedence\n\n1. User instructions in-session\n2. Brand-level docs (\`brands/<slug>/\`)\n3. Organization docs (\`org/\`)\n4. Templates\n\n## Writing style\n\n- Markdown, plain\n- Short sections\n- No marketing voice\n- Dates in ISO: 2026-11-16`,
  '/brands/future-dev/context.md': `# future-dev context\n\n## What it is\n\nFuture.dev builds custom AI software that runs on the systems a business already uses (POS, CRM, EMR, accounting), and the client owns the code.\n\n## Who it's for\n\nFranchisors and established US businesses: multi-location brands, health practices, trades, distributors, and professional firms.\n\n## Offer\n\n- **FranchiseOS** for franchisors and multi-unit operators\n- **HealthOS** for practices, med spas, and clinics\n- **ServiceOS** for trades, distribution, and professional services\n\nMonthly plans from $3,500 a month on a 36-month term ($4,000 on 12 months, $5,000 on 3 months), each covering about 25 story points of senior work, with progress tracked in a client portal.`,
  '/brands/meet-dream/context.md': `# meet-dream context\n\n## What it is\n\nMeet Dream is an AI Chief of Staff for software and app founders. Dream AI works through company formation, Apple and Google developer accounts, and launch with the founder, and Meet Dream's free tools include the Dream Starter Kit: a free, open-source starter kit for web, iPhone, and Android apps on one Supabase backend (Next.js, Expo, Supabase, Stripe). Kit updates arrive as pull requests.\n\n## Offer\n\n- **Free**: the kit, kit updates, free modules, and help with Apple and Google developer accounts\n- **Business**: $599 a year per production site, with every paid module and company formation help\n\n## Free tools\n\nAn App Store launch checklist and a library of scored app ideas.`,
  '/brands/roofcloud/context.md': `# roofcloud context\n\n## What it is\n\nRoofCloud monitors commercial roofs with daily satellite checks, drone and thermal inspections, and AI-drafted reports reviewed by a certified thermographer.\n\n## Stage\n\n- **Beta**, launching in Middle Tennessee\n\n## Offer\n\nWatch, Plus (from $2,400 a year per roof), and Premium. Start with a $500 scan.`,
};
function renderFiles(path = '/') {
  const files = filesContent[path] || [];
  const parts = path === '/' ? [] : path.split('/').filter(Boolean);
  const crumbs = ['<span class="crumb" data-path="/">root</span>', ...parts.map((p, i) => `<span class="crumb" data-path="/${parts.slice(0, i+1).join('/')}">${p}</span>`)].join(' / ');
  const isFile = (name) => name.includes('.');
  const inKit = path === '/brand-kit' || path.startsWith('/brand-kit/');
  return `
    <div class="files-container" data-files-root data-path="${path}">
      <div class="files-sidebar${window.__filesNavOpen ? ' expanded' : ''}">
        <button type="button" class="files-sidebar-toggle" data-files-toggle aria-expanded="${window.__filesNavOpen ? 'true' : 'false'}">
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M1 5 C1 4 2 3 3 3 L6 3 L7 4 L13 4 C14 4 15 5 15 6 L15 12 C15 13 14 14 13 14 L3 14 C2 14 1 13 1 12 Z"/></svg>
          <span>${path === '/' ? 'vpvg-context' : path.split('/').filter(Boolean).pop()}</span>
          <svg class="files-sidebar-chev" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <div class="files-sidebar-section">Favorites</div>
        <div class="files-sidebar-item ${inKit?'active':''}" data-path="/brand-kit">
          <svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1.5 9.9 5.4 14.2 6 11.1 9 11.8 13.3 8 11.3 4.2 13.3 4.9 9 1.8 6 6.1 5.4Z"/></svg>
          Brand Kit
        </div>
        <div class="files-sidebar-item ${path==='/'?'active':''}" data-path="/">
          <svg viewBox="0 0 16 16" fill="currentColor"><path d="M2 5 L8 1 L14 5 L14 14 L10 14 L10 10 L6 10 L6 14 L2 14 Z"/></svg>
          vpvg-context
        </div>
        <div class="files-sidebar-item" data-path="/brands">
          <svg viewBox="0 0 16 16" fill="currentColor"><path d="M1 5 C1 4 2 3 3 3 L6 3 L7 4 L13 4 C14 4 15 5 15 6 L15 12 C15 13 14 14 13 14 L3 14 C2 14 1 13 1 12 Z"/></svg>
          brands
        </div>
        <div class="files-sidebar-item" data-path="/org">
          <svg viewBox="0 0 16 16" fill="currentColor"><path d="M1 5 C1 4 2 3 3 3 L6 3 L7 4 L13 4 C14 4 15 5 15 6 L15 12 C15 13 14 14 13 14 L3 14 C2 14 1 13 1 12 Z"/></svg>
          org
        </div>
        <div class="files-sidebar-item" data-path="/org/eos">
          <svg viewBox="0 0 16 16" fill="currentColor"><path d="M1 5 C1 4 2 3 3 3 L6 3 L7 4 L13 4 C14 4 15 5 15 6 L15 12 C15 13 14 14 13 14 L3 14 C2 14 1 13 1 12 Z"/></svg>
          EOS
        </div>
        <div class="files-sidebar-section" style="margin-top:12px">Links</div>
        <div class="files-sidebar-item" data-open-external="https://github.com/vpv-group/dream-starter-kit">
          <svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 0 C3.6 0 0 3.6 0 8 C0 11.5 2.3 14.5 5.5 15.6 L5.5 14 C3.2 14.5 2.7 13 2.7 13 C2.3 12.1 1.8 11.9 1.8 11.9 C1.1 11.4 1.9 11.4 1.9 11.4 C2.7 11.5 3.1 12.2 3.1 12.2 C3.8 13.4 5 13.1 5.5 12.9 C5.6 12.4 5.8 12 6 11.8 C4.1 11.6 2.2 10.9 2.2 7.5 C2.2 6.5 2.5 5.7 3.1 5.1 C3 4.9 2.7 4 3.2 2.8 C3.2 2.8 4 2.5 5.5 3.6 C6.2 3.4 7 3.3 7.8 3.3 C8.6 3.3 9.4 3.4 10.1 3.6 C11.6 2.5 12.4 2.8 12.4 2.8 C12.9 4 12.6 4.9 12.5 5.1 C13.1 5.7 13.4 6.5 13.4 7.5 C13.4 10.9 11.5 11.6 9.6 11.8 C9.8 12.1 10 12.6 10 13.3 L10 15.6 C13.3 14.5 15.6 11.5 15.6 8 C16 3.6 12.4 0 8 0 Z"/></svg>
          Dream Starter Kit ↗
        </div>
      </div>
      <div class="files-main" data-files-main>
        <div class="files-breadcrumb">${crumbs}${path.startsWith('/brand-kit/media-kit') ? `<a class="bk-btn bk-zip" href="${MEDIA_KIT.zipUrl}" download>Download all (.zip)</a>` : inKit ? '<button class="bk-btn bk-zip" data-bk-zip>Download all (.zip)</button>' : ''}</div>
        <div class="files-grid">
          ${files.map(f => {
            const fullPath = path === '/' ? '/' + f : path + '/' + f;
            if (BRAND_KIT.files[fullPath]) {
              const dark = /white|stone/.test(f);
              return `<div class="file-item" data-file="${fullPath}">
                <div class="file-icon asset${dark ? ' on-dark' : ''}"><img src="${BRAND_KIT.dataUri(fullPath)}" alt="" draggable="false"></div>
                <div class="file-name">${f}</div>
              </div>`;
            }
            if (MEDIA_KIT.headshots[fullPath]) {
              return `<div class="file-item" data-file="${fullPath}">
                <div class="file-icon photo"><img src="${MEDIA_KIT.headshots[fullPath].base}-500.webp" alt="" loading="lazy" draggable="false"></div>
                <div class="file-name">${f}</div>
              </div>`;
            }
            if (MEDIA_KIT.docs[fullPath]) {
              return `<div class="file-item" data-file="${fullPath}">
                <div class="file-icon md"><svg viewBox="0 0 44 56" fill="none"><path d="M6 2 L30 2 L40 12 L40 54 L6 54 Z" fill="#fff" stroke="#8e8e93" stroke-width="1"/><path d="M30 2 L30 12 L40 12" fill="none" stroke="#8e8e93" stroke-width="1"/><text x="23" y="40" text-anchor="middle" fill="${{ DOCX: '#2b579a', PDF: '#e5252a', ZIP: '#8e8e93' }[MEDIA_KIT.docs[fullPath].kind]}" font-size="7.5" font-weight="700">${MEDIA_KIT.docs[fullPath].kind}</text></svg></div>
                <div class="file-name">${f}</div>
              </div>`;
            }
            if (isFile(f)) {
              return `<div class="file-item" data-file="${fullPath}">
                <div class="file-icon md"><svg viewBox="0 0 44 56" fill="none"><path d="M6 2 L30 2 L40 12 L40 54 L6 54 Z" fill="#fff" stroke="#8e8e93" stroke-width="1"/><path d="M30 2 L30 12 L40 12" fill="none" stroke="#8e8e93" stroke-width="1"/><text x="22" y="40" text-anchor="middle" fill="#0a84ff" font-size="8" font-weight="700">MD</text></svg></div>
                <div class="file-name">${f}</div>
              </div>`;
            }
            return `<div class="file-item" data-folder="${fullPath}">
              <div class="file-icon folder"><svg viewBox="0 0 44 36"><path d="M2 8 C2 5 4 3 7 3 L15 3 L18 7 L37 7 C40 7 42 9 42 12 L42 30 C42 33 40 35 37 35 L7 35 C4 35 2 33 2 30 Z"/></svg></div>
              <div class="file-name">${f}</div>
            </div>`;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}
function renderFileViewer(path) {
  const name = path.split('/').pop();
  const backTo = path.slice(0, path.lastIndexOf('/')) || '/';
  const shell = (main) => `
    <div class="files-container" data-files-root data-path="${path}">
      <div class="files-sidebar is-viewer">
        <div class="files-sidebar-item" data-back="${backTo}">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 3 L5 8 L10 13" stroke-linecap="round" stroke-linejoin="round"/></svg>
          ${backTo === '/' ? 'vpvg-context' : backTo.split('/').pop()}
        </div>
        <div class="files-sidebar-section" style="margin-top:12px">File</div>
        <div style="padding: 8px 10px; font-size: 12px; color: var(--text-secondary); word-break: break-all;">${path}</div>
      </div>
      ${main}
    </div>`;
  // Brand Kit logo / icon: large preview and downloads
  if (BRAND_KIT.files[path]) {
    const dark = /white|stone/.test(name);
    return shell(`<div class="file-viewer bk-viewer">
      <div class="bk-preview${dark ? ' on-dark' : ''}"><img src="${BRAND_KIT.dataUri(path)}" alt="${name}" draggable="false"></div>
      <div class="bk-meta">${name} · ${BRAND_KIT.files[path].note}</div>
      <div class="bk-actions">
        <button class="bk-btn" data-bk-save="${path}" data-bk-format="svg">Download SVG</button>
        ${BRAND_KIT.files[path].sizes
          ? BRAND_KIT.files[path].sizes.map(px => `<button class="bk-btn" data-bk-save="${path}" data-bk-format="png${px}">PNG ${px}</button>`).join('') +
            (BRAND_KIT.files[path].ico ? `<button class="bk-btn" data-bk-save="${path}" data-bk-format="ico">ICO 16/32/48</button>` : '')
          : `<button class="bk-btn" data-bk-save="${path}" data-bk-format="png">Download PNG</button>`}
      </div>
    </div>`);
  }
  // Media kit headshot: preview and every size / format
  const shot = MEDIA_KIT.headshots[path];
  if (shot) {
    const links = MEDIA_KIT.VARIANTS.map(([ext, px]) => `<a class="bk-btn" href="${shot.base}-${px}.${ext}" download>${ext.toUpperCase()} ${MEDIA_KIT.dims(shot.shape, px)}</a>`).join('');
    return shell(`<div class="file-viewer bk-viewer">
      <div class="bk-preview mk-photo"><img src="${shot.base}-1000.webp" alt="Vincent Phamvan, ${shot.label}" draggable="false"></div>
      <div class="bk-meta">Vincent Phamvan · ${shot.label} headshot</div>
      <div class="bk-actions mk-variants">${links}</div>
    </div>`);
  }
  // Media kit documents and zip: download (the bio's .docx and .pdf preview with the headshot they carry)
  const doc = MEDIA_KIT.docs[path];
  if (doc) {
    return shell(`<div class="file-viewer bk-viewer">
      ${doc.kind === 'ZIP' ? '' : `<div class="bk-preview mk-photo"><img src="/media-kit/headshots/vincent-phamvan-business-square-500.webp" alt="" draggable="false"></div>`}
      <div class="bk-meta">${name} · ${doc.note}</div>
      <div class="bk-actions"><a class="bk-btn" href="${doc.url}" download>Download ${doc.kind === 'ZIP' ? 'zip' : name}</a></div>
    </div>`);
  }
  const content = fileTexts[path] || `# ${name}\n\n*Private file — not available in this preview.*`;
  // Fenced code blocks are kept verbatim (the ASCII wordmark); everything else is simple markdown
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const dir = backTo;
  const ARROW = '<svg class="ext-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>';
  // Links. Another file or folder opens here in Files; a web address opens in a new tab, with the arrow.
  const inLink = (to, inner) => `<a href="#" class="md-link" ${to.folder ? 'data-folder' : 'data-file'}="${to.path}">${inner}</a>`;
  const exLink = (url, inner) => `<a class="md-ext" href="${url}" target="_blank" rel="noopener">${inner}<span class="md-ext-arrow">\u2060${ARROW}</span></a>`;
  // A name written in a doc ("logos/", "vpvg-ascii.md", "/brand-kit") as a real file or folder: looked for
  // from this file's folder upward, then from the root. Never this file itself.
  const resolve = (ref) => {
    ref = ref.replace(/\/+$/, '');
    if (!ref || /[<>&\s]/.test(ref)) return null;
    const tries = [];
    if (ref.startsWith('/')) tries.push(ref);
    else for (let d = dir; ; d = d.slice(0, d.lastIndexOf('/')) || '/') { tries.push((d === '/' ? '' : d) + '/' + ref); if (d === '/') break; }
    for (const p of tries) {
      if (p === path) continue;
      if (filesContent[p]) return { path: p, folder: true };
      if (p in fileTexts || BRAND_KIT.files[p] || MEDIA_KIT.headshots[p] || MEDIA_KIT.docs[p]) return { path: p, folder: false };
    }
    return null;
  };
  // Places named in plain words
  const PHRASES = [[/\bBrand Kit\b/, '/brand-kit'], [/\bmedia kit\b/i, '/brand-kit/media-kit'], [/\bcompany descriptions\b/i, '/brand-kit/company-descriptions']];
  const inline = (line) => {
    const toks = [];
    const tok = (h) => { toks.push(h); return `\u0000${toks.length - 1}\u0000`; };
    line = line
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, text, to) => { const r = /^https?:/.test(to) ? null : resolve(to); return /^https?:/.test(to) ? tok(exLink(to, text)) : r ? tok(inLink(r, text)) : text; })
      .replace(/https?:\/\/[^\s<]+/g, (u) => { const tail = (u.match(/[.,;:)]+$/) || [''])[0]; const url = tail ? u.slice(0, -tail.length) : u; return tok(exLink(url, url)) + tail; })
      .replace(/[\w.+-]+@[\w-]+\.[\w.-]*\w/g, (m) => tok(`<a class="md-ext" href="mailto:${m}">${m}</a>`))
      .replace(/\`(.+?)\`/g, (m, code) => { const r = resolve(code); return tok(r ? inLink(r, `<code>${code}</code>`) : `<code>${code}</code>`); })
      .replace(/\*\*(.+?)\*\*/g, (m, b) => { const r = /^[\w.-]+$/.test(b) ? resolve(b) : null; return r ? tok(inLink(r, `<strong>${b}</strong>`)) : `<strong>${b}</strong>`; });
    for (const [re, to] of PHRASES) {
      if (to === dir || to === path) continue;   // already there
      line = line.replace(re, (m) => tok(inLink({ path: to, folder: true }, m)));
    }
    return line.replace(/\u0000(\d+)\u0000/g, (m, n) => toks[+n]).replace(/\u0000(\d+)\u0000/g, (m, n) => toks[+n]);
  };
  const blocks = [];
  const withoutFences = content.replace(/```[a-z]*\n([\s\S]*?)\n```/g, (m, code) => { blocks.push(code); return `@@BLOCK${blocks.length - 1}@@`; });
  // One entry per line: [kind, html]. Sections (an h2 and what follows it) become click-to-copy blocks.
  const parts = withoutFences.split('\n').map(line => {
    const b = line.match(/^@@BLOCK(\d+)@@$/);
    if (b) return ['pre', `<pre class="bk-ascii">${esc(blocks[+b[1]])}</pre>`];
    // Plain text, not markup: a placeholder like <slug> must show as written
    line = esc(line);
    if (line.startsWith('### ')) return ['h3', `<h3>${line.slice(4)}</h3>`];
    if (line.startsWith('## ')) return ['h2', line.slice(3)];
    if (line.startsWith('# ')) return ['h1', `<h1>${line.slice(2)}</h1>`];
    if (line.startsWith('- ')) return ['li', `<li>${inline(line.slice(2))}</li>`];
    if (line.trim() === '') return null;
    return ['p', `<p>${inline(line)}</p>`];
  }).filter(Boolean);
  const lists = (h) => h.replace(/(<li>[\s\S]+?<\/li>)(?!<li>)/g, '<ul>$1</ul>');
  // What the toast calls the copied part: "Short bio", "Short description", "Small wordmark", else the heading
  const what = (label) => path.endsWith('vincent-phamvan-bio.md') && /^(Short|Medium|Full)$/.test(label) ? `${label} bio`
    : /-description\.md$/.test(path) && /^(Short|Full)$/.test(label) ? `${label} description`
    : path.endsWith('vpvg-ascii.md') ? `${label} wordmark` : label;
  const copyBlock = (label, inner) => {
    const tmp = document.createElement('span'); tmp.innerHTML = label;
    const plain = tmp.textContent;
    return `<div class="bio-copy" data-bio-copy="${what(plain).replace(/"/g, '&quot;')}" role="button" tabindex="0" aria-label="Copy ${plain.replace(/"/g, '&quot;')}"><h2>${label}<span class="bio-copy-hint"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>Click to copy</span></h2>${lists(inner)}</div>`;
  };
  let body = '', label = null, buf = '';
  const flush = () => { body += label === null ? lists(buf) : buf ? copyBlock(label, buf) : `<h2>${label}</h2>`; buf = ''; };
  for (const [kind, h] of parts) { if (kind === 'h2') { flush(); label = h; } else buf += h; }
  flush();
  // Related: the other files in this folder (or, for a folder with one file, its neighbours' files), the
  // same brand's other doc, and the brand's own site
  const isDoc = (n) => n.includes('.');
  const fileIn = (d) => (filesContent[d] || []).filter(isDoc).map(f => (d === '/' ? '' : d) + '/' + f);
  let related = fileIn(dir).filter(p => p !== path);
  const up = dir.slice(0, dir.lastIndexOf('/')) || '/';
  if (!related.length && dir !== '/') related = (filesContent[up] || []).filter(f => !isDoc(f)).flatMap(f => fileIn((up === '/' ? '' : up) + '/' + f)).filter(p => p !== path).concat(fileIn(up));
  const slug = (path.match(/\/(future-dev|meet-dream|roofcloud)\//) || [])[1];
  if (slug) {
    const twin = path.startsWith('/brands/') ? `/brand-kit/company-descriptions/${slug}/${slug}-description.md` : `/brands/${slug}/context.md`;
    if (twin !== path && twin in fileTexts && !related.includes(twin)) related.unshift(twin);
  }
  related = related.filter(p => p in fileTexts || BRAND_KIT.files[p] || MEDIA_KIT.headshots[p] || MEDIA_KIT.docs[p]).slice(0, 8);
  const SITES = { 'future-dev': ['future.dev', 'https://www.future.dev'], 'meet-dream': ['meetdream.com', 'https://meetdream.com'], roofcloud: ['roofcloud.io', 'https://roofcloud.io'], 'vpv-group': ['vpvg.com', 'https://vpvg.com'] };
  const site = SITES[(path.match(/\/(future-dev|meet-dream|roofcloud|vpv-group)\//) || [])[1]];
  const relName = (p) => { const n = p.split('/').pop(); return n === 'context.md' || n === 'README.md' ? p.split('/').slice(-2).join('/') : n; };
  const relatedHtml = related.length || site ? `<nav class="md-related" aria-label="Related"><span class="md-related-label">Related</span>${
    related.map(p => inLink({ path: p, folder: false }, relName(p))).join('')}${site ? exLink(site[1], site[0]) : ''}${
    dir !== '/' ? inLink({ path: dir, folder: true }, `All of ${dir.split('/').pop()}/`) : ''}</nav>` : '';
  const dl = path.startsWith('/brand-kit/') ? `<div class="bk-actions"><button class="bk-btn" data-bk-save="${path}" data-bk-format="md">Download ${name}</button></div>`
    : path === '/careers.md' ? '<div class="bk-actions"><a class="bk-btn" href="mailto:hi@vpvg.com?subject=Application%20to%20VPV%20Group">Email hi@vpvg.com</a></div>' : '';
  body += relatedHtml;
  return shell(`<div class="file-viewer">${body}${dl}</div>`);
}

// SHARE — every Files page has a link: vpvg.com/#/files/<path>. The share button opens the system share
// sheet on phones and tablets, and copies the link with a toast on desktop.
function filesShareUrl(path) {
  return location.origin + '/#/files' + (path === '/' ? '/' : path.split('/').map(encodeURIComponent).join('/'));
}
document.addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-files-share]');
  if (!btn) return;
  e.preventDefault(); e.stopPropagation();
  const scope = btn.closest('.window, .mobile-window') || document;
  const root = scope.querySelector('[data-files-root]');
  const path = (root && root.dataset.path) || '/';
  const url = filesShareUrl(path);
  const name = path === '/' ? 'vpvg-context' : path.split('/').pop();
  const h1 = root && root.querySelector('.file-viewer h1');
  const title = (h1 ? h1.textContent : name) + ' | VPV Group';
  const touch = matchMedia('(pointer: coarse)').matches || matchMedia('(max-width: 767px)').matches;
  if (touch && navigator.share) {
    try { await navigator.share({ title, url }); } catch (err) { /* closed the sheet */ }
    return;
  }
  if (await copyText(url)) vpvToast('Link copied to clipboard', url.replace(/^https?:\/\//, ''));
  else vpvToast("Couldn't copy the link", url);
});
// Opening a shared link: vpvg.com/#/files/brand-kit/... opens Files at that page
function openSharedFilesLink() {
  const m = location.hash.match(/^#\/files(\/.*)?$/);
  if (!m) return;
  let path = '/';
  try { path = decodeURIComponent(m[1] || '/').replace(/\/+$/, '') || '/'; } catch (e) {}
  const exists = path === '/' || filesContent[path] || path in fileTexts || BRAND_KIT.files[path] || MEDIA_KIT.headshots[path] || MEDIA_KIT.docs[path];
  try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
  // Wait for the scroll intro and the laptop to be ready
  setTimeout(() => openFilesAt(exists ? path : '/'), 900);
}
window.addEventListener('hashchange', openSharedFilesLink);
if (document.readyState === 'complete') openSharedFilesLink(); else window.addEventListener('load', openSharedFilesLink);

// TOAST — a shadcn Sonner-style toast in the bottom-right corner of the page (outside the laptop)
function vpvToast(title, desc) {
  let box = document.getElementById('vpvToaster');
  if (!box) { box = document.createElement('div'); box.id = 'vpvToaster'; box.className = 'vpv-toaster'; box.setAttribute('aria-live', 'polite'); document.body.appendChild(box); }
  box.querySelectorAll('.vpv-toast').forEach(t => close(t));   // one at a time: a new copy replaces the last
  const t = document.createElement('div');
  t.className = 'vpv-toast'; t.setAttribute('role', 'status');
  t.innerHTML = '<svg class="vpv-toast-icon" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.86-9.81a.75.75 0 0 0-1.22-.88l-3.23 4.53-1.63-1.63a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.09l3.75-5.24Z" clip-rule="evenodd"/></svg><div><div class="vpv-toast-title"></div><div class="vpv-toast-desc"></div></div>';
  t.querySelector('.vpv-toast-title').textContent = title;
  const d = t.querySelector('.vpv-toast-desc'); if (desc) d.textContent = desc; else d.remove();
  box.appendChild(t);
  requestAnimationFrame(() => t.classList.add('show'));
  function close(el) { el.classList.remove('show'); setTimeout(() => el.remove(), 250); }
  setTimeout(() => close(t), 4000);
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) {}
  try {
    const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok;
  } catch (e) { return false; }
}

// TERMINAL — Claude-CLI-style splash: VPVG wordmark + version/sub/path column
// VPVG wordmark as ASCII art, traced from the real logo SVG: every character cell is
// sampled 2x2 against the logo and mapped to the classic d8b / Y8P glyph set.
// Each block is filled with its own letter (V, P, V, G) instead of a single fill character.
// Kept as plain strings (not a template literal) because the art contains backticks.
const VPVG_ASCII = [
  "VVVVVVb   ,dVVVVVV  PPPPPPPPPPPPPPPPPP  VVVVVVb   ,dVVVVVV    ,adGGGGGGGGGGGGG",
  "VVVVVVV[ dVVVVVVVV  PPP.YPb.`YPPPPPPPP  VVVVVVV[ dVVVVVVVV   dGGGGGGGGGGGGGGGP",
  "VVVVVVV  VVVVVVVVV  PPPP.YPPb.`\"YPPPPP  VVVVVVV  VVVVVVVVV  dGGGGP\"\"\"\"\"\"\"\"YGP\"",
  "VVVVVVV ]VVVVVVVVV  PPPPb YPPPb.  \"YPP  VVVVVVV ]VVVVVVVVV  GGGGGGb.  ,aaaaaa,",
  "VVVVVVV dVVVVVVVVV  PPPPPb YPPPPb.  ]P  VVVVVVV dVVVVVVVVV  GGGGGGGGb.`YGGGGGG",
  "VVVVVV[,VVVVVVVVVP  PPPPPP. \"YPPPPbaP'  VVVVVV[,VVVVVVVVVP  GGGGGGGGGGb.`YGGGG",
  "VVVVVV[dVVVVVVVVV'  PPPPPPP.  `\"\"\"\"'    VVVVVV[dVVVVVVVVV'  YGGGGGGGGGGGb.`YGG",
  "`VVVVVbVVVVVVVVP'   PPPPPPPb            `VVVVVbVVVVVVVVP'   `YGGGGGGGGGGGGb.YG",
  " `\"YVVVVVVVVP\"'     PPPPPPPPP            `\"YVVVVVVVVP\"'       `\"YGGGGGGGGGGbdG"
].join('\n');
// Brand Kit copy of the art (fileTexts is declared before this constant exists)
// The same wordmark at other sizes, for the Brand Kit file only. Small is the smallest that still shows the
// slits in the V's and the leaf cuts in the P and G; large and extra large are traced from the logo artwork.
const VPVG_ASCII_SMALL = [
  "VVVVV. ,dVVVVV  PPPPPPPPPPPPPP  VVVVV. ,dVVVVV   ,adGGGGGGGGGG",
  "VVVVVV dVVVVVV  PPP.Yb.`YPPPPP  VVVVVV dVVVVVV  dGGGGGGGGGGGGP",
  "VVVVV[ VVVVVVV  PPPb YPb.`\"YPP  VVVVV[ VVVVVVV  GGGGP\"\"\"\"\"\"YP\"",
  "VVVVV[]VVVVVVV  PPPPb YPPb. ]P  VVVVV[]VVVVVVV  GGGGGb. ,aaaaa",
  "VVVVV[dVVVVVVP  PPPPP.`\"YPPP\"   VVVVV[dVVVVVVP  YGGGGGGb.`YGGG",
  "`VVVVbVVVVVVP'  PPPPPb          `VVVVbVVVVVVP'  `YGGGGGGGb.YGG",
  " `\"YVVVVVVP\"'   PPPPPPP          `\"YVVVVVVP\"'     `\"YGGGGGGGbdG"
].join('\n');
const VPVG_ASCII_LARGE = [
  "VVVVVVVVa    ,adVVVVVVVV  PPPPPPPPPPPPPPPPPPPPPPPP  VVVVVVVVa    ,adVVVVVVVV      aaGGGGGGGGGGGGGGGGGG",
  "VVVVVVVVVV  ,VVVVVVVVVVV  PPPPPPPPPYPPPPPPPPPPPPPP  VVVVVVVVVb  aVVVVVVVVVVV   ,dGGGGGGGGGGGGGGGGGGGGG",
  "VVVVVVVVVV  VVVVVVVVVVVV  PPPPPbYPPP.\"PPPPPPPPPPPP  VVVVVVVVVV ,VVVVVVVVVVVV  ,GGGGGGGGGGGGGGGGGGGGGGP",
  "VVVVVVVVVV ]VVVVVVVVVVVV  PPPPPP/PPPPb.'YPPPPPPPPP  VVVVVVVVVP ]VVVVVVVVVVVV  dGGGGGGGP\"\"\"\"\"YGGGGGGG\"",
  "VVVVVVVVV[ VVVVVVVVVVVVV  PPPPPPP'PPPPPb. \"PPPPPPP  VVVVVVVVV[ VVVVVVVVVVVVV  GGGGGGGGGa  ,aaaaa",
  "VVVVVVVVV[,VVVVVVVVVVVVV  PPPPPPPb'PPPPPPb. 'YPPPP  VVVVVVVVV[]VVVVVVVVVVVVV  GGGGGGGGGGGa YGGGGGGGGGG",
  "VVVVVVVVV[dVVVVVVVVVVVVV  PPPPPPPP['PPPPPPPb. ]PP`  VVVVVVVVV`dVVVVVVVVVVVVV  GGGGGGGGGGGGG.'GGGGGGGGG",
  "VVVVVVVVV VVVVVVVVVVVVVP  PPPPPPPPP.'YPPPPPPPPPP`   VVVVVVVVV,VVVVVVVVVVVVVP  GGGGGGGGGGGGGGb.YGGGGGGG",
  "VVVVVVVVV]VVVVVVVVVVVVV`  PPPPPPPPPb  '\"YPPP\"\"`     VVVVVVVVV]VVVVVVVVVVVVV`  ]GGGGGGGGGGGGGGGb/GGGGGG",
  "YVVVVVVVVdVVVVVVVVVVVV`   PPPPPPPPPPb               YVVVVVVVVVVVVVVVVVVVVV`    YGGGGGGGGGGGGGGGGbYGGGG",
  " YVVVVVVVVVVVVVVVVVV\"     PPPPPPPPPPP.               YVVVVVVVVVVVVVVVVVV\"       'YGGGGGGGGGGGGGGGGGGGG",
  "   \"YVVVVVVVVVVV\"\"`       PPPPPPPPPPP[                '\"YVVVVVVVVVVV\"\"`            \"\"GGGGGGGGGGGGGGGGG"
].join('\n');
const VPVG_ASCII_XL = [
  "VVVVVVVVVVVba        ,adVVVVVVVVVVVV   PPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPP   VVVVVVVVVVVba        ,adVVVVVVVVVVVV          aadGGGGGGGGGGGGGGGGGGGGGGGGGG",
  "VVVVVVVVVVVVVV.    ,VVVVVVVVVVVVVVVV   PPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPP   VVVVVVVVVVVVVV.    ,VVVVVVVVVVVVVVVV       adGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
  "VVVVVVVVVVVVVVV   ,VVVVVVVVVVVVVVVVV   PPPPPPPPPPPPb/YPPPPPPPPPPPPPPPPPPPPP   VVVVVVVVVVVVVVV   dVVVVVVVVVVVVVVVVV     aGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
  "VVVVVVVVVVVVVVV   VVVVVVVVVVVVVVVVVV   PPPPPPPP/PPPPPb.\"PPPPPPPPPPPPPPPPPPP   VVVVVVVVVVVVVVV  ,VVVVVVVVVVVVVVVVVV    dGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGP",
  "VVVVVVVVVVVVVVV  ]VVVVVVVVVVVVVVVVVV   PPPPPPPPP'PPPPPPb.'YPPPPPPPPPPPPPPPP   VVVVVVVVVVVVVVV  ]VVVVVVVVVVVVVVVVVV   ]GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGP`",
  "VVVVVVVVVVVVVVP  VVVVVVVVVVVVVVVVVVV   PPPPPPPPPb'PPPPPPPb. \"PPPPPPPPPPPPPP   VVVVVVVVVVVVVV[  VVVVVVVVVVVVVVVVVVV   GGGGGGGGGGGGa  \"\"\"\"\"\"\"\"YGGGGGGGGP\"",
  "VVVVVVVVVVVVVV[ ,VVVVVVVVVVVVVVVVVVV   PPPPPPPPPP.'PPPPPPPPb. 'YPPPPPPPPPPP   VVVVVVVVVVVVVV[ ]VVVVVVVVVVVVVVVVVVV   GGGGGGGGGGGGGb.    aa.",
  "VVVVVVVVVVVVVV[ dVVVVVVVVVVVVVVVVVVV   PPPPPPPPPPP.'PPPPPPPPPb.  \"PPPPPPPPP   VVVVVVVVVVVVVV[ dVVVVVVVVVVVVVVVVVVV   GGGGGGGGGGGGGGGb. 'GGGGGGGGGGaaaaaaa",
  "VVVVVVVVVVVVVV` VVVVVVVVVVVVVVVVVVVV   PPPPPPPPPPPb YPPPPPPPPPPb.  'YPPPPP[   VVVVVVVVVVVVVV ,VVVVVVVVVVVVVVVVVVVV   GGGGGGGGGGGGGGGGGb  YGGGGGGGGGGGGGGG",
  "VVVVVVVVVVVVVV ]VVVVVVVVVVVVVVVVVVVV   PPPPPPPPPPPP[ YPPPPPPPPPPPb.  'PPPP`   VVVVVVVVVVVVVV ]VVVVVVVVVVVVVVVVVVVV   GGGGGGGGGGGGGGGGGGGa 'GGGGGGGGGGGGGG",
  "VVVVVVVVVVVVVV VVVVVVVVVVVVVVVVVVVVV   PPPPPPPPPPPPP. YPPPPPPPPPPPPbadPPP`    VVVVVVVVVVVVVP VVVVVVVVVVVVVVVVVVVVP   GGGGGGGGGGGGGGGGGGGGGa YGGGGGGGGGGGG",
  "VVVVVVVVVVVVV[,VVVVVVVVVVVVVVVVVVVV[   PPPPPPPPPPPPPP  'PPPPPPPPPPPPPPPP`     VVVVVVVVVVVVV[]VVVVVVVVVVVVVVVVVVVV[   GGGGGGGGGGGGGGGGGGGGGGb.'GGGGGGGGGGG",
  "VVVVVVVVVVVVV[dVVVVVVVVVVVVVVVVVVVV    PPPPPPPPPPPPPPb   \"\"PPPPPPPPPP\"        VVVVVVVVVVVVV[dVVVVVVVVVVVVVVVVVVVP    ]GGGGGGGGGGGGGGGGGGGGGGGb.YGGGGGGGGG",
  "YVVVVVVVVVVVV[VVVVVVVVVVVVVVVVVVVV`    PPPPPPPPPPPPPPP[      '\"\"\"`            VVVVVVVVVVVVV`VVVVVVVVVVVVVVVVVVVV`     YGGGGGGGGGGGGGGGGGGGGGGGGb'GGGGGGGG",
  "'VVVVVVVVVVVV]VVVVVVVVVVVVVVVVVVP`     PPPPPPPPPPPPPPPP.                      ]VVVVVVVVVVVV]VVVVVVVVVVVVVVVVVVP        YGGGGGGGGGGGGGGGGGGGGGGGGGa\"GGGGGG",
  " 'VVVVVVVVVVVVVVVVVVVVVVVVVVVVP\"       PPPPPPPPPPPPPPPPb                       \"VVVVVVVVVVVVVVVVVVVVVVVVVVVVP`          'GGGGGGGGGGGGGGGGGGGGGGGGGGdGGGGG",
  "  'YVVVVVVVVVVVVVVVVVVVVVVVV\"`         PPPPPPPPPPPPPPPPP[                       'YVVVVVVVVVVVVVVVVVVVVVVVV\"`              'YGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
  "     \"\"YVVVVVVVVVVVVVVV\"\"\"             PPPPPPPPPPPPPPPPP`                          \"\"YVVVVVVVVVVVVVVV\"\"\"                     '\"\"YGGGGGGGGGGGGGGGGGGGGGGGG"
].join('\n');
fileTexts['/brand-kit/vpvg-ascii.md'] = '# VPVG ASCII wordmark\n\nThe VPVG wordmark in ASCII art, in four sizes. Set it in a monospace font, and pick the largest size that fits the line width you have. Don\'t go smaller than Small: below that, the slits in the V\'s and the leaf cuts in the P and G disappear and it stops looking like the logo.\n\n' +
  [['Small', '63 columns by 7 rows. The smallest size, for narrow terminals, email signatures and code comments.', VPVG_ASCII_SMALL],
   ['Medium', '78 columns by 9 rows. Fits a standard 80-column terminal; this is the one the VPV OS terminal shows.', VPVG_ASCII],
   ['Large', '102 columns by 12 rows. For READMEs and wide terminals.', VPVG_ASCII_LARGE],
   ['Extra large', '153 columns by 18 rows. For banners and splash screens.', VPVG_ASCII_XL]]
    .map(([name, note, art]) => '## ' + name + '\n\n' + note + '\n\n```text\n' + art + '\n```').join('\n\n');
const VPVG_SPLASH_HTML =
  '<div class="terminal-splash terminal-splash-ascii">' +
    '<pre class="terminal-ascii-wordmark" aria-label="VPVG">' + VPVG_ASCII + '</pre>' +
    '<div class="terminal-splash-info">' +
      '<div class="terminal-splash-title">VPV Group <span class="version">v1.0</span></div>' +
      '<div class="terminal-splash-sub">Software built to last</div>' +
      '<div class="terminal-splash-path">/Users/vincent/vpvg</div>' +
    '</div>' +
  '</div>';

function renderTerminal() {
  return `
    <div class="terminal-body" data-term>
      ${VPVG_SPLASH_HTML}
      <div class="terminal-line terminal-dim">Type <span class="terminal-accent">vpvg</span> for the home screen or <span class="terminal-accent">help</span> for the full command menu.</div>
      <div class="terminal-line"> </div>
      <div class="terminal-input-line">
        <span class="terminal-prompt">vincent@vpv ~ $</span>
        <input class="terminal-input" data-term-input autofocus>
      </div>
    </div>
  `;
}
const terminalCommands = {
  vpvg: () => [
    VPVG_SPLASH_HTML,
    '<span class="terminal-dim">Type <span class="terminal-accent">help</span> for the full command menu.</span>'
  ],
  help: () => [
    '<span class="terminal-info">COMPANY</span>',
    '  <span class="terminal-accent">status</span>                Live system status from status.vpvg.com',
    '  <span class="terminal-accent">portfolio</span>             Brands by stage (live, beta, stealth)',
    '  <span class="terminal-accent">brands</span>                Every brand with its link',
    '  <span class="terminal-accent">team</span>                  Leadership',
    '  <span class="terminal-accent">why</span>                   Why work with VPV Group',
    '  <span class="terminal-accent">about</span>                 Open About VPV Group',
    '',
    '<span class="terminal-info">APPS</span>',
    '  <span class="terminal-accent">open &lt;app&gt;</span>            Open an app: future, dream, roofcloud, hire, files, messages, about…',
    '  <span class="terminal-accent">hire</span>                  Hire the team (opens the inquiry form)',
    '  <span class="terminal-accent">messages</span>              Open Messages',
    '',
    '<span class="terminal-info">FILES</span>',
    '  <span class="terminal-accent">ls [folder]</span>           List a folder',
    '  <span class="terminal-accent">cd &lt;folder&gt;</span>           Change folder',
    '  <span class="terminal-accent">pwd</span>                   Show the current folder',
    '  <span class="terminal-accent">cat &lt;file&gt;</span>            Print a file (e.g. cat careers.md)',
    '  <span class="terminal-accent">files [path]</span>          Open the Files app at a folder or file',
    '  <span class="terminal-accent">brandkit</span>              Logos and icons',
    '  <span class="terminal-accent">mediakit</span>              Press kit and Vincent’s bio',
    '',
    '<span class="terminal-info">LINKS</span>',
    '  <span class="terminal-accent">newsletter</span>            Vincent’s Substack',
    '  <span class="terminal-accent">github</span>                Dream Starter Kit on GitHub',
    '  <span class="terminal-accent">linkedin</span>              VPV Group on LinkedIn',
    '  <span class="terminal-accent">media</span>                 Press and Forbes profile',
    '  <span class="terminal-accent">careers</span>               How to apply',
    '  <span class="terminal-accent">email</span>                 Email hi@vpvg.com',
    '  <span class="terminal-accent">privacy | terms</span>       Legal',
    '  <span class="terminal-accent">agent</span>                 Plain-text summary of the site',
    '',
    '<span class="terminal-info">SYSTEM</span>',
    '  <span class="terminal-accent">theme [system|light|dark]</span> Show or change the theme',
    '  <span class="terminal-accent">wallpaper [name]</span>      Show or change the wallpaper',
    '  <span class="terminal-accent">tour</span>                  Take the guided tour',
    '  <span class="terminal-accent">vpvg</span>                  Home screen',
    '  <span class="terminal-accent">history</span>               Commands you ran',
    '  <span class="terminal-accent">clear</span>                 Clear the screen',
    '  <span class="terminal-accent">exit</span>                  Close Terminal',
    '',
    '<span class="terminal-dim">Tab completes commands. ↑ and ↓ step through history.</span>'
  ],
  portfolio: () => [
    '<span class="terminal-info">VPV Group — focused software brands, built to last</span>',
    '',
    '<span class="terminal-accent">Live:</span> Future.dev, Meet Dream',
    '<span class="terminal-accent">Beta:</span> RoofCloud',
    '<span class="terminal-accent">Stealth:</span> Gut Check, Trip Bingo, Headache Day'
  ],
  brands: () => [
    '<span class="terminal-info">BRAND         STATUS      LINK</span>',
    '<span class="terminal-dim">------------  ----------  -------------------</span>',
    'future.dev    live        future.dev',
    'meet-dream    live        meetdream.com',
    'roofcloud     beta        roofcloud.io',
    'gut-check     stealth     —',
    'trip-bingo    stealth     —',
    'headache-day  stealth     —'
  ],
  team: () => [
    '<span class="terminal-info">LEADERSHIP</span>',
    '<span class="terminal-info">NAME             HANDLE        LOCATION</span>',
    '<span class="terminal-dim">---------------  ------------  -----------------------</span>',
    'Vincent Phamvan  @vincentpv2   Nashville, TN  (CT)',
    'Abby Landes      @abbyvpv      Denver, CO     (MT)',
    'Franco Galan     @f-galan      Buenos Aires   (ART)'
  ],
  why: () => [
    '<span class="terminal-info">You shouldn\'t have to work around your software.</span>',
    'We\'ve built, scaled, and sold software companies ourselves, so we build what we\'d want to rely on.',
    '',
    '<span class="terminal-accent">Track record</span>  Built and sold Vyten, acquired by Shoutem',
    '<span class="terminal-accent">Press</span>         Inc., Forbes, Fast Company, Entrepreneur',
    '',
    '<span class="terminal-info">How it works</span>',
    '  1  Tell us what you need',
    '  2  Scope the first sprint on a 30-minute call',
    '  3  See a working demo in your brand',
    '',
    '<span class="terminal-dim">Stop paying for software nobody uses. Open Hire the team in the dock to start.</span>'
  ],
  whoami: () => ['guest — welcome to VPV Group'],
  '': () => []
};

// MESSAGES
function renderMessages() {
  return `
    <div class="messages-container">
      <div class="messages-sidebar">
        <div class="messages-chat-item">
          <div class="messages-chat-avatar">VPV</div>
          <div><div class="messages-chat-name">VPV Group</div><div class="messages-chat-last">Franco: Meet Dream update shipped</div></div>
        </div>
      </div>
      <div class="messages-thread" data-messages-thread>
        <div class="messages-day">Tuesday · 9:48 AM</div>
        <div class="message"><div class="msg-avatar abby">A</div><div><div class="msg-bubble">Future.dev website is looking great. Ready for the next review when you are.</div></div></div>
        <div class="message"><div class="msg-avatar franco">F</div><div><div class="msg-bubble">Meet Dream update shipped. Feedback already rolling in 🎉</div></div></div>
        <div class="message"><div class="msg-avatar n">N</div><div><div class="msg-bubble">Support queue is clear. Answered the new client questions this morning.</div></div></div>
        <div class="message"><div class="msg-avatar c">C</div><div><div class="msg-bubble">Design files for the next release are in the shared folder.</div></div></div>
        <div class="message"><div class="msg-avatar i">I</div><div><div class="msg-bubble">QA pass done on the latest build. Logged a few small fixes.</div></div></div>
        <div class="message right"><div><div class="msg-bubble">Nice. Thanks team.</div></div></div>
        <div class="messages-day">Wednesday · 2:14 PM</div>
        <div class="message"><div class="msg-avatar vincent">V</div><div><div class="msg-bubble">Planning the next round of RoofCloud beta customers.</div></div></div>
        <div class="message"><div class="msg-avatar abby">A</div><div><div class="msg-bubble">Happy to sit in. Mornings work best for me this week.</div></div></div>
        <div class="message"><div class="msg-avatar franco">F</div><div><div class="msg-bubble">Same — I'll send a few times over.</div></div></div>
        <div class="message"><div class="msg-avatar c">C</div><div><div class="msg-bubble">Count me in for the design side.</div></div></div>
        <div class="message right"><div><div class="msg-bubble">Perfect. Let's pick one tomorrow.</div></div></div>
        <div class="message"><div class="msg-avatar abby">A</div><div><div class="msg-bubble">Future.dev inbox is quiet today. Catching up on docs.</div></div></div>
        <div class="message"><div class="msg-avatar i">I</div><div><div class="msg-bubble">Fixes from yesterday are verified. Release notes are drafted for review.</div></div></div>
        <div class="message"><div class="msg-avatar n">N</div><div><div class="msg-bubble">Weekly client check-ins are sent. Two follow-ups scheduled.</div></div></div>
        <div class="messages-day">Today</div>
        <div class="typing-indicator" data-typing><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>
      </div>
    </div>
  `;
}

const utilityRenderers = {
  about: () => renderAbout(),
  hire: () => renderHire(),
  files: () => { const p = window.__filesStartPath || '/'; window.__filesStartPath = null; return filesView(p); },
  terminal: () => renderTerminal(),
  messages: () => renderMessages()
};


// ============================================================
// INITIALIZERS (post-render hooks)
// ============================================================
const initializers = {
  future: (root) => {
    requestAnimationFrame(() => {
      root.querySelectorAll('.progress-fill').forEach(bar => {
        const pct = bar.dataset.pct;
        setTimeout(() => { bar.style.width = pct + '%'; }, 350);
      });
    });
  },
  gutcheck: (root) => {
    requestAnimationFrame(() => {
      const circle = root.querySelector('.gauge-fill');
      const counter = root.querySelector('[data-counter]');
      if (!circle) return;
      const target = parseInt(circle.dataset.pct);
      const CIRC = 263.9;
      setTimeout(() => { circle.style.strokeDashoffset = CIRC - (CIRC * target / 100); }, 300);
      let cur = 0;
      const step = () => {
        cur += 2;
        if (cur >= target) { counter.textContent = target; return; }
        counter.textContent = cur;
        requestAnimationFrame(step);
      };
      setTimeout(() => requestAnimationFrame(step), 400);
    });
  },
  dream: (root) => {
    root.querySelectorAll('.journey-item').forEach(item => {
      item.addEventListener('click', () => item.classList.toggle('done'));
    });
  },
  tripbingo: (root) => initBingo(root),
  roofcloud: () => {},
  headache: () => {},
  // Utility apps
  hire: (root) => {
    initHire(root);
    // On a smaller laptop screen the window is shorter: drop the intro line and tighten the
    // project box so the Send button still shows without scrolling
    const box = root.closest('.window-content');
    if (!box || typeof ResizeObserver !== 'function') return;
    const fit = () => {
      const c = box.querySelector('.hire-container');
      if (!c) return;
      c.classList.remove('hire-compact');
      if (box.scrollHeight > box.clientHeight + 1) c.classList.add('hire-compact');
    };
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    // The captcha arrives a moment later and grows the form, so refit when the form changes size too
    const formEl = box.querySelector('[data-hire-form]');
    if (formEl) ro.observe(formEl);
    fit();
  },
  files: (root) => initFiles(root),
  terminal: (root) => initTerminal(root),
  messages: (root) => initMessages(root),
  about: () => {}
};

// Bingo
const cities = ['Nashville', 'Oaxaca', 'Lisbon', 'Kyoto', 'Mexico City', 'Edinburgh', 'Marrakesh', 'Seoul', 'Buenos Aires', 'Chiang Mai'];
function initBingo(root) {
  const grid = root.querySelector('[data-bingo-grid]');
  const banner = root.querySelector('[data-win-banner]');
  const shuffle = root.querySelector('[data-shuffle]');
  const cityEl = root.querySelector('[data-city]');
  if (!grid) return;
  const checkBingo = () => {
    const marked = Array.from(grid.children).map(sq => sq.classList.contains('marked'));
    const lines = [
      [0,1,2,3,4],[5,6,7,8,9],[10,11,12,13,14],[15,16,17,18,19],[20,21,22,23,24],
      [0,5,10,15,20],[1,6,11,16,21],[2,7,12,17,22],[3,8,13,18,23],[4,9,14,19,24],
      [0,6,12,18,24],[4,8,12,16,20]
    ];
    const winLine = lines.find(line => line.every(i => marked[i]));
    if (winLine) { winLine.forEach(i => grid.children[i].classList.add('winning')); banner.classList.add('show'); celebrate(grid); }
  };
  grid.querySelectorAll('.bingo-square').forEach(sq => {
    sq.addEventListener('click', () => {
      if (sq.classList.contains('free')) return;
      sq.classList.toggle('marked');
      checkBingo();
    });
  });
  shuffle.addEventListener('click', () => {
    grid.querySelectorAll('.bingo-square').forEach((sq, i) => { sq.classList.remove('winning'); if (i !== 12) sq.classList.remove('marked'); });
    banner.classList.remove('show');
    cityEl.textContent = cities[Math.floor(Math.random() * cities.length)];
  });
}
function celebrate(container) {
  const colors = ['#f97316', '#ec4899', '#fcd34d', '#a78bfa', '#60a5fa'];
  const rect = container.getBoundingClientRect();
  for (let i = 0; i < 40; i++) {
    const c = document.createElement('div');
    c.className = 'confetti';
    c.style.background = colors[i % colors.length];
    c.style.left = (rect.left + rect.width / 2) + 'px';
    c.style.top = (rect.top + rect.height / 2) + 'px';
    c.style.position = 'fixed';
    c.style.borderRadius = '2px';
    c.style.zIndex = '400';
    document.body.appendChild(c);
    const angle = Math.random() * Math.PI * 2;
    const velocity = 200 + Math.random() * 300;
    const dx = Math.cos(angle) * velocity;
    const dy = Math.sin(angle) * velocity - 100;
    c.animate([
      { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
      { transform: `translate(${dx}px, ${dy + 400}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
    ], { duration: 1500 + Math.random() * 500, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }).onfinish = () => c.remove();
  }
}

// Hire the team form
// reCAPTCHA v2 (Slack CRM / Salesforce Web-to-Lead). Loaded only when the form is first shown, and
// rendered explicitly because the form is built after page load.
const RECAPTCHA_SITEKEY = '6Lc_kkAuAAAAANg4ZKutM9lgZAgTsDUIeQFLhLdL';
let recaptchaReady = null;
function loadRecaptcha() {
  if (recaptchaReady) return recaptchaReady;
  recaptchaReady = new Promise((resolve, reject) => {
    if (window.grecaptcha && window.grecaptcha.render) return resolve(window.grecaptcha);
    window.__vpvRecaptchaOnload = () => resolve(window.grecaptcha);
    const s = document.createElement('script');
    s.src = 'https://www.google.com/recaptcha/api.js?onload=__vpvRecaptchaOnload&render=explicit';
    s.async = true; s.defer = true;
    s.onerror = () => reject(new Error('recaptcha'));
    document.head.appendChild(s);
    setTimeout(() => reject(new Error('timeout')), 10000);
  });
  recaptchaReady.catch(() => { recaptchaReady = null; });
  return recaptchaReady;
}
// Salesforce's captcha timestamp: refreshed until the visitor solves the captcha (from the Slack CRM form code)
setInterval(() => {
  document.querySelectorAll('[data-hire-form]').forEach(form => {
    const resp = form.querySelector('[name="g-recaptcha-response"]');
    const cs = form.querySelector('[name="captcha_settings"]');
    if (!cs || (resp && resp.value.trim())) return;
    try { const v = JSON.parse(cs.value); v.ts = JSON.stringify(new Date().getTime()); cs.value = JSON.stringify(v); } catch (e) {}
  });
}, 500);
// Salesforce sends the visitor back to vpvg.com/#form-success after a submission
if (location.hash === '#form-success') {
  window.__hireSuccess = true;
  try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
  // Open the confirmation as soon as this script has finished wiring up the app buttons
  setTimeout(() => {
    const t = document.querySelector('.site-hero [data-nav-app="hire"]') || document.querySelector('[data-nav-app="hire"]'); if (t) t.click();
  }, 0);
}

const HIRE_SUCCESS = `
  <div class="hire-success" style="grid-column: 1 / -1">
    <div class="hire-success-icon"><svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="3"><path d="M6 13 L11 18 L20 8" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
    <h2 style="font-size:24px; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 8px;">Inquiry received.</h2>
    <p style="color: var(--text-secondary); font-size: 14px; line-height: 1.5; max-width: 360px; margin: 0 auto;">Thanks for reaching out. Your details are with our team.</p>
  </div>`;

function initHire(root) {
  const container = root.querySelector('[data-hire-root]');
  if (!container) return;
  if (window.__hireSuccess) { window.__hireSuccess = false; container.innerHTML = HIRE_SUCCESS; return; }
  const form = container.querySelector('[data-hire-form]');
  const submit = form.querySelector('[data-hire-submit]');
  const err = form.querySelector('[data-hire-error]');
  const box = form.querySelector('[data-hire-captcha]');
  const details = form.querySelector('[data-hire="details"]');
  const count = form.querySelector('[data-hire-count]');
  const showErr = (msg) => { err.innerHTML = msg; err.hidden = !msg; };
  details.addEventListener('input', () => { count.textContent = details.value.length > 120 ? `${details.value.length}/180` : ''; });

  // The captcha follows the site theme. Google can't change a drawn widget's theme, so it is redrawn
  // in a fresh slot when the theme changes, but only while unsolved so a finished check isn't lost.
  const siteTheme = () => document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  const solved = () => { const r = form.querySelector('[name="g-recaptcha-response"]'); return !!(r && r.value.trim()); };
  let drawnTheme = null;
  const drawCaptcha = (g) => {
    if (!box.isConnected) return;
    drawnTheme = siteTheme();
    const slot = document.createElement('div');
    box.replaceChildren(slot);
    submit.disabled = true;
    g.render(slot, {
      sitekey: RECAPTCHA_SITEKEY,
      theme: drawnTheme,
      callback: () => { submit.disabled = false; showErr(''); },
      'expired-callback': () => { submit.disabled = true; if (siteTheme() !== drawnTheme) drawCaptcha(g); }
    });
  };
  loadRecaptcha().then(g => {
    drawCaptcha(g);
    const watch = new MutationObserver(() => {
      if (!box.isConnected) return watch.disconnect();
      if (siteTheme() !== drawnTheme && !solved()) drawCaptcha(g);
    });
    watch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }).catch(() => {
    box.classList.add('is-failed');
    showErr('The spam check couldn&rsquo;t load here, so the form can&rsquo;t send. Email <a href="mailto:hi@vpvg.com">hi@vpvg.com</a> instead.');
  });

  form.addEventListener('submit', (e) => {
    if (!form.checkValidity()) { e.preventDefault(); form.reportValidity(); return; }
    const resp = form.querySelector('[name="g-recaptcha-response"]');
    if (!resp || !resp.value.trim()) { e.preventDefault(); showErr('Please complete the &ldquo;I&rsquo;m not a robot&rdquo; check.'); return; }
    const v = k => form.querySelector(`[data-hire="${k}"]`).value.trim();
    // Salesforce wants first and last name: last word is the last name, the rest is the first.
    // A single word is the last name alone (Salesforce requires one) with no first name.
    const parts = v('name').split(/\s+/);
    const last = parts.pop();
    form.querySelector('[data-hire-first]').value = parts.join(' ').slice(0, 40);
    form.querySelector('[data-hire-last]').value = last.slice(0, 80);
    // Timeline has no Salesforce field, so it leads the Description, followed by the project
    form.querySelector('[data-hire-description]').value = `Timeline: ${v('timeline')}\nProject: ${v('details')}`;
    submit.disabled = true; submit.textContent = 'Sending…';
  });
}

// Files app navigation
function initFiles(root) {
  const main = root.closest('.window-content, .mobile-window-body') || root.parentElement;
  const rebind = () => {
    const container = main.querySelector('[data-files-root]');
    if (!container) return;
    container.querySelectorAll('a.md-link').forEach(a => a.addEventListener('click', e => e.preventDefault()));
    container.querySelectorAll('[data-folder]').forEach(el => {
      el.addEventListener('click', () => { main.innerHTML = renderFiles(el.dataset.folder); initFiles(main); });
    });
    container.querySelectorAll('[data-file]').forEach(el => {
      el.addEventListener('click', () => { main.innerHTML = renderFileViewer(el.dataset.file); initFiles(main); });
    });
    container.querySelectorAll('.crumb').forEach(el => {
      el.addEventListener('click', () => { main.innerHTML = renderFiles(el.dataset.path); initFiles(main); });
    });
    container.querySelectorAll('.files-sidebar-item[data-path]').forEach(el => {
      el.addEventListener('click', () => { window.__filesNavOpen = false; main.innerHTML = renderFiles(el.dataset.path); initFiles(main); });
    });
    const tog = container.querySelector('[data-files-toggle]');
    if (tog) tog.addEventListener('click', () => {
      const sb = tog.closest('.files-sidebar');
      window.__filesNavOpen = !sb.classList.contains('expanded');
      sb.classList.toggle('expanded', window.__filesNavOpen);
      tog.setAttribute('aria-expanded', String(window.__filesNavOpen));
    });
    const backBtn = container.querySelector('[data-back]');
    if (backBtn) backBtn.addEventListener('click', () => { main.innerHTML = renderFiles(backBtn.dataset.back || '/'); initFiles(main); });
    container.querySelectorAll('[data-bio-copy]').forEach(el => {
      const copy = async (e) => {
        if (e && e.target.closest && e.target.closest('a')) return;   // a link inside the block is a link, not a copy
        if (String(window.getSelection()) !== '') return;   // selecting part of the text is not a click
        // Paragraphs and sub-headings as lines, list items as "- " bullets
        // The ASCII wordmark copies as the art alone.
        const pres = [...el.querySelectorAll('pre')];
        const text = pres.length ? pres.map(n => n.textContent).join('\n\n')
          : [...el.querySelectorAll('h3, p, ul')].map(n => n.tagName === 'UL' ? [...n.children].map(li => '- ' + li.textContent).join('\n') : n.textContent).join('\n\n');
        // The toast previews the text; for the ASCII art it shows that size's note instead
        const preview = pres.length ? ((el.querySelector('p') || {}).textContent || '') : text;
        if (await copyText(text.replace(/\u2060/g, ''))) vpvToast(`${el.dataset.bioCopy} copied to clipboard`, preview.length > 90 ? preview.slice(0, 88).trimEnd() + '…' : preview);
        else vpvToast("Couldn't copy that", 'Select the text and copy it instead.');
      };
      el.addEventListener('click', copy);
      el.addEventListener('keydown', e => { if (e.target === el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); copy(); } });
    });
    container.querySelectorAll('[data-bk-save]').forEach(el => el.addEventListener('click', () => BRAND_KIT.save(el.dataset.bkSave, el.dataset.bkFormat, el)));
    const zip = container.querySelector('[data-bk-zip]');
    if (zip) zip.addEventListener('click', () => BRAND_KIT.saveZip(zip));
  };
  rebind();
}

// Terminal
function initTerminal(root) {
  const term = root.querySelector('[data-term]') || root;
  const input = term.querySelector('[data-term-input]');
  if (!input) return;
  const history = [];
  let histIdx = -1;
  
  // "Fresh screen" support. `vpvg` pins its banner to the top of the window the way a real
  // terminal's clear does: older output is pushed up into the scrollback, and the empty
  // space a real terminal leaves under the prompt is a spacer after the input line.
  let screenTop = null;            // the output line currently pinned as the top of the screen
  const spacer = document.createElement('div');
  spacer.className = 'terminal-screen-spacer';
  spacer.setAttribute('aria-hidden', 'true');
  term.appendChild(spacer);
  const layoutScreen = (stickToBottom = true) => {
    spacer.style.height = '0px';
    if (screenTop && !screenTop.isConnected) screenTop = null;
    if (screenTop) {
      // Space needed so the view can scroll far enough to put the pinned line at the very top
      const need = screenTop.offsetTop + term.clientHeight - term.scrollHeight;
      if (need > 0) spacer.style.height = need + 'px';
    }
    if (stickToBottom) term.scrollTop = term.scrollHeight;
  };
  // Keep the pinned screen correct when the window is resized
  if (typeof ResizeObserver !== 'undefined') {
    let lastH = term.clientHeight;
    new ResizeObserver(() => {
      if (term.clientHeight === lastH) return;
      const atBottom = term.scrollHeight - term.scrollTop - lastH < 4;
      lastH = term.clientHeight;
      layoutScreen(atBottom);
    }).observe(term);
  }

  const addLines = (lines) => {
    const inputLine = term.querySelector('.terminal-input-line');
    const made = lines.map(l => {
      const div = document.createElement('div');
      div.className = 'terminal-line';
      div.innerHTML = l;
      term.insertBefore(div, inputLine);
      return div;
    });
    layoutScreen();
    return made;
  };
  const addInputEcho = (cmd) => {
    const inputLine = term.querySelector('.terminal-input-line');
    const div = document.createElement('div');
    div.className = 'terminal-line';
    div.innerHTML = `<span class="terminal-prompt">vincent@vpv ~ $</span> ${cmd}`;
    term.insertBefore(div, inputLine);
  };
  const esc = (t) => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const phone = () => window.matchMedia('(max-width: 767px)').matches;
  let cwd = '/';
  const APP_ALIASES = { future: 'future', 'future.dev': 'future', dream: 'dream', 'meet-dream': 'dream', meetdream: 'dream', 'meetdream.com': 'dream',
    gutcheck: 'gutcheck', 'gut-check': 'gutcheck', trip: 'tripbingo', 'trip-bingo': 'tripbingo', tripbingo: 'tripbingo', roof: 'roofcloud', roofcloud: 'roofcloud',
    headache: 'headache', 'headache-day': 'headache', hire: 'hire', 'hire-the-team': 'hire', files: 'files', finder: 'files', messages: 'messages', chat: 'messages',
    about: 'about', terminal: 'terminal', mission: 'mission', 'mission-control': 'mission', launchpad: 'launchpad' };
  const openApp = (key) => {
    if (phone()) {
      const tile = document.querySelector(`.mobile-app[data-app="${key}"]`);
      if (tile) { const close = document.querySelector('.mobile-window.open .mobile-window-close'); if (close) close.click(); setTimeout(() => tile.click(), 450); }
      return;
    }
    const icon = document.querySelector(`.dock-icon[data-app="${key}"]`);
    if (icon) openDesktopApp(key, icon);
  };
  const openLink = (url, label) => {
    if (!phone() && typeof window.vpvOpenInBrowser === 'function' && !/github\.com|linkedin\.com/.test(url)) window.vpvOpenInBrowser(url, label);
    else window.open(url, '_blank', 'noopener');
  };
  const resolve = (arg) => {
    if (!arg || arg === '~') return '/';
    let parts = (arg.startsWith('/') ? [] : cwd.split('/').filter(Boolean));
    arg.split('/').filter(Boolean).forEach(seg => { if (seg === '..') parts.pop(); else if (seg !== '.') parts.push(seg); });
    return '/' + parts.join('/');
  };
  const isDir = (p) => Array.isArray(filesContent[p]);
  const exists = (p) => isDir(p) || p in fileTexts || (typeof BRAND_KIT !== 'undefined' && BRAND_KIT.files[p]) ||
    (() => { const dir = p.slice(0, p.lastIndexOf('/')) || '/'; return (filesContent[dir] || []).includes(p.split('/').pop()); })();
  const link = (label, cmd) => `<span class="terminal-accent">${label}</span>` + (cmd ? ` <span class="terminal-dim">(${cmd})</span>` : '');
  const notFound = (what) => addLines([`<span class="terminal-accent">${esc(what)}: No such file or directory</span>`]);

  // Live status from the same incident.io API the footer uses
  const runStatus = async () => {
    const [line] = addLines(['<span class="terminal-dim">Checking status.vpvg.com…</span>']);
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 8000);
    try {
      const r = await fetch('https://status.vpvg.com/api/v1/summary', { signal: ctl.signal, cache: 'no-store' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const s = await r.json();
      const IMPACT = { full_outage: ['Major outage', '#ff6166'], partial_outage: ['Partial outage', '#ff8b3e'], degraded_performance: ['Degraded performance', '#ffb224'] };
      const inc = Array.isArray(s.ongoing_incidents) ? s.ongoing_incidents : [];
      const maint = Array.isArray(s.in_progress_maintenances) ? s.in_progress_maintenances : [];
      const sched = Array.isArray(s.scheduled_maintenances) ? s.scheduled_maintenances : [];
      line.remove();
      const out = [];
      if (!inc.length && !maint.length) out.push('<span style="color:#45a557">●</span> All systems normal.');
      inc.forEach(i => { const [lab, col] = IMPACT[i.current_worst_impact] || ['Incident', '#ffb224'];
        out.push(`<span style="color:${col}">●</span> ${lab}: ${esc(i.name || 'Ongoing incident')}` + (i.status ? ` <span class="terminal-dim">(${esc(String(i.status).replace(/_/g, ' '))})</span>` : '')); });
      maint.forEach(m => out.push(`<span style="color:#52a8ff">●</span> Maintenance in progress: ${esc(m.name || 'Maintenance')}`));
      sched.slice(0, 3).forEach(m => out.push(`<span class="terminal-dim">○ Scheduled: ${esc(m.name || 'Maintenance')}${m.starts_at ? ' · ' + esc(new Date(m.starts_at).toLocaleString()) : ''}</span>`));
      out.push(`<span class="terminal-dim">Details: status.vpvg.com · checked ${new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</span>`);
      addLines(out);
    } catch (err) {
      line.remove();
      addLines(['<span class="terminal-accent">Couldn\'t reach status.vpvg.com from here.</span>', '<span class="terminal-dim">Open the status page with </span><span class="terminal-accent">open status</span>']);
    } finally { clearTimeout(t); }
  };

  const COMMANDS = ['help', 'status', 'portfolio', 'brands', 'team', 'why', 'about', 'open', 'hire', 'messages', 'ls', 'cd', 'pwd', 'cat', 'files', 'brandkit', 'mediakit',
    'newsletter', 'substack', 'github', 'linkedin', 'media', 'careers', 'email', 'contact', 'privacy', 'terms', 'agent', 'theme', 'wallpaper', 'tour', 'vpvg', 'history', 'clear', 'exit', 'whoami'];

  const runCommand = (raw) => {
    const cmd = raw.trim();
    if (!cmd) return;
    addInputEcho(esc(cmd));
    history.unshift(cmd);
    histIdx = -1;
    const [rawName, ...args] = cmd.split(/\s+/);
    const name = rawName.toLowerCase();
    const arg = args.join(' ');

    switch (name) {
      case 'clear': term.querySelectorAll('.terminal-line').forEach(l => l.remove()); screenTop = null; layoutScreen(); return;
      case 'vpvg': { const made = addLines(terminalCommands.vpvg()); screenTop = made[0]; screenTop.classList.add('terminal-screen-top'); layoutScreen(); return; }
      case 'exit': { const win = term.closest('.window'); const mw = term.closest('.mobile-window'); if (win && win._winObj) win._winObj.close(); if (mw) closeMobileApp(); return; }
      case 'status': runStatus(); return;
      case 'history': addLines(history.slice(1).reverse().map((c, i) => `  ${String(i + 1).padStart(3)}  ${esc(c)}`)); return;
      case 'pwd': addLines([cwd === '/' ? '/Users/vincent/vpvg' : '/Users/vincent/vpvg' + esc(cwd)]); return;
      case 'ls': {
        const dir = resolve(arg || '.');
        if (!isDir(dir)) return exists(dir) ? addLines([esc(dir.split('/').pop())]) : notFound('ls: ' + (arg || dir));
        addLines([filesContent[dir].map(n => n.includes('.') ? esc(n) : `<span class="terminal-info">${esc(n)}/</span>`).join('   ')]);
        return;
      }
      case 'cd': { const dir = resolve(arg || '/'); if (!isDir(dir)) return notFound('cd: ' + (arg || dir)); cwd = dir; return; }
      case 'cat': case 'less': case 'more': {
        if (!arg) return addLines(['usage: cat &lt;file&gt;']);
        const fp = resolve(arg);
        if (isDir(fp)) return addLines([`cat: ${esc(arg)}: Is a directory`]);
        if (typeof BRAND_KIT !== 'undefined' && BRAND_KIT.files[fp]) return addLines([`${esc(arg)} is an image. Open it with <span class="terminal-accent">files ${esc(fp)}</span>`]);
        if (!(fp in fileTexts)) return exists(fp) ? addLines([`cat: ${esc(arg)}: Permission denied (private file)`]) : notFound('cat: ' + arg);
        addLines(fileTexts[fp].split('\n').map(l => esc(l) || ' '));
        return;
      }
      case 'files': case 'finder': {
        const fp = arg ? resolve(arg) : cwd;
        if (arg && !exists(fp)) return notFound('files: ' + arg);
        addLines([`<span class="terminal-info">Opening ${esc(fp)} in Files…</span>`]); setTimeout(() => openFilesAt(fp), 300); return;
      }
      case 'brandkit': case 'brand-kit': case 'logos': addLines(['<span class="terminal-info">Opening Brand Kit…</span>']); setTimeout(() => openFilesAt('/brand-kit'), 300); return;
      case 'mediakit': case 'media-kit': case 'press': addLines(['<span class="terminal-info">Opening the media kit…</span>']); setTimeout(() => openFilesAt('/brand-kit/media-kit/README.md'), 300); return;
      case 'agent': addLines(fileTexts['/agent-view.md'].split('\n').map(l => esc(l) || ' ')); return;
      case 'careers': addLines(fileTexts['/careers.md'].split('\n').map(l => esc(l) || ' ')); return;
      case 'privacy': case 'terms': addLines([`<span class="terminal-info">Opening ${name}.md…</span>`]); setTimeout(() => openFilesAt('/' + name + '.md'), 300); return;
      case 'about': case 'hire': case 'messages': addLines([`<span class="terminal-info">Opening ${esc(allApps[name].name)}…</span>`]); setTimeout(() => openApp(name), 300); return;
      case 'open': {
        const k = (args[0] || '').toLowerCase();
        if (!k) return addLines(['usage: open &lt;app|file|status&gt;']);
        if (k === 'status') { openLink('https://status.vpvg.com/', 'status.vpvg.com'); return addLines(['<span class="terminal-info">Opening status.vpvg.com…</span>']); }
        const appKey = APP_ALIASES[k];
        if (appKey) { addLines([`<span class="terminal-info">Opening ${esc(allApps[appKey].name)}…</span>`]); setTimeout(() => openApp(appKey), 300); return; }
        const fp = resolve(args[0]);
        if (exists(fp)) { addLines([`<span class="terminal-info">Opening ${esc(fp)} in Files…</span>`]); setTimeout(() => openFilesAt(fp), 300); return; }
        return addLines([`<span class="terminal-accent">open: ${esc(args[0])}: not an app or file</span>`, 'Apps: future, dream, roofcloud, gutcheck, tripbingo, headache, hire, files, messages, about']);
      }
      case 'newsletter': case 'substack': addLines(['<span class="terminal-info">Opening Vincent\'s Substack…</span>']); openLink('https://vpvg.substack.com/subscribe', 'vpvg.substack.com'); return;
      case 'github': addLines(['<span class="terminal-info">Opening the Dream Starter Kit on GitHub ↗</span>']); openLink('https://github.com/vpv-group/dream-starter-kit'); return;
      case 'linkedin': addLines(['<span class="terminal-info">Opening VPV Group on LinkedIn ↗</span>']); openLink('https://www.linkedin.com/company/vpvg/'); return;
      case 'media': addLines(['<span class="terminal-info">Opening press and the Forbes profile…</span>']); openLink('https://councils.forbes.com/profile/Vincent-Phamvan-Founder-Future-dev/6c2e2c5b-93f3-462d-9b27-5dc98af18e81', 'councils.forbes.com'); return;
      case 'email': case 'contact': addLines(['hi@vpvg.com', '<span class="terminal-dim">Opening your email app…</span>']); { const a = document.createElement('a'); a.href = 'mailto:hi@vpvg.com'; a.click(); } return;
      case 'theme': {
        const cur = document.documentElement.getAttribute('data-theme-source') || 'dark';
        if (!arg) return addLines([`theme: ${cur}`, '<span class="terminal-dim">usage: theme system | light | dark</span>']);
        if (!['system', 'light', 'dark'].includes(arg.toLowerCase())) return addLines(['usage: theme system | light | dark']);
        window.vpvSetTheme && window.vpvSetTheme(arg.toLowerCase()); return addLines([`Theme set to ${esc(arg.toLowerCase())}.`]);
      }
      case 'wallpaper': {
        const walls = [...document.querySelectorAll('.cc-wall[data-wall]')].map(w => w.dataset.wall);
        const cur = document.body.getAttribute('data-wallpaper') || 'black';
        if (!arg) return addLines([`wallpaper: ${cur}`, `<span class="terminal-dim">options: ${walls.join(', ')}</span>`]);
        const pick = document.querySelector(`.cc-wall[data-wall="${CSS.escape(arg.toLowerCase())}"]`);
        if (!pick) return addLines([`wallpaper: ${esc(arg)}: not found`, `<span class="terminal-dim">options: ${walls.join(', ')}</span>`]);
        pick.click(); return addLines([`Wallpaper set to ${esc(arg.toLowerCase())}.`]);
      }
      case 'tour': addLines(['<span class="terminal-info">Starting the tour…</span>']); setTimeout(() => startTour(), 300); return;
    }
    if (terminalCommands[name]) addLines(terminalCommands[name]());
    else addLines([`<span class="terminal-accent">zsh: command not found: ${esc(rawName)}</span>`, `Try <span class="terminal-accent">help</span> for available commands.`]);
  };

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const v = input.value; const parts = v.split(/\s+/);
      if (parts.length === 1) {
        const hits = COMMANDS.filter(c => c.startsWith(parts[0].toLowerCase()));
        if (hits.length === 1) input.value = hits[0] + ' ';
        else if (hits.length > 1) { addInputEcho(esc(v)); addLines([hits.join('   ')]); }
      } else {
        const last = parts.pop(); const dirPart = last.includes('/') ? last.slice(0, last.lastIndexOf('/') + 1) : '';
        const dir = resolve(dirPart || '.'); const pre = last.slice(dirPart.length);
        const names = parts[0] === 'open' && !dirPart ? Object.keys(APP_ALIASES).concat(filesContent[dir] || []) : (filesContent[dir] || []);
        const hits = names.filter(n => n.startsWith(pre));
        if (hits.length === 1) input.value = [...parts, dirPart + hits[0] + (isDir(resolve(dirPart + hits[0])) ? '/' : ' ')].join(' ');
        else if (hits.length > 1) { addInputEcho(esc(v)); addLines([hits.map(esc).join('   ')]); }
      }
      return;
    }
    if (e.key === 'Enter') {
      const val = input.value;
      input.value = '';
      runCommand(val);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (histIdx < history.length - 1) { histIdx++; input.value = history[histIdx]; }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx > 0) { histIdx--; input.value = history[histIdx]; }
      else if (histIdx === 0) { histIdx = -1; input.value = ''; }
    }
  });
  
  // Focus input when clicking anywhere in the terminal
  term.addEventListener('click', () => input.focus());
  setTimeout(() => input.focus(), 400);
}

// Messages — fake typing + reveal
function initMessages(root) {
  const thread = root.querySelector('[data-messages-thread]');
  const typing = root.querySelector('[data-typing]');
  if (!typing) return;
  setTimeout(() => {
    typing.remove();
    const msg = document.createElement('div');
    msg.className = 'message';
    msg.innerHTML = `<div class="msg-avatar abby">A</div><div><div class="msg-bubble">We've got a new lead from vpvg.com — looks like someone sent an inquiry through Hire the team 👀</div></div>`;
    thread.appendChild(msg);
    thread.scrollTop = thread.scrollHeight;
  }, 2600);
}


// ============================================================
// WINDOW FITTING — sizes come from the surface's layout box (clientWidth/Height), never its
// on-screen rect: during the scroll intro the whole laptop is scaled up, so the visual rect
// is several times bigger than the screen a window actually lives in.
// ============================================================
function surfaceBox(surface) {
  const r = surface.getBoundingClientRect();
  const width = surface.clientWidth, height = surface.clientHeight;
  return { width, height, left: r.left, top: r.top, k: r.width ? width / r.width : 1 };
}
const WIN_MARGIN = 10, WIN_DOCK = 80;
// Keep a window wholly inside the surface: shrink it if it is too big, then nudge it in.
function clampWindow(el) {
  if (!el || !el.style.width || el.classList.contains('is-fs')) return;
  const surface = el.offsetParent || el.parentElement;
  if (!surface) return;
  const W = surface.clientWidth, H = surface.clientHeight;
  if (!W || !H) return;
  const maxW = W - WIN_MARGIN * 2, maxH = H - WIN_MARGIN - 8;
  let w = parseFloat(el.style.width), h = parseFloat(el.style.height) || el.offsetHeight;
  w = Math.min(w, maxW); h = Math.min(h, maxH);
  let x = parseFloat(el.style.left) || 0, y = parseFloat(el.style.top) || 0;
  x = Math.max(WIN_MARGIN, Math.min(W - w - WIN_MARGIN, x));
  y = Math.max(8, Math.min(H - h - WIN_MARGIN, y));
  el.style.width = w + 'px'; el.style.height = h + 'px';
  el.style.left = x + 'px'; el.style.top = y + 'px';
  if (el._winObj) { el._winObj.posX = x; el._winObj.posY = y; }
}
// ============================================================
// FULL SCREEN — the green button works as on a Mac: the window grows to fill the whole laptop
// screen (over the menu bar and Dock) and its title bar / toolbar hides. Press Esc, or move the
// pointer to the top edge to slide the menu bar and toolbar back down and click green again.
// ============================================================
const fullScreen = (() => {
  const screen = document.querySelector('.screen');
  const menubar = screen && screen.querySelector('.menubar');
  let cur = null, saved = null, toast = null, toastTimer = 0, animTimer = 0;
  const KEYS = ['left', 'top', 'width', 'height', 'maxWidth', 'maxHeight'];
  const mbH = () => (menubar ? menubar.offsetHeight : 0);
  const bar = (el) => el.querySelector(':scope > .browser-chrome, :scope > .titlebar');
  function fit(el) {
    Object.assign(el.style, { left: '0px', top: -mbH() + 'px', width: screen.clientWidth + 'px', height: screen.clientHeight + 'px', maxWidth: 'none', maxHeight: 'none' });
    if (el._winObj) { el._winObj.posX = 0; el._winObj.posY = -mbH(); }
  }
  function animate(el) {
    el.classList.add('fs-anim');
    clearTimeout(animTimer);
    animTimer = setTimeout(() => el.classList.remove('fs-anim'), 520);
  }
  function showToast() {
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'fs-toast';
      toast.setAttribute('role', 'status');
      toast.innerHTML = 'To exit full screen, press <kbd>Esc</kbd>';
      screen.appendChild(toast);
    }
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }
  function setReveal(on) {
    if (!cur) on = false;
    screen.classList.toggle('fs-reveal', on);
    if (cur) cur.classList.toggle('fs-reveal', on);
    const hot = screen.querySelector('.fs-hot');
    if (hot) hot.style.top = on ? (mbH() + (bar(cur) ? bar(cur).offsetHeight : 40) + 12) + 'px' : '';
  }
  function enter(el) {
    if (!screen || cur === el) return;
    if (cur) exit(true);
    saved = {};
    KEYS.forEach(k => { saved[k] = el.style[k]; });
    screen.style.setProperty('--fs-mb', mbH() + 'px');
    animate(el);
    cur = el;
    el.classList.add('is-fs');
    screen.classList.add('has-fs');
    fit(el);
    showToast();
  }
  function exit(instant) {
    if (!cur) return;
    const el = cur;
    cur = null;
    setReveal(false);
    if (!instant) animate(el);
    el.classList.remove('is-fs', 'fs-reveal');
    screen.classList.remove('has-fs');
    Object.assign(el.style, saved || {});
    if (el._winObj) { el._winObj.posX = parseFloat(el.style.left) || 0; el._winObj.posY = parseFloat(el.style.top) || 0; }
    clampWindow(el);
    if (toast) toast.classList.remove('show');
  }
  if (screen) {
    // Top edge reveals the menu bar and toolbar. The page in a full-screen browser is an iframe that
    // swallows pointer events, so a thin strip along the top edge catches the pointer instead.
    const hot = document.createElement('div');
    hot.className = 'fs-hot';
    hot.setAttribute('aria-hidden', 'true');
    screen.appendChild(hot);
    // Once revealed it turns into a catcher over everything below the bars: moving down into
    // the page hides them again
    hot.addEventListener('pointerenter', () => setReveal(!screen.classList.contains('fs-reveal')));
    screen.addEventListener('pointerleave', () => setReveal(false));
    new ResizeObserver(() => { if (cur) fit(cur); }).observe(screen);
    // Esc leaves full screen first (before it would close the window); open menus and overlays close first
    window.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || !cur) return;
      if (document.querySelector('.spotlight-overlay.open, #launchpad.open, #missionControl.open, #ccPanel.open, .browser-bookmarks.open, .tour-overlay.active')) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      exit();
    }, true);
  }
  return {
    toggle(el) { cur === el ? exit() : enter(el); },
    exit,
    release(el) { if (cur === el) exit(true); },
    is(el) { return cur === el; },
    get active() { return cur; }
  };
})();
window.vpvExitFullScreen = () => fullScreen.exit(true);

(function keepWindowsOnScreen() {
  const surface = document.getElementById('desktopSurface');
  if (!surface || typeof ResizeObserver === 'undefined') return;
  new ResizeObserver(() => {
    surface.querySelectorAll('.window, .browser-window.open').forEach(clampWindow);
  }).observe(surface);
})();

// ============================================================
// WINDOW MANAGER — multi-window, draggable
// ============================================================
const windowManager = {
  windows: [],
  topZ: 180, // shared z-stack: AppWindows and the in-screen browser both increment this
  openCount: 0,
  create(appKey, iconEl) {
    const existing = this.windows.find(w => w.app === appKey);
    if (existing) {
      if (existing.minimized) existing.restore();
      this.focus(existing);
      return existing;
    }
    const w = new AppWindow(appKey, iconEl);
    this.windows.push(w);
    this.focus(w);
    this.openCount++;
    return w;
  },
  focus(w) {
    this.topZ++;
    w.el.style.zIndex = this.topZ;
    this.windows.forEach(x => x.el.classList.remove('focused'));
    w.el.classList.add('focused');
    // Update menu bar
    const app = allApps[w.app];
    document.getElementById('menuApp').textContent = app.name;
    // Refresh ALL dock indicators — every app with any window stays dotted
    this.updateDockIndicators();
  },
  updateDockIndicators() {
    // Set of app keys that currently have at least one window open
    const openApps = new Set(this.windows.map(w => w.app));
    document.querySelectorAll('.dock-icon').forEach(i => {
      if (!i.dataset.app) return;
      i.classList.toggle('open', openApps.has(i.dataset.app));
    });
  },
  remove(w) {
    this.windows = this.windows.filter(x => x !== w);
    w.el.remove();
    this.openCount--;
    if (this.windows.length === 0) {
      document.getElementById('menuApp').textContent = 'Finder';
      document.getElementById('desktopHello')?.classList.remove('hidden');
    }
    // Refresh dock indicators either way (dot stays only while the app has a window)
    this.updateDockIndicators();
    if (this.windows.length > 0) {
      this.focus(this.windows[this.windows.length - 1]);
    }
  },
  getAll() { return this.windows.filter(w => !w.minimized); }
};

class AppWindow {
  constructor(appKey, iconEl) {
    this.app = appKey;
    this.minimized = false;
    this.iconEl = iconEl;
    this.el = this.build();
    this.el._winObj = this;
    document.getElementById('desktopSurface').appendChild(this.el);
    this.setupDrag();
    this.setupControls();
    this.setupResize();
    
    // Per-app preferred sizes (keeps each app's layout comfortable)
    const sizes = {
      future:    { w: 500, h: 460 },
      dream:     { w: 500, h: 520 },
      gutcheck:  { w: 500, h: 440 },
      tripbingo: { w: 480, h: 540 },
      roofcloud: { w: 460, h: 420 },
      headache:  { w: 460, h: 440 },
      hire:      { w: 660, h: 660 },
      files:     { w: 580, h: 440 },
      about:     { w: 310, h: 520 },
      terminal:  { w: 690, h: 470 },
      messages:  { w: 580, h: 460 }
    };
    const pref = sizes[appKey] || { w: 500, h: 440 };

    // Surface bounds (account for menubar/dock reserved space)
    const surface = document.getElementById('desktopSurface');
    const sRect = surfaceBox(surface);
    const RESERVE_BOTTOM = WIN_DOCK; // dock area
    const RESERVE_TOP = 8;
    const availW = sRect.width - 20;
    const availH = sRect.height - RESERVE_TOP - RESERVE_BOTTOM;
    const winW = Math.min(pref.w, availW);
    const winH = Math.min(pref.h, availH);
    this.el.style.width = winW + 'px';
    this.el.style.height = winH + 'px';
    this.el.style.maxWidth = 'none';
    this.el.style.maxHeight = 'none';

    // Center with a small cascade so stacked windows don't fully cover each other
    const nOpen = windowManager.openCount;
    const stepX = 24, stepY = 20;
    const cascadeX = ((nOpen % 5) - 2) * stepX;
    const cascadeY = ((nOpen % 5) - 2) * stepY;
    let posX = Math.round((sRect.width - winW) / 2 + cascadeX);
    let posY = Math.round(RESERVE_TOP + (availH - winH) / 2 + cascadeY);
    // Clamp inside surface
    posX = Math.max(10, Math.min(sRect.width - winW - 10, posX));
    posY = Math.max(RESERVE_TOP, Math.min(sRect.height - winH - RESERVE_BOTTOM, posY));
    this.el.style.left = posX + 'px';
    this.el.style.top = posY + 'px';
    this.posX = posX;
    this.posY = posY;

    // Transform origin from icon (for the zoom-open animation)
    const iconRect = iconEl.getBoundingClientRect();
    const originX = (iconRect.left + iconRect.width / 2 - sRect.left) * sRect.k - posX;
    const originY = (iconRect.top + iconRect.height / 2 - sRect.top) * sRect.k - posY;
    this.el.style.transformOrigin = `${originX}px ${originY}px`;
    
    // Open animation
    requestAnimationFrame(() => {
      this.el.classList.add('open');
      document.getElementById('desktopHello')?.classList.add('hidden');
      // Init content
      if (initializers[appKey]) initializers[appKey](this.el.querySelector('.window-content'));
    });
  }
  build() {
    const b = allApps[this.app];
    const el = document.createElement('div');
    el.className = 'window';
    el.dataset.app = this.app;
    const isUtility = utilities[this.app];
    let contentHtml;
    if (isUtility) {
      contentHtml = utilityRenderers[this.app]();
      // Utility apps don't get the hero; they render their own
      el.innerHTML = `
        <div class="titlebar">
          <div class="traffic-lights">
            <div class="traffic-light close" data-action="close"></div>
            <div class="traffic-light min" data-action="min"></div>
            <div class="traffic-light max" data-action="max"></div>
          </div>
          <div class="window-title">${b.title || b.name}</div>
          ${this.app === 'files' ? `<button type="button" class="titlebar-share" data-files-share aria-label="Share this page" title="Copy link"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12"/><path d="m7.5 7.5 4.5-4.5 4.5 4.5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg></button>` : ''}
        </div>
        <div class="window-content">${contentHtml}</div>
        <div class="resize-handle resize-n"  data-resize="n"></div>
        <div class="resize-handle resize-s"  data-resize="s"></div>
        <div class="resize-handle resize-e"  data-resize="e"></div>
        <div class="resize-handle resize-w"  data-resize="w"></div>
        <div class="resize-handle resize-ne" data-resize="ne"></div>
        <div class="resize-handle resize-nw" data-resize="nw"></div>
        <div class="resize-handle resize-se" data-resize="se" title="Drag to resize"></div>
        <div class="resize-handle resize-sw" data-resize="sw"></div>
      `;
    } else {
      el.innerHTML = `
        <div class="titlebar">
          <div class="traffic-lights">
            <div class="traffic-light close" data-action="close"></div>
            <div class="traffic-light min" data-action="min"></div>
            <div class="traffic-light max" data-action="max"></div>
          </div>
          <div class="window-title">About ${b.name}</div>
        </div>
        <div class="window-content">
          ${renderHero(b)}
          <div class="app-body">${appLead(b)}${bodyRenderers[this.app](b)}</div>
        </div>
        <div class="resize-handle resize-n"  data-resize="n"></div>
        <div class="resize-handle resize-s"  data-resize="s"></div>
        <div class="resize-handle resize-e"  data-resize="e"></div>
        <div class="resize-handle resize-w"  data-resize="w"></div>
        <div class="resize-handle resize-ne" data-resize="ne"></div>
        <div class="resize-handle resize-nw" data-resize="nw"></div>
        <div class="resize-handle resize-se" data-resize="se" title="Drag to resize"></div>
        <div class="resize-handle resize-sw" data-resize="sw"></div>
      `;
    }
    return el;
  }
  setupControls() {
    this.el.addEventListener('mousedown', () => windowManager.focus(this));
    this.el.querySelector('[data-action="close"]').addEventListener('click', (e) => { e.stopPropagation(); this.close(); });
    this.el.querySelector('[data-action="min"]').addEventListener('click', (e) => { e.stopPropagation(); this.minimize(); });
    this.el.querySelector('[data-action="max"]').addEventListener('click', (e) => { e.stopPropagation(); fullScreen.toggle(this.el); });
  }
  setupDrag() {
    const titlebar = this.el.querySelector('.titlebar');
    let dragStart = null;
    titlebar.addEventListener('mousedown', (e) => {
      if (e.target.closest('.traffic-light, .titlebar-share') || fullScreen.is(this.el)) return;
      dragStart = { x: e.clientX - this.posX, y: e.clientY - this.posY };
      titlebar.classList.add('dragging');
      windowManager.focus(this);
    });
    document.addEventListener('mousemove', (e) => {
      if (!dragStart) return;
      const surface = document.getElementById('desktopSurface');
      const sRect = surface.getBoundingClientRect();
      const wRect = this.el.getBoundingClientRect();
      this.posX = Math.max(-wRect.width + 100, Math.min(sRect.width - 100, e.clientX - dragStart.x));
      this.posY = Math.max(0, Math.min(sRect.height - 100, e.clientY - dragStart.y));
      this.el.style.left = this.posX + 'px';
      this.el.style.top = this.posY + 'px';
    });
    document.addEventListener('mouseup', () => {
      if (dragStart) { titlebar.classList.remove('dragging'); dragStart = null; }
    });
  }
  setupResize() {
    const handles = this.el.querySelectorAll('.resize-handle');
    const MIN_W = 280, MIN_H = 200;
    let state = null;
    handles.forEach(h => {
      h.addEventListener('mousedown', (e) => {
        e.stopPropagation();
        e.preventDefault();
        const dir = h.dataset.resize;
        const wRect = this.el.getBoundingClientRect();
        state = {
          dir,
          startX: e.clientX,
          startY: e.clientY,
          startW: wRect.width,
          startH: wRect.height,
          startL: this.posX,
          startT: this.posY
        };
        this.el.classList.add('resizing');
        document.body.style.cursor = getComputedStyle(h).cursor;
        windowManager.focus(this);
      });
    });
    document.addEventListener('mousemove', (e) => {
      if (!state) return;
      const surface = document.getElementById('desktopSurface');
      const sRect = surface.getBoundingClientRect();
      const dx = e.clientX - state.startX;
      const dy = e.clientY - state.startY;
      let newW = state.startW, newH = state.startH, newL = state.startL, newT = state.startT;
      if (state.dir.includes('e')) newW = state.startW + dx;
      if (state.dir.includes('s')) newH = state.startH + dy;
      if (state.dir.includes('w')) { newW = state.startW - dx; newL = state.startL + dx; }
      if (state.dir.includes('n')) { newH = state.startH - dy; newT = state.startT + dy; }
      // Clamp min size (adjust L/T if growing via W/N would push below min)
      if (newW < MIN_W) {
        if (state.dir.includes('w')) newL = state.startL + (state.startW - MIN_W);
        newW = MIN_W;
      }
      if (newH < MIN_H) {
        if (state.dir.includes('n')) newT = state.startT + (state.startH - MIN_H);
        newH = MIN_H;
      }
      // Clamp to surface bounds
      // Windows may extend down past the dock — clamp only to the desktop surface itself
      newL = Math.max(0, Math.min(sRect.width - newW, newL));
      newT = Math.max(0, Math.min(sRect.height - newH, newT));
      newW = Math.min(sRect.width - newL, newW);
      newH = Math.min(sRect.height - newT, newH);
      this.el.style.left = newL + 'px';
      this.el.style.top = newT + 'px';
      this.el.style.width = newW + 'px';
      this.el.style.height = newH + 'px';
      this.el.style.maxWidth = 'none';
      this.el.style.maxHeight = 'none';
      this.posX = newL;
      this.posY = newT;
    });
    document.addEventListener('mouseup', () => {
      if (!state) return;
      state = null;
      this.el.classList.remove('resizing');
      document.body.style.cursor = '';
      this._maxOrig = null; // escape the maximize memo
    });
  }
  close() {
    fullScreen.release(this.el);
    // Set transform origin back to icon
    const iconRect = this.iconEl.getBoundingClientRect();
    const sRect = surfaceBox(document.getElementById('desktopSurface'));
    const originX = (iconRect.left + iconRect.width / 2 - sRect.left) * sRect.k - this.posX;
    const originY = (iconRect.top + iconRect.height / 2 - sRect.top) * sRect.k - this.posY;
    this.el.style.transformOrigin = `${originX}px ${originY}px`;
    this.el.classList.remove('open');
    this.el.classList.add('closing');
    setTimeout(() => windowManager.remove(this), 400);
  }
  minimize() {
    if (this.minimized) return;
    fullScreen.release(this.el);
    // Animate down to dock icon (genie-like)
    const iconRect = this.iconEl.getBoundingClientRect();
    const sRect = surfaceBox(document.getElementById('desktopSurface'));
    const originX = (iconRect.left + iconRect.width / 2 - sRect.left) * sRect.k - this.posX;
    const originY = (iconRect.top + iconRect.height / 2 - sRect.top) * sRect.k - this.posY;
    this.el.style.transformOrigin = `${originX}px ${originY}px`;
    this.el.classList.add('minimized');
    this.minimized = true;
  }
  restore() {
    this.el.classList.remove('minimized');
    this.minimized = false;
    windowManager.focus(this);
  }
  toggleMax() {
    const surface = document.getElementById('desktopSurface');
    const sRect = surfaceBox(surface);
    if (!this._maxOrig) {
      this._maxOrig = { x: this.posX, y: this.posY, w: this.el.style.width, h: this.el.style.height };
      this.el.style.left = '10px';
      this.el.style.top = '10px';
      this.el.style.width = (sRect.width - 20) + 'px';
      this.el.style.height = Math.max(200, sRect.height - 100) + 'px';
      this.el.style.maxWidth = 'none';
      this.el.style.maxHeight = 'none';
      this.posX = 10; this.posY = 10;
    } else {
      this.el.style.left = this._maxOrig.x + 'px';
      this.el.style.top = this._maxOrig.y + 'px';
      this.el.style.width = this._maxOrig.w;
      this.el.style.height = this._maxOrig.h;
      this.el.style.maxWidth = '';
      this.el.style.maxHeight = '';
      this.posX = this._maxOrig.x; this.posY = this._maxOrig.y;
      this._maxOrig = null;
    }
  }
}

function openDesktopApp(key, iconEl) {
  // Launchpad / Mission are special
  if (key === 'launchpad') { openLaunchpad(); return; }
  if (key === 'mission') { openMissionControl(); return; }
  // Bounce icon
  iconEl.classList.add('launching');
  setTimeout(() => iconEl.classList.remove('launching'), 500);
  setTimeout(() => windowManager.create(key, iconEl), 200);
}

// ============================================================
// DOCK — build + behavior
// ============================================================
function buildDock() {
  const dock = document.getElementById('dock');
  const SPACER_COUNT = 3; // 3 invisible slots on each side (from dashersw/macos-dock-in-css)
  const totalItems = dockOrder.length + SPACER_COUNT * 2;
  dock.style.setProperty('--items', totalItems);

  // Spacer helper: an invisible dock-icon that still participates in the magnification pipeline
  const spacer = (i) => {
    const s = document.createElement('div');
    s.className = 'dock-icon spacer';
    s.style.setProperty('--index', i);
    return s;
  };

  // Left spacers
  for (let i = 0; i < SPACER_COUNT; i++) dock.appendChild(spacer(i));

  // Real app icons
  dockOrder.forEach((key, i) => {
    const b = allApps[key];
    const idx = i + SPACER_COUNT;
    const icon = document.createElement('div');
    icon.className = `dock-icon ${b.gradient}`;
    icon.dataset.app = key;
    icon.style.setProperty('--index', idx);
    icon.innerHTML = `${b.icon}<div class="dock-tooltip">${b.name}</div>${b.badge ? `<div class="dock-badge ${isNaN(b.badge) ? 'text' : ''}">${b.badge}</div>` : ''}`;
    icon.addEventListener('click', () => openDesktopApp(key, icon));
    dock.appendChild(icon);
  });

  // Right spacers
  for (let i = 0; i < SPACER_COUNT; i++) dock.appendChild(spacer(dockOrder.length + SPACER_COUNT + i));

  // Dock background pill (grid-column 4 / -4 skips the spacers)
  const bg = document.createElement('div');
  bg.className = 'dock-bg';
  dock.appendChild(bg);

  setupDockMagnification(dock);
  fitDockToScreen(dock, totalItems);
}

// The dock grid (icons plus the invisible spacer slots either side) is 19 slots of 44px. On
// narrower laptop screens (iPad, small windows) it would be wider than the screen and push the
// whole page sideways, so the icon size shrinks to fit, down to 28px.
function fitDockToScreen(dock, items) {
  const host = dock.offsetParent || dock.parentElement;
  if (!host || !window.ResizeObserver) return;
  const GAP = 4, MAX = 44, MIN = 28;
  new ResizeObserver(() => {
    const w = host.clientWidth;
    if (!w) return;
    const size = Math.max(MIN, Math.min(MAX, Math.floor((w - 16 - GAP * (items - 1)) / items)));
    dock.style.setProperty('--element-width-unitless', size);
    dock.style.setProperty('--container-left', dock.getBoundingClientRect().left + 'px');
  }).observe(host);
}

// Pure-CSS magnification driven by one custom property. JavaScript only writes
// --x on the dock and toggles .hover; CSS does the rest.
function setupDockMagnification(dock) {
  const dockBg = dock.querySelector('.dock-bg');
  let cachedRect = null;

  const refreshContainerLeft = () => {
    const r = dock.getBoundingClientRect();
    dock.style.setProperty('--container-left', r.left + 'px');
  };
  refreshContainerLeft();
  window.addEventListener('resize', refreshContainerLeft);
  window.addEventListener('scroll', refreshContainerLeft, true);

  document.addEventListener('mousemove', (e) => {
    if (!dockBg) return;
    const hasHover = dock.classList.contains('hover');
    if (!hasHover) cachedRect = dockBg.getBoundingClientRect();

    const x = e.clientX;
    const y = e.clientY;

    // Hover only while cursor is over the dock pill (within a small tolerance
    // above it, and bounded on all sides). Prevents magnification from triggering
    // when the cursor is below the dock pill.
    const ENTER_TOP = 5;   // how far above the pill still counts as "entering"
    const EXIT_TOP  = 15;  // how far above the pill before we release
    const ENTER_BOTTOM = 10;
    const EXIT_BOTTOM  = 20;

    if (hasHover && (
          y < cachedRect.top - EXIT_TOP ||
          y > cachedRect.bottom + EXIT_BOTTOM ||
          x < cachedRect.left ||
          x > cachedRect.right)) {
      dock.classList.remove('hover');
    } else if (!hasHover &&
          y > cachedRect.top - ENTER_TOP &&
          y < cachedRect.bottom + ENTER_BOTTOM &&
          x > cachedRect.left &&
          x < cachedRect.right) {
      dock.classList.add('hover');
      refreshContainerLeft();
      cachedRect = dockBg.getBoundingClientRect();
    }
    dock.style.setProperty('--x', x);
  });
}

// ============================================================
// LAUNCHPAD + MISSION CONTROL
// ============================================================
function openLaunchpad() {
  const grid = document.getElementById('launchpadGrid');
  grid.innerHTML = '';
  Object.keys(allApps).filter(k => !utilities[k]?.dockOnly).forEach(key => {
    const b = allApps[key];
    const app = document.createElement('div');
    app.className = 'launchpad-app';
    app.innerHTML = `<div class="launchpad-icon ${b.gradient}">${b.icon}</div><div class="launchpad-label">${b.name}</div>`;
    app.addEventListener('click', () => {
      closeLaunchpad();
      setTimeout(() => {
        const iconEl = document.querySelector(`.dock-icon[data-app="${key}"]`);
        if (iconEl) openDesktopApp(key, iconEl);
      }, 200);
    });
    grid.appendChild(app);
  });
  document.getElementById('launchpad').classList.add('open');
}
function closeLaunchpad() { document.getElementById('launchpad').classList.remove('open'); }

function openMissionControl() {
  const wins = windowManager.getAll();
  const grid = document.getElementById('missionGrid');
  grid.innerHTML = '';
  if (wins.length === 0) {
    // Show all brands
    grid.className = 'mission-grid g3';
    brandOrder.forEach(key => {
      const b = brands[key];
      const tile = document.createElement('div');
      tile.className = 'mission-tile';
      tile.innerHTML = `
        <div class="mission-tile-head"><div class="dot ${b.gradient}"></div><div class="title">${b.name}</div></div>
        <div class="mission-tile-body"><div class="mission-tile-preview">
          <div class="mission-tile-icon ${b.gradient}">${b.icon}</div>
          <div><div class="mission-tile-name">${b.name}</div><div class="mission-tile-sub">${b.tagline}</div></div>
        </div></div>`;
      tile.addEventListener('click', () => {
        closeMissionControl();
        setTimeout(() => {
          const iconEl = document.querySelector(`.dock-icon[data-app="${key}"]`);
          if (iconEl) openDesktopApp(key, iconEl);
        }, 200);
      });
      grid.appendChild(tile);
    });
  } else {
    // Show open windows
    grid.className = 'mission-grid ' + (wins.length === 1 ? 'g1' : wins.length === 2 ? 'g2' : 'g3');
    wins.forEach(w => {
      const b = allApps[w.app];
      const tile = document.createElement('div');
      tile.className = 'mission-tile';
      tile.innerHTML = `
        <div class="mission-tile-head"><div class="dot ${b.gradient}"></div><div class="title">${b.name}</div></div>
        <div class="mission-tile-body"><div class="mission-tile-preview">
          <div class="mission-tile-icon ${b.gradient}">${b.icon}</div>
          <div><div class="mission-tile-name">${b.name}</div><div class="mission-tile-sub">${b.tagline}</div></div>
        </div></div>`;
      tile.addEventListener('click', () => {
        closeMissionControl();
        windowManager.focus(w);
      });
      grid.appendChild(tile);
    });
  }
  document.getElementById('missionControl').classList.add('open');
}
function closeMissionControl() { document.getElementById('missionControl').classList.remove('open'); }


// ============================================================
// SPOTLIGHT
// ============================================================
const spotlightOverlay = document.getElementById('spotlightOverlay');
const spotlightInput = document.getElementById('spotlightInput');
const spotlightResults = document.getElementById('spotlightResults');
let spotlightSelected = 0;
function renderSpotlightResults(filter = '') {
  const q = filter.toLowerCase();
  // Collect all apps + special commands
  const items = [];
  Object.keys(allApps).filter(k => !utilities[k]?.dockOnly).forEach(k => {
    const b = allApps[k];
    if (!q || b.name.toLowerCase().includes(q) || b.tagline.toLowerCase().includes(q) || (b.desc || '').toLowerCase().includes(q)) {
      items.push({ type: 'app', key: k, name: b.name, sub: b.tagline, gradient: b.gradient, icon: b.icon });
    }
  });
  // Add commands
  const commands = [
    { key: '_cmd_mission', name: 'Mission Control', sub: 'Show all windows', gradient: 'bg-mission', icon: utilities.mission.icon, action: openMissionControl },
    { key: '_cmd_launchpad', name: 'Launchpad', sub: 'Show all apps', gradient: 'bg-launchpad', icon: utilities.launchpad.icon, action: openLaunchpad },
    { key: '_cmd_dark', name: 'Toggle Dark Mode', sub: 'Switch appearance', gradient: 'bg-about', icon: '<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2"><path d="M30 24 A14 14 0 0 1 16 10 A14 14 0 1 0 30 24 Z"/></svg>', action: toggleTheme },
  ];
  commands.forEach(c => {
    if (!q || c.name.toLowerCase().includes(q)) items.push({ type: 'cmd', ...c });
  });
  if (items.length === 0) {
    spotlightResults.innerHTML = '<div style="padding: 20px; text-align: center; color: var(--text-tertiary); font-size: 13px;">No results</div>';
    return;
  }
  // Group
  const apps = items.filter(i => i.type === 'app');
  const cmds = items.filter(i => i.type === 'cmd');
  let html = '';
  if (apps.length) {
    html += '<div class="spotlight-section-head">Applications</div>';
    html += apps.map((item, i) => `
      <div class="spotlight-result ${i === 0 ? 'selected' : ''}" data-idx="${items.indexOf(item)}">
        <div class="spotlight-result-icon ${item.gradient}">${item.icon}</div>
        <div>
          <div class="spotlight-result-text">${item.name}</div>
          <div class="spotlight-result-sub">${item.sub}</div>
        </div>
      </div>
    `).join('');
  }
  if (cmds.length) {
    html += '<div class="spotlight-section-head">Commands</div>';
    html += cmds.map(item => `
      <div class="spotlight-result" data-idx="${items.indexOf(item)}">
        <div class="spotlight-result-icon ${item.gradient}">${item.icon}</div>
        <div>
          <div class="spotlight-result-text">${item.name}</div>
          <div class="spotlight-result-sub">${item.sub}</div>
        </div>
      </div>
    `).join('');
  }
  spotlightResults.innerHTML = html;
  spotlightSelected = 0;
  spotlightResults.querySelectorAll('.spotlight-result').forEach(r => {
    r.addEventListener('click', () => {
      const item = items[parseInt(r.dataset.idx)];
      launchItem(item);
    });
  });
  // Store for enter key
  spotlightResults._items = items;
}
function launchItem(item) {
  closeSpotlight();
  setTimeout(() => {
    if (item.type === 'cmd') { item.action(); return; }
    const iconEl = document.querySelector(`.dock-icon[data-app="${item.key}"]`);
    if (iconEl) openDesktopApp(item.key, iconEl);
  }, 100);
}
function openSpotlight() { spotlightOverlay.classList.add('open'); spotlightInput.value = ''; renderSpotlightResults(); setTimeout(() => spotlightInput.focus(), 50); }
function closeSpotlight() { spotlightOverlay.classList.remove('open'); }

spotlightInput.addEventListener('input', (e) => renderSpotlightResults(e.target.value));
spotlightInput.addEventListener('keydown', (e) => {
  const results = spotlightResults.querySelectorAll('.spotlight-result');
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    spotlightSelected = Math.min(spotlightSelected + 1, results.length - 1);
    results.forEach((r, i) => r.classList.toggle('selected', i === spotlightSelected));
    results[spotlightSelected]?.scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    spotlightSelected = Math.max(spotlightSelected - 1, 0);
    results.forEach((r, i) => r.classList.toggle('selected', i === spotlightSelected));
    results[spotlightSelected]?.scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'Enter') {
    e.preventDefault();
    const sel = results[spotlightSelected];
    if (sel && spotlightResults._items) launchItem(spotlightResults._items[parseInt(sel.dataset.idx)]);
  }
});
spotlightOverlay.addEventListener('click', (e) => { if (e.target === spotlightOverlay) closeSpotlight(); });
document.getElementById('spotlightTrigger').addEventListener('click', openSpotlight);

// ============================================================
// CONTROL CENTER (desktop)
// ============================================================
const ccPanel = document.getElementById('ccPanel');
const ccTrigger = document.getElementById('ccTrigger');
ccTrigger.addEventListener('click', (e) => {
  e.stopPropagation();
  ccPanel.classList.toggle('open');
});
document.addEventListener('click', (e) => {
  if (!ccPanel.contains(e.target) && !ccTrigger.contains(e.target)) ccPanel.classList.remove('open');
});
// CC tile actions
ccPanel.querySelector('[data-cc="dark"]').addEventListener('click', toggleTheme);
ccPanel.querySelector('[data-cc="tour"]').addEventListener('click', () => { ccPanel.classList.remove('open'); startTour(); });
// Wallpaper selection
ccPanel.querySelectorAll('.cc-wall').forEach(wall => {
  wall.addEventListener('click', () => {
    ccPanel.querySelectorAll('.cc-wall').forEach(w => w.classList.remove('active'));
    wall.classList.add('active');
    const w = wall.dataset.wall;
    if (w === 'black') {
      // Black is the default — remove the attribute so .wallpaper-base's default #000 wins
      document.body.removeAttribute('data-wallpaper');
      document.getElementById('wallpaperName').textContent = 'Black';
    } else {
      document.body.setAttribute('data-wallpaper', w);
      document.getElementById('wallpaperName').textContent = w.charAt(0).toUpperCase() + w.slice(1);
    }
  });
});

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  // Same saved setting as the account menu and footer switch
  if (window.vpvSetTheme) { window.vpvSetTheme(next); return; }
  document.documentElement.setAttribute('data-theme', next);
  const ccIcon = ccPanel.querySelector('[data-cc-icon]');
  const ccSub = ccPanel.querySelector('[data-cc-sub]');
  if (next === 'dark') { ccIcon.classList.remove('off'); ccSub.textContent = 'On'; }
  else { ccIcon.classList.add('off'); ccSub.textContent = 'Off'; }
}

// OSS badge + panel removed.

// ============================================================
// DESKTOP WIDGETS — date, local weather, world clock, to-do (macOS style)
// ============================================================
(function initDeskWidgets() {
  const stack = document.getElementById('deskWidgets');
  const surface = document.getElementById('desktopSurface');
  if (!stack || !surface) return;
  const $ = (id) => document.getElementById(id);

  // ----- Date: the visitor's own today
  function renderDate(d) {
    $('wgDow').textContent = d.toLocaleDateString('en-US', { weekday: 'short' });
    $('wgMon').textContent = d.toLocaleDateString('en-US', { month: 'short' });
    $('wgDay').textContent = d.getDate();
    $('wgDate').setAttribute('aria-label', d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }));
  }

  // ----- World clock: analogue faces; day and hour offset are relative to the visitor
  const ZONES = [
    ['Denver', 'America/Denver'],
    ['Nashville', 'America/Chicago'],
    ['Buenos Aires', 'America/Argentina/Buenos_Aires'],
    ['UTC', 'UTC']
  ];
  function wallTime(tz, d) {
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(d);
    const g = (t) => Number(parts.find(p => p.type === t).value);
    return { y: g('year'), mo: g('month'), d: g('day'), h: g('hour') % 24, mi: g('minute') };
  }
  const clocksBox = $('wgClocks');
  const clocks = ZONES.map(([city, tz]) => {
    let nums = '';
    for (let n = 1; n <= 12; n++) {
      const a = n * Math.PI / 6;
      nums += `<text x="${(50 + 36.5 * Math.sin(a)).toFixed(1)}" y="${(50 - 36.5 * Math.cos(a)).toFixed(1)}" text-anchor="middle" dominant-baseline="central">${n}</text>`;
    }
    const el = document.createElement('div');
    el.className = 'wg-clock';
    el.innerHTML = `<svg viewBox="0 0 100 100" role="img"><circle class="wg-clock-face" cx="50" cy="50" r="48"/>${nums}` +
      `<line class="hh" x1="50" y1="50" x2="50" y2="27" stroke-width="5"/><line class="mh" x1="50" y1="50" x2="50" y2="12" stroke-width="3.4"/>` +
      `<circle cx="50" cy="50" r="3.2" fill="#fff"/></svg>` +
      `<div class="wg-clock-city"></div><div class="wg-clock-sub wg-clock-day"></div><div class="wg-clock-sub wg-clock-off"></div>`;
    el.querySelector('.wg-clock-city').textContent = city;
    clocksBox.appendChild(el);
    return { city, tz, el };
  });
  function renderClocks(d) {
    const localDay = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    const localMin = localDay / 60000 + d.getHours() * 60 + d.getMinutes();
    clocks.forEach(({ city, tz, el }) => {
      let w;
      try { w = wallTime(tz, d); } catch (e) { return; }
      const zoneDay = Date.UTC(w.y, w.mo - 1, w.d);
      const dayDiff = Math.round((zoneDay - localDay) / 86400000);
      const hrs = (zoneDay / 60000 + w.h * 60 + w.mi - localMin) / 60;
      const abs = Math.abs(hrs);
      el.querySelector('.hh').setAttribute('transform', `rotate(${((w.h % 12) + w.mi / 60) * 30} 50 50)`);
      el.querySelector('.mh').setAttribute('transform', `rotate(${w.mi * 6} 50 50)`);
      el.querySelector('.wg-clock-day').textContent = dayDiff < 0 ? 'Yesterday' : dayDiff > 0 ? 'Tomorrow' : 'Today';
      el.querySelector('.wg-clock-off').textContent = (hrs < 0 ? '-' : '+') + (Number.isInteger(abs) ? abs : abs.toFixed(1)) + (abs === 1 ? 'HR' : 'HRS');
      const hh = w.h % 12 || 12;
      el.querySelector('svg').setAttribute('aria-label', `${city} ${hh}:${String(w.mi).padStart(2, '0')} ${w.h < 12 ? 'AM' : 'PM'}`);
    });
  }
  const tick = () => { const d = new Date(); renderDate(d); renderClocks(d); };
  tick();
  setInterval(tick, 15000);

  // ----- Weather where the visitor is.
  // 1. Their city and coordinates from their IP address (GeoJS: free, no key, CORS).
  // 2. Current conditions from the US National Weather Service for US visitors, and from
  //    MET Norway (api.met.no, free incl. commercial use, CC BY 4.0, credited in About) elsewhere.
  // 3. Nashville (the airport's NWS station) whenever any of that fails: blocked, VPN, timeout.
  // Results are kept in the visitor's browser for a while so the services aren't called on
  // every page view. Everything from these services is shown as plain text only.
  const CLOUD = '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.500 4.500 0 1 1 0 9Z"/>';
  const SMALL_CLOUD = '<path transform="translate(1.200 -1.500) scale(0.9)" d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.500 4.500 0 1 1 0 9Z"/>';
  const STROKE = 'fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"';
  const ICONS = {
    cloud: CLOUD,
    sun: `<circle cx="12" cy="12" r="4.600"/><path ${STROKE} d="M12 2.500v2.200M12 19.300v2.200M2.500 12h2.200M19.300 12h2.200M5.300 5.300l1.550 1.550M17.150 17.150l1.550 1.550M5.300 18.700l1.550-1.550M17.150 6.850l1.550-1.550"/>`,
    moon: '<path d="M20.5 14.3A8.600 8.600 0 0 1 9.700 3.500a8.600 8.600 0 1 0 10.800 10.800Z"/>',
    partlyDay: `<circle cx="17" cy="7.500" r="3.800" opacity="0.65"/><path transform="translate(-1.500 3) scale(0.86)" d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.500 4.500 0 1 1 0 9Z"/>`,
    partlyNight: `<path transform="translate(9 0.500) scale(0.5)" opacity="0.65" d="M20.5 14.3A8.600 8.600 0 0 1 9.700 3.500a8.600 8.600 0 1 0 10.800 10.800Z"/><path transform="translate(-1.500 3) scale(0.86)" d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.500 4.500 0 1 1 0 9Z"/>`,
    rain: `${SMALL_CLOUD}<path ${STROKE} d="M8.500 19l-1 2.500M12.500 19l-1 2.500M16.500 19l-1 2.500"/>`,
    snow: `${SMALL_CLOUD}<circle cx="8" cy="20.500" r="1.150"/><circle cx="12" cy="20.500" r="1.150"/><circle cx="16" cy="20.500" r="1.150"/>`,
    storm: `${SMALL_CLOUD}<path d="M12.800 15.500 9.500 20h2.300l-.9 3.500 3.600-4.800h-2.300l.9-3.200Z" stroke="rgba(60,60,66,0.9)" stroke-width="0.800"/>`,
    fog: `<path ${STROKE} d="M4 8h16M6 12h14M4 16h13M8 20h10"/>`
  };
  function iconFor(text, night) {
    const t = String(text || '').toLowerCase();
    if (/thunder|t-storm/.test(t)) return 'storm';
    if (/snow|sleet|flurr|wintry|ice|freez/.test(t)) return 'snow';
    if (/rain|drizzle|shower/.test(t)) return 'rain';
    if (/fog|mist|haze|smoke/.test(t)) return 'fog';
    if (/partly|few clouds|mostly clear|mostly sunny/.test(t)) return night ? 'partlyNight' : 'partlyDay';
    if (/cloud|overcast/.test(t)) return 'cloud';
    if (/clear|fair|sunny/.test(t)) return night ? 'moon' : 'sun';
    return 'cloud';
  }
  const STORE_WX = 'vpvg.weather.v3';   // v3: drops locations looked up over IPv6
  const LOC_TTL = 6 * 3600 * 1000, WX_TTL = 30 * 60 * 1000;
  const NASHVILLE = { city: 'Nashville', cc: 'US', tz: 'America/Chicago', stations: ['KBNA'] };
  const readStore = () => { try { return JSON.parse(localStorage.getItem(STORE_WX) || '{}') || {}; } catch (e) { return {}; } };
  const writeStore = (o) => { try { localStorage.setItem(STORE_WX, JSON.stringify(o)); } catch (e) {} };
  async function getJSON(url, ms = 6000) {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), ms);
    try {
      const r = await fetch(url, { signal: ctl.signal });
      if (!r.ok) throw new Error(r.status);
      return await r.json();
    } finally { clearTimeout(t); }
  }
  const clean = (v, n) => String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, n);
  const hourIn = (tz) => { try { return wallTime(tz, new Date()).h; } catch (e) { return new Date().getHours(); } };

  // Visitor's location from their IP address
  async function getLocation(store) {
    if (store.loc && Date.now() - store.locTs < LOC_TTL) return store.loc;
    // IPv4 first: on dual-stack connections the IPv6 address often maps to a different (less
    // precise) city than the IPv4 one. get.geojs.io answers over either, for IPv6-only visitors.
    let g;
    try { g = await getJSON('https://ipv4.geojs.io/v1/ip/geo.json', 3000); }
    catch (e) { g = await getJSON('https://get.geojs.io/v1/ip/geo.json', 4000); }
    const lat = parseFloat(g.latitude), lon = parseFloat(g.longitude);
    if (!isFinite(lat) || !isFinite(lon)) throw new Error('no coordinates');
    const loc = {
      city: clean(g.city, 22),   // no city means only the country is known: not precise enough
      cc: clean(g.country_code, 2).toUpperCase(),
      tz: clean(g.timezone, 40),
      lat: +lat.toFixed(2), lon: +lon.toFixed(2)    // city-level is all IP location gives anyway
    };
    if (!loc.city) throw new Error('no city');
    store.loc = loc; store.locTs = Date.now();
    return loc;
  }

  // US: latest observation from the nearest NWS stations
  async function nwsWeather(loc) {
    if (!loc.stations) {
      const pt = await getJSON(`https://api.weather.gov/points/${loc.lat},${loc.lon}`);
      const list = await getJSON(pt.properties.observationStations);
      loc.stations = (list.features || []).slice(0, 3).map(f => f.properties.stationIdentifier).filter(Boolean);
      if (!loc.stations.length) throw new Error('no stations');
    }
    const usable = (f) => { const p = f && f.properties; return p && p.temperature && typeof p.temperature.value === 'number' ? p : null; };
    // Some stations send no text description; the icon code still says what it's like
    const NWS_ICON = { skc: ['Sunny', 'Clear'], few: ['Mostly Sunny', 'Mostly Clear'], sct: ['Partly Cloudy'], bkn: ['Mostly Cloudy'], ovc: ['Overcast'],
      rain: ['Rain'], rain_showers: ['Showers'], rain_showers_hi: ['Showers'], tsra: ['Thunderstorms'], tsra_sct: ['Thunderstorms'], tsra_hi: ['Thunderstorms'],
      snow: ['Snow'], rain_snow: ['Rain and Snow'], sleet: ['Sleet'], fzra: ['Freezing Rain'], fog: ['Fog'], haze: ['Haze'], smoke: ['Smoke'], wind_skc: ['Sunny', 'Clear'],
      wind_few: ['Mostly Sunny', 'Mostly Clear'], wind_sct: ['Partly Cloudy'], wind_bkn: ['Mostly Cloudy'], wind_ovc: ['Overcast'] };
    const fromIcon = (icon, night) => { const m = /\/(day|night)\/([a-z_]+)/.exec(icon); const t = m && NWS_ICON[m[2]]; return t ? t[night && t[1] ? 1 : 0] : ''; };
    let fallback = null;
    for (const id of loc.stations) {
      const base = `https://api.weather.gov/stations/${encodeURIComponent(id)}/observations`;
      let p = null;
      try { p = usable(await getJSON(base + '/latest')); } catch (e) {}
      // The newest report can arrive before its temperature has cleared quality control
      if (!p) { try { p = ((await getJSON(base + '?limit=6')).features || []).map(usable).find(Boolean) || null; } catch (e) {} }
      if (!p) continue;
      const t = p.temperature;
      const f = /degF/i.test(String(t.unitCode || '')) ? t.value : t.value * 9 / 5 + 32;
      const icon = String(p.icon || '');
      const night = /\/night\//.test(icon) ? true : /\/day\//.test(icon) ? false : (h => h < 6 || h >= 18)(hourIn(loc.tz || 'America/Chicago'));
      const desc = clean(p.textDescription, 28) || fromIcon(icon, night);
      const w = { temp: Math.round(f), unit: 'F', desc: desc || 'Current conditions', night, descKnown: !!desc };
      if (desc) return w;
      fallback = fallback || w;   // a temperature without conditions: try the next station first
    }
    if (fallback) return fallback;
    throw new Error('no usable observation');
  }

  // Elsewhere: MET Norway's forecast for the current hour
  const MET_TEXT = { clearsky: ['Sunny', 'Clear'], fair: ['Mostly Sunny', 'Mostly Clear'], partlycloudy: ['Partly Cloudy'], cloudy: ['Cloudy'], fog: ['Fog'] };
  function metDescription(code) {
    const night = /_night|_polartwilight/.test(code);
    const base = code.replace(/_(day|night|polartwilight)$/, '');
    if (MET_TEXT[base]) { const t = MET_TEXT[base]; return { desc: t[night && t[1] ? 1 : 0], night }; }
    const amount = /^light/.test(base) ? 'Light ' : /^heavy/.test(base) ? 'Heavy ' : '';
    let desc;
    if (/thunder/.test(base)) desc = 'Thunderstorms';
    else if (/sleet/.test(base)) desc = amount + 'Sleet';
    else if (/snow/.test(base)) desc = amount + (/showers/.test(base) ? 'Snow Showers' : 'Snow');
    else if (/rain/.test(base)) desc = /showers/.test(base) ? amount + 'Showers' : amount + 'Rain';
    else desc = 'Current conditions';
    return { desc, night };
  }
  async function metWeather(loc) {
    const d = await getJSON(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${loc.lat}&lon=${loc.lon}`);
    const now = Date.now() - 3600 * 1000;
    const step = (d.properties.timeseries || []).find(s => Date.parse(s.time) >= now);
    const c = step && step.data.instant.details.air_temperature;
    if (typeof c !== 'number') throw new Error('no temperature');
    const sym = (step.data.next_1_hours || step.data.next_6_hours || {}).summary;
    const m = metDescription(String(sym && sym.symbol_code || ''));
    if (!sym) { const h = hourIn(loc.tz); m.night = h < 6 || h >= 18; }
    const f = loc.cc === 'US';   // °F only where it's the everyday unit
    return { temp: Math.round(f ? c * 9 / 5 + 32 : c), unit: f ? 'F' : 'C', desc: m.desc, night: m.night };
  }

  let hasWeather = false;
  // located: the city came from the visitor's IP address (shows the location arrow, as iOS does);
  // false for the Nashville fallback
  function showWeather(city, w, located) {
    const cityEl = document.querySelector('#wgWeather .wg-w-city');
    cityEl.textContent = '';
    const name = document.createElement('span');
    name.className = 'wg-w-city-name';
    name.textContent = city;
    cityEl.appendChild(name);
    if (located) cityEl.insertAdjacentHTML('beforeend', '<svg class="wg-w-loc" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 3.1a.6.6 0 0 1 .5.8l-7.2 16.6a.6.6 0 0 1-1.1-.1l-1.9-6.6-6.6-1.9a.6.6 0 0 1-.1-1.1l16.6-7.2a.6.6 0 0 1 .3-.1Z"/></svg>');
    $('wgTemp').textContent = w.temp + '°';
    $('wgCond').textContent = w.desc;
    $('wgWIcon').innerHTML = ICONS[iconFor(w.desc, w.night)];
    $('wgWeather').setAttribute('aria-label', `${city} weather: ${w.temp} degrees ${w.unit === 'C' ? 'Celsius' : 'Fahrenheit'}, ${w.desc}`);
    hasWeather = true;
  }
  async function loadWeather() {
    const store = readStore();
    if (store.wx && Date.now() - store.wxTs < WX_TTL && store.wxCity) { showWeather(store.wxCity, store.wx, !!store.wxLocated); return; }
    let city, w, located = false;
    try {
      const loc = await getLocation(store);
      if (loc.cc === 'US') {
        try { w = await nwsWeather(loc); } catch (e) {}
        // No station nearby reported conditions (or none answered): MET Norway covers the US too
        if (!w || !w.descKnown) { try { w = await metWeather(loc); } catch (e) { if (!w) throw e; } }
      } else w = await metWeather(loc);
      city = loc.city; located = true;
    } catch (e) {
      // Fall back to Nashville
      w = null; located = false;
      try { w = await nwsWeather({ ...NASHVILLE }); city = NASHVILLE.city; } catch (e2) {}
    }
    if (w) {
      showWeather(city, w, located);
      store.wx = w; store.wxCity = city; store.wxLocated = located; store.wxTs = Date.now();
      writeStore(store);
    } else if (!hasWeather) {   // keep the last good reading on a failed refresh
      $('wgTemp').textContent = '--°';
      $('wgCond').textContent = 'Weather unavailable';
      $('wgWIcon').innerHTML = ICONS.cloud;
    }
  }
  $('wgWIcon').innerHTML = ICONS.cloud;
  loadWeather();
  setInterval(loadWeather, 15 * 60 * 1000);

  // ----- To-do: tick it and open Vincent's Substack in the laptop's browser
  const todo = $('wgTodo');
  function completeTodo() {
    $('wgTodoCheck').setAttribute('aria-checked', 'true');
    $('wgTodoCount').textContent = '0';
    todo.classList.add('done');
    if (typeof window.vpvOpenInBrowser === 'function') window.vpvOpenInBrowser('https://vpvg.substack.com/subscribe', 'vpvg.substack.com');
  }
  todo.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); completeTodo(); } });

  // ----- Latest Post: the newest post on Vincent's Substack. Substack's feed has no CORS headers,
  // so the browser reads it through rss2json (free, no key, CORS for vpvg.com, cached ~1 hour).
  // posts.json (written by scripts/update-posts.mjs) is shown first and kept if rss2json fails,
  // and its self-hosted cover is used while it is still the newest post. Click opens the post in
  // the laptop's browser.
  const news = $('wgNews');
  let newsUrl = 'https://vpvg.substack.com/';
  const POST_RE = /^https:\/\/vpvg\.substack\.com\/p\/[\w-]+$/;
  function openNews() {
    if (typeof window.vpvOpenInBrowser === 'function') window.vpvOpenInBrowser(newsUrl, 'vpvg.substack.com');
  }
  function showNews(title, url, img) {
    newsUrl = url;
    $('wgNewsTitle').textContent = title;
    news.setAttribute('aria-label', 'Latest post on Vincent\'s Substack: ' + title);
    const el = $('wgNewsImg');
    if (img) { if (el.getAttribute('src') !== img) el.src = img; el.hidden = false; }
    else { el.removeAttribute('src'); el.hidden = true; }
  }
  if (news) {
    news.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openNews(); } });
    const RSS = 'https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent('https://vpvg.substack.com/feed');
    const local = fetch('/posts.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).then(d => {
      const p = d && d.latest;
      if (!p || typeof p.title !== 'string' || !POST_RE.test(p.url || '')) return null;
      const img = typeof p.image === 'string' && /^\/news-cover\.webp(\?v=\w+)?$/.test(p.image) ? p.image : null;
      showNews(p.title, p.url, img);
      return { url: p.url, img };
    }).catch(() => null);
    const remote = getJSON(RSS, 6000).then(d => {
      const it = d && d.status === 'ok' && Array.isArray(d.items) ? d.items[0] : null;
      if (!it || typeof it.title !== 'string' || !it.title.trim()) return null;
      const url = String(it.link || '').replace(/\/$/, '');
      return POST_RE.test(url) ? { title: it.title.trim(), url, cover: (it.enclosure && it.enclosure.link) || it.thumbnail || '' } : null;
    }).catch(() => null);
    Promise.all([local, remote]).then(([l, r]) => {
      if (r) {
        let img = null;
        if (l && l.url === r.url) img = l.img;   // same post: keep the self-hosted thumbnail
        else if (/^https:\/\//.test(r.cover)) img = 'https://substackcdn.com/image/fetch/w_240,h_240,c_fill,f_webp,q_80/' + encodeURIComponent(r.cover);
        showNews(r.title, r.url, img);
      } else if (!l) $('wgNewsTitle').textContent = 'Business, tech, and policy news for service businesses.';
    });
  }

  // ----- Layout: macOS-style snap grid, pinned to either edge
  // Widgets snap to an 80px grid (68px cells, 12px gaps) counted from the LEFT edge or from the
  // RIGHT edge of the screen, like macOS. A right-pinned widget stays flush with the right edge
  // whatever the screen width. Each widget keeps its side, column (counted from that side) and row.
  const CELL = 68, GAP = 12, PITCH = CELL + GAP;
  const SPANS   = { wgDate: [2, 2], wgWeather: [2, 2], wgClocks: [4, 2], wgTodo: [4, 2], wgNews: [4, 2] };
  // Default: to-do top-left with the latest post under it (QR and cover line up); weather and date top-right with the
  // world clock under them
  const DEFAULT = { wgTodo: ['left', 0, 0], wgNews: ['left', 0, 2], wgWeather: ['right', 2, 0], wgDate: ['right', 0, 0], wgClocks: ['right', 0, 2] };
  const STACK_W = 4 * PITCH - GAP, NEED_H = 4 * PITCH - GAP;   // one side's widest/tallest default stack
  const DOCK_RESERVE = 88;
  const WIDGET_SIZE = 0.88;   // widgets drawn a little under full size
  const STORE = 'vpvg.widgets.v2';
  const px = (n) => n * PITCH;
  const span = (n) => n * PITCH - GAP;
  const items = Object.keys(SPANS).map(id => ({ id, el: $(id), w: SPANS[id][0], h: SPANS[id][1], side: DEFAULT[id][0], c: DEFAULT[id][1], r: DEFAULT[id][2] })).filter(it => it.el);
  // Remembered arrangement for this visitor (a convenience only; the default is used without it)
  try {
    const saved = JSON.parse(localStorage.getItem(STORE) || 'null');
    if (saved) items.forEach(it => { const v = saved[it.id];
      if (Array.isArray(v) && (v[0] === 'left' || v[0] === 'right') && Number.isInteger(v[1]) && Number.isInteger(v[2])) { it.side = v[0]; it.c = v[1]; it.r = v[2]; } });
  } catch (e) {}
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(Object.fromEntries(items.map(it => [it.id, [it.side, it.c, it.r]])))); } catch (e) {} };

  const slot = document.createElement('div');
  slot.className = 'wg-slot';
  slot.setAttribute('aria-hidden', 'true');
  stack.prepend(slot);

  let scale = 1, cols = 8, rows = 4, boardW = 2 * STACK_W + GAP;
  const xOf = (side, c, w) => side === 'right' ? boardW - px(c) - span(w) : px(c);
  const rectOf = (it, side = it.side, c = it.c, r = it.r) => ({ x: xOf(side, c, it.w), y: px(r), w: span(it.w), h: span(it.h) });
  const hit = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
  function place(it) {
    const r = rectOf(it);
    Object.assign(it.el.style, { left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h + 'px' });
  }
  // What a widget must not land on: the given widgets
  function blockers(others) { return others.filter(o => !o.el.hidden).map(o => rectOf(o)); }
  function fits(it, side, c, r, rects) {
    if (c < 0 || r < 0 || c + it.w > cols || r + it.h > rows) return false;
    const me = rectOf(it, side, c, r);
    return !rects.some(b => hit(me, b));
  }
  // Nearest free spot (on either edge's grid) to a point in board px
  function nearestFree(it, x, y, rects) {
    let best = null, bestD = Infinity;
    for (const side of ['left', 'right']) {
      for (let rr = 0; rr <= rows - it.h; rr++) for (let cc = 0; cc <= cols - it.w; cc++) {
        const d = (xOf(side, cc, it.w) - x) ** 2 + (px(rr) - y) ** 2;
        if (d < bestD && fits(it, side, cc, rr, rects)) { best = [side, cc, rr]; bestD = d; }
      }
    }
    return best;
  }

  // Scale to the screen, size the board to the whole area above the dock, and move anything
  // that no longer fits to the nearest free spot.
  function fit() {
    const sw = surface.clientWidth, sh = surface.clientHeight;
    if (!sw || !sh) return;
    scale = Math.max(0.45, WIDGET_SIZE * Math.min(1, (sh - 14 - DOCK_RESERVE) / NEED_H, (sw * 0.36) / STACK_W));
    stack.style.setProperty('--ws', scale.toFixed(3));
    const W = Math.max(2 * STACK_W + GAP, (sw - 28) / scale), H = Math.max(NEED_H, (sh - 14 - DOCK_RESERVE) / scale);
    boardW = W;
    stack.style.width = W + 'px';
    stack.style.height = H + 'px';
    cols = Math.max(8, Math.floor((W + GAP) / PITCH + 1e-6));
    rows = Math.max(4, Math.floor((H + GAP) / PITCH + 1e-6));
    if (drag && drag.moved) return;  // never reshuffle under a held widget
    // Widgets that still fit where they are keep their spot; only the others move
    const placed = [], homeless = [];
    items.forEach(it => (fits(it, it.side, it.c, it.r, blockers(placed)) ? placed : homeless).push(it));
    homeless.forEach(it => {
      const cur = rectOf(it);
      const spot = nearestFree(it, cur.x, Math.min(cur.y, px(rows) - GAP - span(it.h)), blockers(placed));
      // A widget with no room left on a small screen is hidden rather than drawn over another
      it.el.hidden = !spot;
      if (spot) { [it.side, it.c, it.r] = spot; placed.push(it); }
    });
    placed.forEach(it => { it.el.hidden = false; });
    items.forEach(place);
    stack.classList.add('is-placed');
  }

  // ----- Drag one widget at a time; a press that never moves is a click
  let drag = null;
  items.forEach(it => {
    it.el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      const r = rectOf(it);
      drag = { it, x: e.clientX, y: e.clientY, x0: r.x, y0: r.y, moved: false, rects: null, target: [it.side, it.c, it.r] };
      e.preventDefault();
    });
  });
  document.addEventListener('pointermove', (e) => {
    if (!drag) return;
    if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 5) return;
    const it = drag.it;
    if (!drag.moved) {
      drag.moved = true;
      drag.rects = blockers(items.filter(o => o !== it));
      it.el.classList.remove('settling');
      it.el.classList.add('dragging');
      stack.classList.add('arranging');
      document.body.style.cursor = 'grabbing';
      Object.assign(slot.style, { left: drag.x0 + 'px', top: drag.y0 + 'px', width: span(it.w) + 'px', height: span(it.h) + 'px' });
      slot.classList.add('show');
    }
    // Follow the pointer, kept on the board
    const maxX = boardW - span(it.w), maxY = px(rows) - GAP - span(it.h);
    const x = Math.max(0, Math.min(maxX, drag.x0 + (e.clientX - drag.x) / scale));
    const y = Math.max(0, Math.min(maxY, drag.y0 + (e.clientY - drag.y) / scale));
    it.el.style.left = x + 'px';
    it.el.style.top = y + 'px';
    // The outline marks the nearest free spot; near the right edge it pins to the right
    const spot = nearestFree(it, x, y, drag.rects);
    if (spot) {
      drag.target = spot;
      const r = rectOf(it, ...spot);
      slot.style.left = r.x + 'px';
      slot.style.top = r.y + 'px';
    }
  });
  function endDrag(e) {
    if (!drag) return;
    const { it, moved, target } = drag;
    drag = null;
    if (!moved) {
      if (e.type === 'pointerup' && it.id === 'wgTodo') completeTodo();
      if (e.type === 'pointerup' && it.id === 'wgNews') openNews();
      return;
    }
    document.body.style.cursor = '';
    [it.side, it.c, it.r] = target;
    it.el.classList.remove('dragging');
    it.el.classList.add('settling');
    place(it);  // eases into the outlined spot
    slot.classList.remove('show');
    stack.classList.remove('arranging');
    setTimeout(() => it.el.classList.remove('settling'), 340);
    save();
  }
  document.addEventListener('pointerup', endDrag);
  document.addEventListener('pointercancel', endDrag);

  if (typeof ResizeObserver === 'function') new ResizeObserver(fit).observe(surface);
  window.addEventListener('resize', fit);
  fit();
})();

// Copyright year follows the visitor's clock
const fillYears = (root = document) => { const y = String(new Date().getFullYear()); root.querySelectorAll('[data-year]').forEach(el => { if (el.textContent !== y) el.textContent = y; }); };
fillYears();
new MutationObserver(() => fillYears()).observe(document.body, { childList: true, subtree: true });

// ============================================================
// FOOTER STATUS — status.vpvg.com summary (incident.io widget API, no auth)
// ============================================================
(function initSiteStatus() {
  const link = document.getElementById('siteStatus');
  const text = document.getElementById('siteStatusText');
  if (!link || !text) return;
  const API = 'https://status.vpvg.com/api/v1/summary';
  const RANK = { degraded_performance: 1, partial_outage: 2, full_outage: 3 };
  const menuLink = document.getElementById('avatarStatus');
  const menuText = document.getElementById('avatarStatusText');
  const set = (state, label, href) => {
    // Only ever link to the status page itself
    const url = href && /^https:\/\/status\.vpvg\.com\//.test(href) ? href : 'https://status.vpvg.com/';
    link.dataset.status = state; text.textContent = label; link.href = url;
    const short = state === 'unknown' ? 'status.vpvg.com' : label.replace(/\.$/, '');
    if (menuLink && menuText) { menuLink.dataset.status = state; menuText.textContent = short; menuLink.href = url; }
    // Anything else showing status (the About window) reads this and updates in place
    window.__vpvStatus = { state, label: short, url };
    document.querySelectorAll('[data-status-sync]').forEach(el => { el.dataset.status = state; el.href = url; const t = el.querySelector('.status-sync-text'); if (t) t.textContent = short; });
  };
  async function check() {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 8000);
    try {
      const r = await fetch(API, { signal: ctl.signal, cache: 'no-store' });
      if (!r.ok) throw new Error('status ' + r.status);
      const s = await r.json();
      const incidents = Array.isArray(s.ongoing_incidents) ? s.ongoing_incidents : [];
      const worst = incidents.reduce((m, i) => Math.max(m, RANK[i && i.current_worst_impact] || 1), 0);
      const lead = incidents.slice().sort((a, b) => (RANK[b.current_worst_impact] || 1) - (RANK[a.current_worst_impact] || 1))[0];
      const maint = Array.isArray(s.in_progress_maintenances) ? s.in_progress_maintenances : [];
      if (worst === 3) set('major', 'Major outage', lead && lead.url);
      else if (worst === 2) set('partial', 'Partial outage', lead && lead.url);
      else if (worst === 1) set('degraded', 'Degraded performance', lead && lead.url);
      else if (maint.length) set('maintenance', 'Maintenance in progress', maint[0] && maint[0].url);
      else set('normal', 'All systems normal', s.page_url);
    } catch (e) {
      // Leave the neutral "System status" link rather than claim anything we couldn't check
      if (link.dataset.status === 'unknown') set('unknown', 'System status');
    } finally { clearTimeout(t); }
  }
  check();
  setInterval(check, 2 * 60 * 1000);
})();

// ============================================================
// APPLE MENU — click opens About app
// ============================================================
document.getElementById('appleMenu').addEventListener('click', () => {
  const icon = document.querySelector('.dock-icon[data-app="about"]');
  if (icon) openDesktopApp('about', icon);
});

// ============================================================
// WELCOME TOUR
// ============================================================
const tourSteps = [
  { target: ['.dock-bg', '.dock'], one: true, pad: 9, title: 'This is the Dock.', body: 'Launch an app to learn about our brands, teams, and tools.', pos: 'top' },
  { target: ['#spotlightTrigger'], title: 'Search with Spotlight.', body: 'Press ⌘K or click here to find any brand or command.', pos: 'bottom' },
  { target: ['#wgTodo', '#wgNews'], title: "Vincent's Substack.", body: 'Read the latest post here, or scan the code to subscribe on your phone.', pos: 'right' }
];
const tourScreen = document.querySelector('.desktop-view .screen');
const tourOverlay = document.getElementById('tourOverlay');
// The overlay sits on the whole screen (not just the desktop under the menu bar), so menu bar
// items such as Spotlight can be highlighted too
if (tourScreen && tourOverlay) tourScreen.appendChild(tourOverlay);
let tourIdx = 0, tourMode = null;   // 'click' (Next/Skip buttons) or 'scroll' (follows the scroll intro)
// The area to highlight: the target, or the to-do and latest post together while they're stacked
function tourRect(step) {
  const rs = step.target.map(s => document.querySelector(s)).filter(el => el && !el.hidden && el.offsetParent).map(el => el.getBoundingClientRect()).filter(r => r.width && r.height);
  if (!rs.length) return null;
  if (step.one) return rs[0];   // the first of the targets that is showing (the dock's backdrop, else the dock)
  if (rs.length === 2 && Math.abs(rs[0].left - rs[1].left) < 2 && Math.abs(rs[1].top - rs[0].bottom) < 40) {
    return { left: rs[0].left, top: Math.min(rs[0].top, rs[1].top), right: Math.max(rs[0].right, rs[1].right), bottom: Math.max(rs[0].bottom, rs[1].bottom) };
  }
  return rs[rs.length - 1];
}
function startTour() {
  tourIdx = 0; tourMode = 'click';
  showTourStep();
}
function showTourStep() {
  const step = tourSteps[tourIdx];
  if (!step) { endTour(); return; }
  const rect = tourRect(step);
  if (!rect) { if (tourMode === 'click') { tourIdx++; showTourStep(); } else endTour(); return; }
  tourOverlay.classList.add('active');
  tourOverlay.classList.toggle('is-scroll', tourMode === 'scroll');
  const sRect = tourScreen.getBoundingClientRect();
  const k = tourScreen.clientWidth / sRect.width;   // screen px per window px (the laptop can be scaled a hair)
  const highlight = document.getElementById('tourHighlight');
  const tooltip = document.getElementById('tourTooltip');
  const L = (rect.left - sRect.left) * k, T = (rect.top - sRect.top) * k, R = (rect.right - sRect.left) * k, B = (rect.bottom - sRect.top) * k;
  const pad = step.pad || 4;   // the dock's glass rim reaches past its box
  // Kept on the screen: a target at the very edge (the Spotlight icon in the menu bar) is not clipped
  const SW = tourScreen.clientWidth, SH = tourScreen.clientHeight;
  const hL = Math.max(1, L - pad), hT = Math.max(1, T - pad);
  const hR = Math.min(SW - 1, R + pad), hB = Math.min(SH - 1, B + pad);
  highlight.style.left = hL + 'px';
  highlight.style.top = hT + 'px';
  highlight.style.width = (hR - hL) + 'px';
  highlight.style.height = (hB - hT) + 'px';
  const last = tourIdx === tourSteps.length - 1;
  tooltip.innerHTML = `
    <h3>${step.title}</h3>
    <p>${step.body}</p>
    <div class="tour-footer">
      <div class="tour-step">${tourIdx + 1} of ${tourSteps.length}</div>
      <div class="tour-actions">
        <button class="tour-btn" id="tourSkip">Skip</button>
        <button class="tour-btn primary" id="tourNext">${last ? 'Done' : 'Next'}</button>
      </div>
    </div>
  `;
  // Beside the target, kept on the screen
  const W = tourScreen.clientWidth, H = tourScreen.clientHeight, tw = tooltip.offsetWidth, th = tooltip.offsetHeight;
  let tLeft = L, tTop = B + 14;
  if (step.pos === 'top') { tLeft = (L + R) / 2 - tw / 2; tTop = T - th - 14; }
  if (step.pos === 'right') { tLeft = R + 14; tTop = T; }
  if (step.pos === 'bottom') { tLeft = Math.min(L, R - tw + 40); }
  tooltip.style.left = Math.max(12, Math.min(W - tw - 12, tLeft)) + 'px';
  tooltip.style.top = Math.max(32, Math.min(H - th - 12, tTop)) + 'px';
  document.getElementById('tourSkip').addEventListener('click', () => {
    if (tourMode === 'scroll') { scrollTourOff = true; endTour(); if (window.vpvIntroSkipTour) window.vpvIntroSkipTour(); }
    else endTour();
  });
  const next = document.getElementById('tourNext');
  if (next) next.addEventListener('click', () => {
    // Scroll tour: Next scrolls on to the next stretch (scrolling still works too); Done goes on to "try it"
    // Scroll tour: the page is held while the tour shows, so Next moves it on (and scrolls the page to
    // match); Done goes on to "try it" and retires the scroll tour for the visit
    if (tourMode === 'scroll' && window.vpvIntroTourStep) {
      const nextIdx = tourIdx + 1;
      if (nextIdx >= tourSteps.length) { scrollTourOff = true; endTour(); }
      else { tourIdx = nextIdx; showTourStep(); }
      window.vpvIntroTourStep(nextIdx);
      return;
    }
    tourIdx++; showTourStep();
  });
}
function endTour() {
  tourOverlay.classList.remove('active', 'is-scroll');
  tourMode = null;
}
// Scroll intro (index.html): once the laptop has landed and is pinned, scrolling into the tour shows its
// first step and holds the page there; Next and Skip move it on. Finishing or skipping it, using the
// laptop, or opening an app ends it for the rest of the visit.
let scrollTourOff = false;
function laptopBusy() {
  const showing = (el) => el && el.classList.contains('open') && !el.classList.contains('minimized');
  return windowManager.windows.length > 0 || showing(document.getElementById('browserWindow')) || showing(document.getElementById('substackWindow'));
}
function syncScrollTour() {
  const s = window.vpvIntro;
  if (tourMode === 'click') return;   // a tour started from the Help menu runs on its own
  if (!s || s.phase !== 'tour' || scrollTourOff || laptopBusy()) { if (tourMode === 'scroll') endTour(); return; }
  if (tourMode === 'scroll') return;   // once it shows, only Next / Skip move the tour on
  tourMode = 'scroll'; tourIdx = s.step;
  showTourStep();
}
// While the scroll tour shows, wheel, touch and keyboard scrolling are held: the visitor clicks Next or
// Skip to go on. Scrolling the page from script (Next, Skip, the menus) still works.
(function holdScrollDuringTour() {
  const held = () => tourMode === 'scroll';
  const KEYS = new Set([' ', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'Home', 'End']);
  window.addEventListener('wheel', (e) => { if (held()) e.preventDefault(); }, { passive: false });
  window.addEventListener('touchmove', (e) => { if (held()) e.preventDefault(); }, { passive: false });
  window.addEventListener('keydown', (e) => {
    if (!held() || !KEYS.has(e.key)) return;
    if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) return;
    e.preventDefault();
  });
})();
document.addEventListener('vpv-intro', syncScrollTour);
if (tourScreen) tourScreen.addEventListener('pointerdown', (e) => {
  if (tourMode === 'scroll' && !e.target.closest('#tourTooltip')) { scrollTourOff = true; endTour(); }
}, true);
window.addEventListener('resize', () => { if (tourMode) showTourStep(); });
syncScrollTour();


// ============================================================
// MOBILE
// ============================================================
const mobileGrid = document.getElementById('mobileGrid');
const mobileWindow = document.getElementById('mobileWindow');
const mobileWindowHead = document.getElementById('mobileWindowHead');
const mobileWindowBody = document.getElementById('mobileWindowBody');
const mobileView = document.getElementById('mobileView');

// Build mobile grid — all apps (brands + utilities, minus dock-only)
const mobileAppOrder = ['future', 'dream', 'roofcloud', 'gutcheck', 'tripbingo', 'headache', 'hire', 'files', 'messages', 'terminal', 'about'];
if (mobileGrid) {
  mobileAppOrder.forEach(key => {
    const b = allApps[key];
    const app = document.createElement('div');
    app.className = 'mobile-app';
    app.dataset.app = key;
    app.innerHTML = `
      <div class="mobile-icon ${b.gradient}">${b.icon}${b.badge ? `<div class="mobile-badge">${b.badge}</div>` : ''}</div>
      <div class="mobile-label">${b.name}</div>
    `;
    app.addEventListener('click', () => openMobileApp(key, app.querySelector('.mobile-icon')));
    mobileGrid.appendChild(app);
  });
}

let mobileHistory = [];

function openMobileApp(key, iconEl) {
  const b = allApps[key];
  if (!b) return;
  mobileHistory.push({ key, time: Date.now() });
  const iconRect = iconEl.getBoundingClientRect();
  const cx = iconRect.left + iconRect.width / 2;
  const cy = iconRect.top + iconRect.height / 2;
  const vx = (cx / window.innerWidth) * 100;
  const vy = (cy / window.innerHeight) * 100;
  mobileWindow.style.transformOrigin = `${vx}% ${vy}%`;
  
  const isUtility = utilities[key];
  if (isUtility) {
    mobileWindowHead.className = `mobile-window-head ${b.gradient}`;
    mobileWindowHead.innerHTML = `
      <button class="mobile-window-close" aria-label="Close">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 3 L11 11 M11 3 L3 11" stroke-linecap="round"/></svg>
      </button>
      ${key === 'files' ? `<button type="button" class="mobile-window-share" data-files-share aria-label="Share this page"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12"/><path d="m7.5 7.5 4.5-4.5 4.5 4.5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg></button>` : ''}
      <div class="app-hero-top">
        <div class="app-icon-chip">${b.icon}</div>
        <div class="app-hero-text">
          <div class="app-hero-name">${b.name}</div>
          <div class="app-hero-tagline">${b.tagline}</div>
        </div>
      </div>
    `;
    mobileWindowBody.scrollTop = 0;
    mobileWindowBody.innerHTML = utilityRenderers[key]();
  } else {
    mobileWindowHead.className = `mobile-window-head ${b.gradient}`;
    mobileWindowHead.innerHTML = `
      <button class="mobile-window-close" aria-label="Close">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 3 L11 11 M11 3 L3 11" stroke-linecap="round"/></svg>
      </button>
      <div class="app-hero-top">
        <div class="app-icon-chip">${b.icon}</div>
        <div class="app-hero-text">
          <div class="app-hero-name">${b.name}</div>
          <div class="app-hero-tagline">${b.tagline}</div>
        </div>
      </div>
      ${b.linkActive ? `<div class="mobile-site-row">${siteButton(b)}</div>` : ''}
    `;
    mobileWindowBody.scrollTop = 0;
    mobileWindowBody.innerHTML = appLead(b) + bodyRenderers[key](b);
  }
  mobileWindowHead.querySelector('.mobile-window-close').addEventListener('click', closeMobileApp);
  requestAnimationFrame(() => {
    mobileView.classList.add('app-open');
    mobileWindow.classList.add('open');
    document.documentElement.classList.add('sheet-open');
    setTimeout(() => { if (initializers[key]) initializers[key](mobileWindowBody); }, 150);
  });
}

function closeMobileApp() {
  mobileWindow.classList.remove('open');
  mobileView.classList.remove('app-open');
  document.documentElement.classList.remove('sheet-open');
}

// Swipe-down to close from top of app
if (mobileWindow) {
  let startY = 0, currentY = 0, dragging = false, swipeFromHead = false;
  mobileWindow.addEventListener('touchstart', (e) => {
    const target = e.target;
    swipeFromHead = !!target.closest('.mobile-window-head');
    if (!swipeFromHead && mobileWindowBody.scrollTop > 0) return;
    startY = e.touches[0].clientY;
    currentY = startY;
    dragging = true;
  });
  mobileWindow.addEventListener('touchmove', (e) => {
    if (!dragging) return;
    currentY = e.touches[0].clientY;
    const delta = currentY - startY;
    if (delta > 0) {
      mobileWindow.style.transform = `translateY(${delta * 0.5}px) scale(${1 - delta * 0.0005})`;
      mobileWindow.style.transition = 'none';
    }
  });
  mobileWindow.addEventListener('touchend', () => {
    if (!dragging) return;
    dragging = false;
    mobileWindow.style.transition = '';
    mobileWindow.style.transform = '';
    if (currentY - startY > 100) closeMobileApp();
  });
}

// MOBILE CONTROL CENTER swipe down
const mccPanel = document.getElementById('mobileCcPanel');
const mccBackdrop = document.getElementById('mobileCcBackdrop');
function openMobileCc() { mccPanel.classList.add('open'); mccBackdrop.classList.add('open'); }
function closeMobileCc() { mccPanel.classList.remove('open'); mccBackdrop.classList.remove('open'); }
mccBackdrop.addEventListener('click', closeMobileCc);
document.getElementById('mccDark').addEventListener('click', toggleTheme);
document.getElementById('mccSpotlight').addEventListener('click', () => { closeMobileCc(); /* no mobile spotlight for now */ });

// Control Center opens from the status row at the top of the phone card.
// (The old swipe-down-from-the-top-edge gesture is gone: on a scrolling page it fired
// whenever someone simply scrolled.)
if (mobileView) {
  const statusRow = document.querySelector('.mobile-statusbar');
  statusRow.addEventListener('click', openMobileCc);
  statusRow.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openMobileCc(); } });
}

// MOBILE APP SWITCHER — swipe up from bottom
const mobileSwitcher = document.getElementById('mobileSwitcher');
const switcherTrack = document.getElementById('switcherTrack');
function openAppSwitcher() {
  if (mobileHistory.length === 0) return;
  switcherTrack.innerHTML = '';
  const seen = new Set();
  const recents = mobileHistory.slice().reverse().filter(h => {
    if (seen.has(h.key)) return false;
    seen.add(h.key);
    return true;
  }).slice(0, 5);
  recents.forEach(h => {
    const b = allApps[h.key];
    const wrapper = document.createElement('div');
    wrapper.className = 'switcher-card-wrapper';
    const card = document.createElement('div');
    card.className = 'switcher-card';
    card.innerHTML = `
      <div class="switcher-card-head ${b.gradient}">
        <h3>${b.name}</h3>
        <p>${b.tagline}</p>
      </div>
      <div class="switcher-card-body">${b.desc.slice(0, 100)}...</div>
    `;
    const close = document.createElement('button');
    close.className = 'switcher-close';
    close.textContent = '✕';
    close.addEventListener('click', (e) => {
      e.stopPropagation();
      mobileHistory = mobileHistory.filter(x => x.key !== h.key);
      wrapper.remove();
      if (switcherTrack.children.length === 0) closeAppSwitcher();
    });
    card.addEventListener('click', () => {
      closeAppSwitcher();
      const iconEl = document.querySelector(`.mobile-app[data-app="${h.key}"] .mobile-icon`);
      if (iconEl) openMobileApp(h.key, iconEl);
    });
    wrapper.appendChild(card);
    wrapper.appendChild(close);
    switcherTrack.appendChild(wrapper);
  });
  mobileSwitcher.classList.add('open');
}
function closeAppSwitcher() { mobileSwitcher.classList.remove('open'); }

// Swipe up on home indicator / bottom edge opens switcher
if (mobileView) {
  let swipeUpStartY = 0, swipeUpTracking = false;
  mobileView.addEventListener('touchstart', (e) => {
    const touch = e.touches[0];
    // Only inside an open app sheet. On the home card this gesture is just page scrolling.
    if (touch.clientY > window.innerHeight - 30 && mobileWindow.classList.contains('open')) {
      swipeUpStartY = touch.clientY;
      swipeUpTracking = true;
    }
  });
  mobileView.addEventListener('touchmove', (e) => {
    if (!swipeUpTracking) return;
    const touch = e.touches[0];
    if (swipeUpStartY - touch.clientY > 60) {
      if (mobileWindow.classList.contains('open')) {
        // swipe up from inside an app → close it (iOS gesture)
        closeMobileApp();
      } else if (mobileHistory.length > 0) {
        openAppSwitcher();
      }
      swipeUpTracking = false;
    }
  });
  mobileView.addEventListener('touchend', () => { swipeUpTracking = false; });
  
  // Tap on home indicator as fallback
  document.getElementById('mobileHomeIndicator').addEventListener('click', () => {
    if (mobileWindow.classList.contains('open')) {
      closeMobileApp();
    } else if (mobileHistory.length > 0) {
      openAppSwitcher();
    }
  });
  
  // Tap on switcher backdrop closes it
  mobileSwitcher.addEventListener('click', (e) => { if (e.target === mobileSwitcher) closeAppSwitcher(); });
}


// ============================================================
// GLOBAL KEYBOARD
// ============================================================
document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (spotlightOverlay.classList.contains('open')) closeSpotlight();
    else openSpotlight();
    return;
  }
  if (e.key === 'F3' || ((e.metaKey || e.ctrlKey) && e.key === 'ArrowUp')) {
    e.preventDefault();
    if (document.getElementById('missionControl').classList.contains('open')) closeMissionControl();
    else openMissionControl();
    return;
  }
  if (e.key === 'F4') {
    e.preventDefault();
    if (document.getElementById('launchpad').classList.contains('open')) closeLaunchpad();
    else openLaunchpad();
    return;
  }
  if (e.key === 'Escape') {
    if (spotlightOverlay.classList.contains('open')) closeSpotlight();
    else if (document.getElementById('missionControl').classList.contains('open')) closeMissionControl();
    else if (document.getElementById('launchpad').classList.contains('open')) closeLaunchpad();
    else if (ccPanel.classList.contains('open')) ccPanel.classList.remove('open');
    else if (document.getElementById('tourOverlay').classList.contains('active')) endTour();
    else if (mobileWindow && mobileWindow.classList.contains('open')) closeMobileApp();
    else {
      // Close focused window
      const focused = document.querySelector('.window.focused');
      if (focused && focused._winObj) focused._winObj.close();
    }
  }
  // Cmd+W to close focused window
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'w') {
    const focused = document.querySelector('.window.focused');
    if (focused && focused._winObj) { e.preventDefault(); focused._winObj.close(); }
  }
});

// Click Mission Control / Launchpad to close
document.getElementById('missionControl').addEventListener('click', (e) => { if (e.target === e.currentTarget) closeMissionControl(); });
document.getElementById('launchpad').addEventListener('click', (e) => { if (e.target === e.currentTarget) closeLaunchpad(); });

// ============================================================
// CLOCKS + TIME-OF-DAY
// ============================================================
function formatTime(d) {
  const h = d.getHours();
  const m = d.getMinutes();
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hh = h % 12 || 12;
  return `${hh}:${String(m).padStart(2,'0')} ${ampm}`;
}
function formatTimeInTz(tz) {
  try {
    const d = new Date();
    return d.toLocaleTimeString('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit' });
  } catch(e) { return formatTime(new Date()); }
}
function updateClocks() {
  const t = formatTime(new Date());
  document.querySelectorAll('#clock, #mobileClock').forEach(el => { if (el) el.textContent = t; });
}
function applyTimeTheme() {
  const h = new Date().getHours();
  let theme;
  if (h >= 5 && h < 11) theme = 'morning';
  else if (h >= 11 && h < 17) theme = 'afternoon';
  else if (h >= 17 && h < 20) theme = 'evening';
  else theme = 'night';
  document.body.dataset.time = theme;
}
applyTimeTheme();
updateClocks();
setInterval(updateClocks, 30000);
setInterval(applyTimeTheme, 60000);

// ============================================================
// BOOT SEQUENCE + INITIAL LOAD
// ============================================================
// The desktop shows straight away: no startup splash, so the first paint is the real page.
// The tour is launched from Command Center → Welcome Tour.
function boot() {
  buildDock();
}
boot();

// ============================================================
// In-screen Chrome browser — multi-tab, draggable, resizable.
// Shares z-stack with AppWindows via windowManager.topZ so newly opened
// things always come to the front.
// ============================================================
(function setupBrowser() {
  const win        = document.getElementById('browserWindow');
  const iframe     = document.getElementById('browserIframe');
  const urlInput   = document.getElementById('browserUrl');
  const loading    = document.getElementById('browserLoading');
  const loadingTx  = document.getElementById('browserLoadingText');
  const closeBtn   = document.getElementById('browserClose');
  const reloadBtn  = document.getElementById('browserReload');
  const chromeEl   = win.querySelector('.browser-chrome');
  const tabsBox    = document.getElementById('browserTabs');
  const newTabBtn  = document.getElementById('browserNewTab');
  if (!win) return;

  const BRAND_FAVICONS = {
    'future.dev': 'data:image/svg+xml;utf8,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-163.5 0 1600 1600"><path fill="#1D57F3" fill-rule="evenodd" d="M636.5 0H1273V963.5A636.5 636.5 0 0 1 0 963.5V636.5A636.5 636.5 0 0 1 636.5 0ZM636.5 323H965A328.5 328.5 0 0 1 636.5 651.5H308A328.5 328.5 0 0 1 636.5 323ZM636.5 651.5H965A328.5 328.5 0 0 1 636.5 980V1308.5A328.5 328.5 0 0 1 636.5 651.5Z"/></svg>'
    ),
    'meetdream.com': 'data:image/svg+xml;utf8,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1273 1273"><path fill="#009B53" fill-rule="evenodd" d="M0 0H636.5C988.03 0 1273 284.97 1273 636.5C1273 988.03 988.03 1273 636.5 1273H0ZM540.28 926.86 1004.85 462.29 888.71 346.14 540.28 694.57 424.14 578.43 308 694.57Z"/></svg>'
    ),
    // Real shoutem.com favicon.ico
    'shoutem.com': 'data:image/x-icon;base64,AAABAAIAICAAAAEAIAAoEAAAJgAAABAQAAABACAAKAQAAE4QAAAoAAAAIAAAAEAAAAABACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA378ACN6oAJzgqgDr4KoA0+CrAH3psQAXAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgqwCd36oA/9+qAP/fqgD/36oA/9+nAPngqwCm4a0AOwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAN6nAOzfqgD/36oA/9+qAP/fqgD/36oA/9+qAP/fqgD/4KgAz+CrAGTmswAKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA36oA0d+qAP/fqgD/36oA2dyqAOXfqgD/36oA/9+qAP/fqgD/36oA/92qAO7gqACN4q8AIwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgqwB936oA/9+qAP/cqgDl46oACeGrAFXfqgDB36oA/9+qAP/fqgD/36oA/9+qAP/dqAD+4KoAtuCqAEv//wACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOmxABffqgD636oA/9+qAP/hqwBVAAAAAAAAAADjqgAt4asAl92qAPTfqgD/36oA/9+qAP/fqgD/36oA/96oAN3gqwB046oAEgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOCrAKbfqgD/36oA/9+qAMAAAAAAAAAAAAAAAAAAAAAA7qoAD+GsAG7fqgDZ36oA/9+qAP/fqgD/36oA/9+qAP/dpwD24KsAneCtADIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4a0AO9+qAP/fqgD/36oA/+KuACwAAAAAAAAAAAAAAAAAAAAAAAAAAP//AAHhqgBF36oAsN2qAP3fqgD/36oA/9+qAP/fqgD/36oA/+CqAMfgqwBb/6oABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4KgAz9+qAP/fqgD/4asAlwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA5q0AH+GoAIfgqgDr36oA/9+qAP/fqgD/36oA/9+qAP/fqQDp4KsAheStABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgqwBk36oA/9+qAP/dqgD07qoADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+2AAfhqwBe36oAyt+qAP/fqgD/36oA/9+qAP/fqgD/3acA/OCpAK7jrAA3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOazAArdqgDu36oA/9+qAP/hrABuAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4q0ANd+rAKDfqAD436oA/9+qAP/fqgD/36oA/+CoAPvhqgBUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOCoAI3fqgD/36oA/9+mANj//wABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOazABThqwB336gA4N+qAP/fqgD/36oA/+CoANcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4q8AI92oAP7fqgD/36oA/+GqAEUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/vwAE4KoAx9+qAP/fqgD/36oA6AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4KoAtt+qAP/fqgD/36oAsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8AAeCrAJrfqgD/36oA/9+qAP/gqwCVAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgqgBL36oA/9+qAP/dpwD85q0AHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AAHgqwCa36oA/9+qAP/fqgD/4KcAxuuxAA0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AALeqADd36oA/9+qAP/hqACHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wAB4KsAmt+qAP/fqgD/36oA/+CnAMbrsQANAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOCrAHTfqgD/36oA/+CqAOv/tgAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8AAeCrAJrfqgD/36oA/9+qAP/gpwDG67EADQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA46oAEt2nAPbfqgD/36oA/+GrAF4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AAHgqwCa36oA/9+qAP/fqgD/4KcAxuuxAA0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4KsAnt+qAP/fqgD/36cAyQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wAB4KsAmt+qAP/fqgD/36oA/+CnAMbrsQANAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgrQAy36oA/9+qAP/fqgD/4q0ANQAAAAAAAAAAAAAAAAAAAAAAAAAA//8AAeCrAJrfqgD/36oA/9+qAP/gpwDG67EADQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgqgDH36oA/9+qAP/fqwCgAAAAAAAAAAAAAAAAAAAAAP//AAHgqwCa36oA/9+qAP/fqgD/4KcAxuuxAA0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOCrAFvfqgD/36oA/+CqAPfmswAUAAAAAAAAAAD//wAB4KsAmt+qAP/fqgD/36oA/+CnAMbrsQANAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/6oABt+pAOnfqgD/36oA/+GrAHYAAAAA//8AAeCrAJrfqgD/36oA/9+qAP/gpwDG67EADQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4KsAhd+qAP/fqgD/36gA4P+/AATgqwCa36oA/9+qAP/fqgD/4KcAxuuxAA0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADlsAAd3acA/N+qAP/fqgD/4KcAxt+qAP/fqgD/36oA/+CnAMbrsQANAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgqQCu36oA/9+qAP/fqgD/36oA/9+qAP/gpwDG67EADQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOOqADbfpwD536oA/9+qAP/fqgD/4KcAxuuxAA0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOCqAFHdqgDN3aoA7uCrAJvrsQANAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACgAAAAQAAAAIAAAAAEAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAN+oAJDgqADv4KsAo9+tADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgqADv3acA9t+nAPnfqgD/36oAzN+rAGHfvwAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4KsAo9+nAPnjqgAt4KoAe+CpAOPfqgD/3acA7eCoAIrgqgAhAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAN+tADjfqgD/4KoAewAAAAD/qgAD4KsAUt+pAL3fqgD/3aoA/d6pALTfqgBI//8AAQAAAAAAAAAAAAAAAAAAAAAAAAAA3aoAzeCpAOP/qgADAAAAAAAAAAAAAAAA4K4AKd6rAJTfqADy36oA/+CnANvgqgBy67EADQAAAAAAAAAAAAAAAN+rAGHfqgD/4KsAUgAAAAAAAAAAAAAAAAAAAAAAAAAA67EADeCsAGvgqgDW36oA/9+nAMkAAAAAAAAAAAAAAADjqgAJ3acA7d+pAL0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA36wAKN+qAPHgqgDfAAAAAAAAAAAAAAAAAAAAAOCrAIvfqgD/4K4AKQAAAAAAAAAAAAAAAAAAAAAAAAAA5aoAJ92pAObfqgDx360AOAAAAAAAAAAAAAAAAAAAAADgqgAh3aoA/d6rAJQAAAAAAAAAAAAAAAAAAAAA5aoAJ92pAObfqgDx360AOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAN6pALTfqADy67EADQAAAAAAAAAA5aoAJ92pAObfqgDx360AOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADfqgBI36oA/+CrAGoAAAAA5aoAJ92pAObfqgDx360AOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8AAeCnANvdpgDV36wAKN2pAObfqgDx360AOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgqgBy36oA/9+qAPHfqgDx360AOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA67EADeCnAMbfqgDU360AOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=',
    // vyten.com favicon (Vyten brand mark, AVIF)
    'vyten.com': 'data:image/avif;base64,AAAAHGZ0eXBhdmlmAAAAAG1pZjFhdmlmbWlhZgAAAXBtZXRhAAAAAAAAACFoZGxyAAAAAAAAAABwaWN0AAAAAAAAAAAAAAAAAAAAADRpbG9jAAAAAERAAAIAAQAAAAABlAABAAAAAAAABjQAAgAAAAAHyAABAAAAAAAAAeIAAAA4aWluZgAAAAAAAgAAABVpbmZlAgAAAAABAABhdjAxAAAAABVpbmZlAgAAAAACAABhdjAxAAAAAA5waXRtAAAAAAABAAAAr2lwcnAAAACKaXBjbwAAAAxhdjFDgSACAAAAABRpc3BlAAAAAAAAAMAAAADAAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAcAAAAAA5waXhpAAAAAAEIAAAAOGF1eEMAAAAAdXJuOm1wZWc6bXBlZ0I6Y2ljcDpzeXN0ZW1zOmF1eGlsaWFyeTphbHBoYQAAAAAdaXBtYQAAAAAAAAACAAEDgQIDAAIEhAIFhgAAABppcmVmAAAAAAAAAA5hdXhsAAIAAQABAAAIHm1kYXQSAAoJOB3v79pAQ0GkMqQMRhVCYySgAPKAAABAAEIE3McSXVYyTHgG4ohQzQnWoWG3/t1///7Eo7/OUWUxPiNkRKf2kuYygVCBPOJbFZ5g1WZMr5DDMLsjG7NtOmaqcs1IphDPXhiAS3LhWmge4+rw64N5yrQ8fFr7VAMG9+0x0yDdlyNk8d7weJbahsh59xdHnNM80YW6d6PcnIgmghceQ8NmOjzAoH99vq1NSG6/zsUznkwC0HWuF+z7izwoDMIz5Ypi47rlXfkANBEoTTrzdckSMqzArGY65AfVPFz3gUjCZVXnrKxV1FuapsbGF8tYfbzcE0rEZxvdJ+3lmRmHiv1PncS82bBrttf7NVnVl1VSabr5MV9jAywUkBr/LA8IxDnB0lDw8E6TTpkz3MAkRtbWLRUvZLQrC00WCa5Ea2VnLf9FFvgpkWRzBPfiVXX/bW/bVK7Ya56pizOzMWqzSLTyJIoVULjMEAVD5QYIqa2YngKKjzz1agQ9n9ev4XeIu0sbjmg4q0AG6oUM0wro0ZwsYUwd7/juuy1KP5P7vviOk0ZH9ahip4ruqXqE1HB3oc0/p1Dp9p02KWPPibyIlYgVUmHSHZQWZ+fVlussnvMjNHf////2F2U/SbbeTVY8vLvK0wfa6eBcHmVKKX5r9RlxIPPh4X5aJvtgusotTOtDUDQOq5W6hKZG01FenZgu7EDKP64qeja6w8li8zuyUBxtVFT/HYkxqgiMTTufpBUUaztEPKWdSgAA4lAw3Wu+EgoKgd67Sto/ma8qZPim+fX2pJ0M3VFM4VXjILfoUF3CsQjjV2Xny9pE/btdWfWsgekL+p4bL0NMPxwWu2IGPnAQPli3+MVbtmJS1rp60y5Kkbhr3/jWAnVBxhNCErg3GXtEx96eaXlECkb1t568bT4VxHSmguqDiQSVFVDyzkqK+X2K1QoffGidG2pB609YeqtbrVwmhs/X//////yNxVpAhJD+9radcD1jZ02S1/ZxmC76Yolr4DImbYSK44o8JLWuMXRF4SE2///9lBZUP0qWcWPcvB+9NK//+hJToW7YVYAG5Iav9w+FzJJlAqslyQGrLjNZZhRohloSygJUE2v4FSIqeIjJBFUFRTG1mjRWsBFxDRzoM/oLg22eyusxW9L/55Mjpc1oIZIoEX0Hv2v+7Vf593qxvnQueiXXulqq3f5bcdM/D+h1KmjEf2/lIkQVudy3B004dfla6/8Oeor2jnTHrwsggqBiATJDwBAeDkQGFo8mUmb6JKdSYztjqv/UTvL4ChX2imxi1+y8vg4KBSeDsKcc3emEChx/N0vHgK7ApphcMks0uBDQ3mJ5o29HvDzrB/gysZuKKPeyz////6+lqV1VqDal1zImH/////LE8UDwBbvUJsdze9FY9AL3ELKlm58II3YEr4VPTVU/UYbmQ/f/XHJ9DsVmh/8j1IdHlFwDvAMM+KojYmWZlYc9ye5GnOJQ7pvW9GZguZ7SmCzogAtbfFcNMzVpEWVP3NPuvCXXRRn1JBQXx4KtHncpkUOflGNZRZrVm1GQsVnnohCKFYC/gk59R4jiy7csSgO0/8ed39UoBfJqtwHsLLC9Nno4lLKUfn9bbDew5o1zBeK71u2z0Gm5KqyyqBHvmXCyiV3yZZ2PpnWggGHz3W97DmEyrXE7eDtWTT4G6v7AKiXRT1fd8lZ6wQRRQTkuK3HgI7SJ2PXfMfzzzUJPXLaPoy5X5bZRvOLmJcjEQ5fL36GFWDv7QjghZR8bkKemhcRJe1utAVt4yB7Mi1YKR9EJ2j723GTauvJS7ZPc1uQKXupv/iixZu+vXQ1Z3Ci8ENtdbXtf/9f303ayAA5jW90GfOYb5DGidw5yAuP+Jm37dSYs8J+xPNNur3MwfEDvlqTWG1nnU4fsQjiMUZkv7ZP/WT2m8P2V8dFjZ7Pea4/QkJRmCUleqaXZK3k3EVY/MyJhiCm46wGm3D/HNzZ5+4NfzfycHrPR1om2W5PYMTxDZyghZbq211QUo91Rqn1D8vCFZnNevR5ZZdAuyZpS+igP0L4ivxlTAPXCy04HVrwt2tB1YTUsXtJ//7gTd1sJcp///9LkXV3gxBzkiuBt3M1gEgAKBhgd7+/YVDLVAxgSAEEFAADo3SuGKPtuwm0htkDVbXYWuEZa9pSjSVCIgTNw0COjdk3c3QHhr5VY+91eFLwnwy5HFDLFGrXPWq2BWM9rDnqMNC0oDsiKNfCvxs1AQpzvuuef3/N/lCSCbjN/3mcofqKIadCjgBQrzlLxFmlTIS/sUd6rRhe+I6AyOYdG9lpp/Fk07/rDieSntFi5M4aiZC8jPw7x3L4xl0H3CfCwhgDKBpOQivJyYRjLVY7W2/Ac2EsYCsK86E96LmVLCD4vvwGjT2rOJo+H5OLNH4Nz2xwNcKDmkDe1cELDI5c9aLzmfvanri0Y9atY3P3YAXnUE5wc13F/vuPaZ/ZtbfqeaQFVaeJSQwTEZluyNN3ECeYHYHNGmO6IfmRtEsT8VqMi689O6AHP4jOV0k20sSsWOcsUH5sq0ca7xO+zoxJcs7OF0Jf5IDD7bDVO9pNuS0wE4w/R2er88KxkmbnEK6rdRinj1KnE5fLQ1jz+rEjHcKqZtOkw/VGzVqUwNZ+wAIJMT22XdD/1VIBMn4CCNDl+gaCoXB1UAeTR1Ep1+9scJg3SVWoQnaMVJeG+coUOuOPMYoou+eQOPMz0GXpQD9q+h/GH+g9BulW3GdouXSokzsA=',
  };
  const brandMeta = {
    'future.dev':          { title: 'Future.dev' },
    'meetdream.com':       { title: 'Meet Dream' },
    'roofcloud.io':        { title: 'RoofCloud' },
    'shoutem.com':         { title: 'Shoutem — No-code app maker' },
    'vyten.com':           { title: 'Vyten — No-code app builder' },
    'councils.forbes.com': { title: 'Forbes Councils · Vincent Phamvan' },
    'vpvg.substack.com': { title: "Vincent's Substack" },
  };
  // Tab icon for the newsletter: Substack's app icon
  BRAND_FAVICONS['vpvg.substack.com'] = 'data:image/webp;base64,UklGRpYDAABXRUJQVlA4TIkDAAAv78A7AFcFsZEkRVLWHPP7b+fx9XQ+GWEgbZv0/q1ew9xGkiQpNYOOjA/479l9sDtd8682bQMmbXbeuP5VggQIElAIECT87B9DlCgMUVCqP4UECdNCIQgISfgjMrUBtZBePTAECOowLRJk7dVBQigkAe15D4UAIRCBsReUd4/ZJrAhzANa9lMV9hOIMo06tMC2WHt0EKiwDTKg9G7vHuWvQ3lAw4jybmubpIAyLGovyzDKz2yRBpVFoVJBt+VGoJwqoLwDJEF/r/6MECAskID44/jnhoYPfEEgkGFAYEAgcK8Nb7uNha/DPqI5JFzbdjaSMhl02nRs29batm3b/rq2t1ybv9Ptd96s837KF9H/CSCO/x3/O/53enr2yg0qcw2Wu09OHqKy1HeAEtzfUZpG5ZKuA/dAcuF5dYbPT2WWXv/gPEQi81L81DaWhCESG2/SK20CgkRRzPxL1NikTGpzBElw+fBoausVCJHA0wcUZwoiQlFd/JcgPqQ4ggRXDo2h9pBGiMTGJklqc4yBZIL0U9tU/0YaZ1jURphEJ+YXUVvoKETeffj0kdpaIEQEvqU4iv8SPH+V4hwk/PjhI9Tm7DxEItMraqjNZyiIxMaleqmdyhEkE0w/tU3l+O8/wCwfs1eenDrpZtsnVti25pheywuZTfIUTTkdvq7FmalFHjtkGS0bY9eIEMJF2WxYtseTNykaCojPKq4nM2lvfGbbtkfnxFeiVNxkNiarZNqToPhGfDpNcrviM9s3Ry+Qb76oN7WbzJZkls16EQyI76jQnamZ/fAld+6IXCLfWavtncnMZmQWz33yIEC+u3L1XM7shLewex+eFz+U474uU9sFy1O+8EGQ/HB0Wbm0bIHO7d0dPS/ikGvVi174WVlVC54FSZziswUut4Cnc/t3Ri+IuJV6F0Mv6DLdRc+CJK7x2fxKBjdfQf/eyAUR51JhX4EPaJmly8IPAiTulRvmpQxiPqPnfeycSEiMcWkwcJllix9fFwmr1eIyCStv/sBRJAmNLs/XcLLM2qWR2yTBXYW10gLO+C9ks8GDkXMk4VFpyVzQROYYn8HG1cFbgooSVzUYn8HZCiJXTxV7/NJTMOpE+ByhJIZPjCjpl57SV5chIsLr64201nXiJqHozbBGbjRtCBOYht5s3fOSnyVU1Rz3bHnNCVQv3r9zXlCX470LxPG/43/H/05PAQA=';
  // Tabs that show an embed widget instead of loading their address into the frame. The tab
  // keeps the real address; the page area shows the site's own embed, centred, at its native
  // size (#browserEmbedPage: Substack's 480x320 signup embed).
  const EMBED_PAGES = {
    'https://vpvg.substack.com/subscribe': true
  };
  const embedPage  = document.getElementById('browserEmbedPage');
  const embedBox   = document.getElementById('browserEmbed');
  const embedFrame = embedBox ? embedBox.querySelector('iframe') : null;
  // Hosts the page hosting this site refused to frame (a locked-down preview refuses them all)
  const blockedFrameHosts = new Set();
  const frameHost = (u) => { try { return new URL(u).hostname; } catch (e) { return ''; } };

  function faviconSrcFor(host) {
    return BRAND_FAVICONS[host] || `https://www.google.com/s2/favicons?domain=${host}&sz=64`;
  }
  function brandTitleFor(host) { return (brandMeta[host] && brandMeta[host].title) || host; }
  function hostFromUrl(u) {
    try { return new URL(u).hostname.replace(/^www\./, ''); } catch(e) { return u; }
  }

  // Shared z-stack: raise this window above every other window / app
  function bringToFront() {
    if (typeof windowManager !== 'undefined') {
      windowManager.topZ++;
      win.style.zIndex = windowManager.topZ;
    }
  }

  // ----- Tabs and history -----
  // Each tab keeps its own history like a real browser: entries [{ url, title }] and the index of the
  // one showing. Pages we load go in with location.replace(), so they stay out of the visitor's own
  // Back history. A page can also navigate by itself inside the frame (a link click). That adds an
  // entry to the visitor's joint history, so Back/Forward step through those with history.back() /
  // forward() (tab.back / tab.fwd count the steps we know are this tab's). The outer page sees that
  // such a navigation happened but can't read a cross-site frame's address unless the site posts it
  // (see the message listener below), so those entries can have url: null and the address bar shows
  // the site's origin followed by "/…".
  const NEWTAB = 'about:newtab';
  const GUARD = 'about:blank?guard';
  const tabs = [];       // { entries, index, back, fwd, settled }
  let activeIdx = -1;
  let loadTimer = null;
  let ourLoad = null;    // a load we started, until its load event
  let traversal = null;  // a history.back()/forward() we started, until its load event or timeout
  let pendingReport = null, pushesSinceLoad = 0, pushedFirst = false;
  let histLen = history.length, topHref = location.href;
  const urlBar  = urlInput.closest('.browser-url-bar');
  const backBtn = document.getElementById('browserBack');
  const fwdBtn  = document.getElementById('browserForward');

  const newTab = (url) => ({ entries: [{ url }], index: 0, back: 0, fwd: 0, settled: false });
  const active = () => tabs[activeIdx];
  const entry = (t) => t.entries[t.index];
  const lastKnownUrl = (t) => { for (let i = t.index; i >= 0; i--) if (t.entries[i].url) return t.entries[i].url; return ''; };
  const tabHost = (t) => { const u = lastKnownUrl(t); return u === NEWTAB ? '' : hostFromUrl(u); };
  const tabTitle = (t) => entry(t).url === NEWTAB ? 'New Tab' : (entry(t).title || brandTitleFor(tabHost(t)));
  const simpleAddress = (u) => (u || '').replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '');
  urlInput.addEventListener('focus', () => { urlInput.value = urlInput.dataset.full || ''; urlInput.select(); });
  urlInput.addEventListener('blur', () => { urlInput.value = simpleAddress(urlInput.dataset.full); });
  function addressFor(t) {
    const e = entry(t);
    if (e.url) return e.url === NEWTAB ? '' : e.url;
    try { return new URL(lastKnownUrl(t)).origin + '/…'; } catch (_) { return ''; }
  }
  const canBack = (t) => !!t && (t.back > 0 || t.entries.slice(0, t.index).some(e => e.url));
  const canFwd  = (t) => !!t && t.index < t.entries.length - 1 && (t.fwd > 0 || !!t.entries[t.index + 1].url);
  function syncToolbar() {
    const t = active();
    // Chrome shows a simplified address ("vpvg.com") and the full URL once the bar is focused
    urlInput.dataset.full = t ? addressFor(t) : '';
    urlInput.value = document.activeElement === urlInput ? urlInput.dataset.full : simpleAddress(urlInput.dataset.full);
    urlInput.title = urlInput.dataset.full;
    urlBar.classList.toggle('is-empty', !urlInput.dataset.full);   // no site-info chip on the New Tab page
    [[backBtn, canBack(t)], [fwdBtn, canFwd(t)]].forEach(([b, on]) => { b.disabled = !on; b.classList.toggle('disabled', !on); });
  }

  const NEWTAB_ICON = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect x="2" y="2" width="12" height="12" rx="3" fill="none" stroke="#9aa0a6" stroke-width="1.5"/></svg>');
  function renderTabs() {
    tabsBox.innerHTML = '';
    tabs.forEach((t, i) => {
      const el = document.createElement('div');
      el.className = 'browser-tab' + (i === activeIdx ? ' active' : '');
      el.innerHTML = `
        <img class="tab-favicon" src="" alt="">
        <div class="tab-title"></div>
        <div class="tab-close">✕</div>
      `;
      const host = tabHost(t);
      el.querySelector('.tab-favicon').src = host ? faviconSrcFor(host) : NEWTAB_ICON;
      el.querySelector('.tab-title').textContent = tabTitle(t);
      el.querySelector('.tab-close').addEventListener('click', (ev) => {
        ev.stopPropagation();
        closeTab(i);
      });
      el.addEventListener('mousedown', (ev) => ev.stopPropagation()); // don't drag the window
      el.addEventListener('click', () => switchToTab(i));
      tabsBox.appendChild(el);
    });
  }

  // Message shown over the frame when a site can't be displayed in it
  function showFrameRefused(t) {
    const url = lastKnownUrl(t), host = tabHost(t);
    const blocked = blockedFrameHosts.has(frameHost(url));
    const title = blocked ? 'Embedded sites are blocked here' : 'This site refused to load in a frame';
    const body = blocked
      ? "This view doesn't let other sites load inside the page. Open it in a new tab instead."
      : 'Most production sites block iframe embedding for security. Open it in a new tab instead.';
    loading.classList.add('show', 'refused');
    loadingTx.innerHTML = `
      <div style="text-align:center; max-width:360px; pointer-events:auto;">
        <div style="font-weight:600; color:#202124; margin-bottom:6px;">${title}</div>
        <div style="font-size:12.5px; color:#5f6368; margin-bottom:12px;">${body}</div>
        <a href="${url}" target="_blank" rel="noopener" style="display:inline-block; padding:8px 14px; background:#1a73e8; color:#fff; border-radius:999px; text-decoration:none; font-weight:500; font-size:13px;">Open ${host} ↗</a>
      </div>`;
  }

  // Load a page into the frame. The first page is pushed on top of a blank guard page, so the frame
  // has an entry of its own below everything this browser shows: a Back that ever overshoots lands
  // there, where we notice it and step forward again, rather than leaving vpvg.com. Every later load
  // replaces the current entry, so switching tabs or reloading doesn't add to the visitor's Back
  // history. (The guard is set from script: Chrome treats a blank page from the iframe's own src as
  // its untouched start page, which the next load replaces instead of stacking on.)
  iframe.src = GUARD;
  // Substack post pages refuse to load in frames, but each has an embeddable card at /embed/p/…
  // (cover, title, subtitle, Read on Substack). The tab keeps the post's real address.
  const isSubstackUrl = (url) => /^https:\/\/vpvg\.substack\.com(\/|$)/.test(url || '');
  const frameSrc = (url) => url.replace(/^https:\/\/vpvg\.substack\.com\/p\/([\w-]+)\/?$/, 'https://vpvg.substack.com/embed/p/$1');
  function frameGo(url, t, blank) {
    ourLoad = { t, url, blank: !!blank };
    url = frameSrc(url);
    if (!pushedFirst && !blank) { pushedFirst = true; iframe.src = url; return; }
    try { iframe.contentWindow.location.replace(url); } catch (e) { iframe.src = url; }
  }
  const atGuard = () => { try { return iframe.contentWindow.location.href === GUARD; } catch (e) { return false; } };

  // Show the active tab's current entry. `reload` keeps its place in joint history (a replace in
  // the same spot); anything else starts it afresh.
  function showActive(reload) {
    const t = active();
    if (!t) return;
    // An entry whose address we never learned can't be loaded again: show the nearest one we know
    if (!entry(t).url) { while (t.index > 0 && !entry(t).url) t.index--; reload = false; }
    // Loading afresh reuses the frame's current history slot, so slot keys seen so far no longer apply
    if (!reload) { t.back = 0; t.fwd = 0; t.entries.forEach(e => { e.key = null; }); }
    const url = entry(t).url;
    clearTimeout(loadTimer);
    if (traversal) { clearTimeout(traversal.timer); traversal = null; }
    loading.classList.remove('refused');
    renderTabs(); syncToolbar();

    // Embed tabs and the New Tab page: nothing goes into the main frame
    const isEmbed = !!(EMBED_PAGES[url] && embedPage && embedFrame);
    const isStart = url === NEWTAB;
    if (embedPage) embedPage.classList.toggle('show', isEmbed);
    startPage.classList.toggle('show', isStart);
    if (isEmbed || isStart) {
      t.settled = true;
      loading.classList.remove('show');
      frameGo('about:blank', t, true);
      if (isEmbed && !embedBox.classList.contains('is-blocked') && (reload === true || !embedFrame.getAttribute('src'))) {
        const src = embedFrame.dataset.src;
        if (embedFrame.getAttribute('src')) { try { embedFrame.contentWindow.location.replace(src); } catch (e) { embedFrame.src = src; } }
        else embedFrame.src = src;
      }
      return;
    }

    loadingTx.textContent = 'Loading ' + hostFromUrl(url) + '…';
    loading.classList.add('show');
    t.settled = false;
    frameGo(url, t);
    loadTimer = setTimeout(() => {
      if (t.settled) return;
      setTimeout(() => {
        if (t.settled || active() !== t) return;
        showFrameRefused(t);
      }, 2500);
    }, 1000);
  }

  // The page in the frame navigated by itself and added n entries (a link click, a pushState)
  function framePushed(t, n) {
    t.entries.length = t.index + 1;
    for (let i = 0; i < n; i++) t.entries.push({ url: null });
    t.index = t.entries.length - 1;
    t.back += n; t.fwd = 0;
    pushesSinceLoad += n;
    renderTabs(); syncToolbar();
  }
  // history.length counts the visitor's whole joint history, frame entries included. A change while
  // they're using the page in the frame is the frame navigating. Any other change (a #link on
  // vpvg.com itself, another embed) sits on top of this tab's entries, so stop stepping through
  // joint history until the tab is loaded afresh.
  function checkHistory(fromFrame) {
    const len = history.length, href = location.href;
    if (len === histLen && href === topHref) return false;
    const grew = len - histLen;
    histLen = len;
    const t = active();
    if (href !== topHref) { topHref = href; if (t) { t.back = t.fwd = 0; syncToolbar(); } return false; }
    if (!t || traversal || ourLoad) return false;
    if (fromFrame || document.activeElement === iframe) { framePushed(t, t.fwd === 0 && grew > 0 ? grew : 1); return true; }
    t.back = t.fwd = 0; syncToolbar();
    return false;
  }
  setInterval(() => { if (win.classList.contains('open')) checkHistory(false); }, 400);

  function applyReport(t, r) {
    const e = entry(t);
    e.url = r.href;
    if (r.title) e.title = r.title;
    if (r.key) e.key = r.key;
    renderTabs(); syncToolbar();
  }

  // Step through joint history (delta -1 or 1), then call done on the frame's load (or after 1.5s,
  // for a single-page app's history entry, which loads nothing)
  function traverse(delta, done) {
    if (traversal) clearTimeout(traversal.timer);
    const tr = traversal = { delta, done };
    tr.timer = setTimeout(() => finishTraversal(tr), 1500);
    history.go(delta);
  }
  function finishTraversal(tr) {
    if (traversal !== tr) return;
    clearTimeout(tr.timer);
    traversal = null;
    histLen = history.length;
    const t = active();
    if (atGuard()) {
      // Went past this tab's pages onto the guard (the visitor's own Back had moved the frame):
      // step forward again, then load the page this tab is on, or the nearest one it knows, so the
      // frame and the address bar agree
      if (t) { t.back = 0; t.fwd = 0; }
      traverse(1, () => showActive());
      return;
    }
    if (tr.done) tr.done();
  }

  iframe.addEventListener('load', () => {
    const t = active();
    if (ourLoad) {
      const o = ourLoad;
      ourLoad = null; pushesSinceLoad = 0; histLen = history.length;
      if (!t || o.t !== t || o.blank) return;
      t.settled = true;
      if (pendingReport) { applyReport(t, pendingReport); pendingReport = null; }
      // A frame the host page blocked still fires "load" (for the browser's own error page)
      if (blockedFrameHosts.has(frameHost(o.url))) showFrameRefused(t);
      else loading.classList.remove('show');
      return;
    }
    if (traversal) { finishTraversal(traversal); return; }
    if (!t || atGuard()) { if (t) { t.back = t.fwd = 0; syncToolbar(); } return; }
    // The page navigated by itself
    if (checkHistory(true)) { pushesSinceLoad = 0; return; }   // a new entry: history.length changed
    if (pushesSinceLoad) { pushesSinceLoad = 0; return; }      // the load of a push already counted
    // Same length: a redirect, a click that replaced one forward entry, or the visitor's own
    // Back/Forward. These look alike, so record a click as a new page but stop stepping through
    // joint history either way.
    if (document.activeElement === iframe) framePushed(t, 1);
    pushesSinceLoad = 0;
    t.back = t.fwd = 0;
    syncToolbar();
  });

  // Sites can tell this browser which page they're on, on every load and in-page navigation:
  //   parent.postMessage({ type: 'vpvg:location', href: location.href, title: document.title,
  //                        key: navigation.currentEntry?.key }, 'https://vpvg.com')
  // key (the Navigation API's id for a history slot) tells a new page from a replaced one, and spots
  // the visitor's own Back/Forward moving the frame to a page this tab already has.
  window.addEventListener('message', (e) => {
    const d = e.data;
    if (e.source !== iframe.contentWindow || !d || d.type !== 'vpvg:location' || typeof d.href !== 'string') return;
    let u;
    try { u = new URL(d.href); } catch (_) { return; }
    if (u.origin !== e.origin) return;   // a page can only report its own address
    const r = { href: u.href, title: typeof d.title === 'string' ? d.title.trim().slice(0, 120) : '',
                key: typeof d.key === 'string' && d.key ? d.key.slice(0, 100) : null };
    if (ourLoad) { pendingReport = r; return; }   // applied once the load we started finishes
    const t = active();
    if (!t) return;
    const pushed = checkHistory(true);
    const cur = entry(t);
    if (!pushed && !traversal && r.key && cur.key && r.key !== cur.key) {
      const j = t.entries.findIndex(x => x.key === r.key);
      if (j !== -1) { t.index = j; t.back = t.fwd = 0; }   // moved by the visitor's own Back/Forward
      else framePushed(t, 1);                              // a new page that history.length didn't show
    }
    applyReport(t, r);
  });

  function goBack() {
    const t = active();
    if (!canBack(t)) return;
    if (t.back > 0) {
      t.back--; t.fwd++; t.index--;
      renderTabs(); syncToolbar();
      traverse(-1);
      return;
    }
    let i = t.index - 1;
    while (i > 0 && !t.entries[i].url) i--;
    t.index = i;
    showActive();
  }
  function goForward() {
    const t = active();
    if (!canFwd(t)) return;
    if (t.fwd > 0) {
      t.fwd--; t.back++; t.index++;
      renderTabs(); syncToolbar();
      traverse(1);
      return;
    }
    t.index++;
    showActive();
  }
  // Reload the page that's showing. One whose address we never learned can still be reloaded by
  // stepping back and forward again through joint history.
  function reloadActive() {
    const t = active();
    if (!t) return;
    if (entry(t).url || t.back === 0) { showActive(true); return; }
    loadingTx.textContent = 'Loading ' + tabHost(t) + '…';
    loading.classList.remove('refused');
    loading.classList.add('show');
    traverse(-1, () => traverse(1, () => loading.classList.remove('show')));
  }
  // Open a page in the active tab, as a new history entry (bookmarks, the New Tab page)
  function navigate(url) {
    if (isSubstackUrl(url)) { openSubstack(url); return; }
    const t = active();
    if (!t) { openUrl(url); return; }
    t.entries.length = t.index + 1;
    t.entries.push({ url });
    t.index++;
    showActive();
  }

  function switchToTab(idx) {
    if (idx < 0 || idx >= tabs.length || idx === activeIdx) return;
    activeIdx = idx;
    showActive();
  }

  function closeTab(idx) {
    tabs.splice(idx, 1);
    if (tabs.length === 0) { closeBrowser(); return; }
    if (activeIdx > idx) activeIdx--;
    else if (activeIdx === idx) activeIdx = Math.min(idx, tabs.length - 1);
    showActive();
  }

  function openUrl(url, hostHint) {
    // Substack always gets its own window, sized to its embed (see substackWindow below)
    if (isSubstackUrl(url)) { openSubstack(url); return; }
    // Dedupe by the full URL (not just host) so a chip pointing to a
    // different page on the same site opens in a NEW tab alongside the
    // original, instead of switching to it.
    const existing = tabs.findIndex(t => entry(t).url === url);
    if (existing !== -1) {
      ensureBrowserVisible();
      if (existing !== activeIdx) { activeIdx = existing; showActive(); }
      bringToFront();
      return;
    }

    // Otherwise add a new tab
    tabs.push(newTab(url));
    activeIdx = tabs.length - 1;
    ensureBrowserVisible();
    showActive();
    bringToFront();
  }

  // Used by the desktop sticky note
  window.vpvOpenInBrowser = openUrl;

  // ----- Bookmarks menu and the New Tab page: the sites the Brands and Resources menus open -----
  const BOOKMARKS = [...new Set([
    ...[...document.querySelectorAll('.site-dropdown-item[data-brand-url]')].map(b => b.dataset.brandUrl),
    ...[...document.querySelectorAll('[data-nav-url]')].map(b => b.dataset.navUrl),
    ...[...document.querySelectorAll('[data-brand-site]')].map(b => b.dataset.brandSite)
  ])].map(url => { const host = hostFromUrl(url); return { url, host, title: brandTitleFor(host).split(/ [—·] /)[0] }; });
  const bookmarkHTML = (cls) => BOOKMARKS.map((b, i) =>
    `<button type="button" class="${cls}" data-bookmark="${i}"><span class="icon"><img src="" alt=""></span><span class="label"></span></button>`).join('');
  const fillBookmarks = (root) => root.querySelectorAll('[data-bookmark]').forEach(el => {
    const b = BOOKMARKS[+el.dataset.bookmark];
    el.querySelector('img').src = faviconSrcFor(b.host);
    el.querySelector('.label').textContent = b.title;
    el.title = b.url;
  });

  const startPage = document.createElement('div');
  startPage.className = 'browser-start-page';
  startPage.innerHTML = `<svg class="browser-start-mark" role="img" aria-label="VPVG"><use href="#vpv-logo"/></svg>
    <div class="browser-start-tiles">${bookmarkHTML('browser-start-tile')}</div>`;
  fillBookmarks(startPage);
  startPage.addEventListener('click', (e) => { const b = e.target.closest('[data-bookmark]'); if (b) navigate(BOOKMARKS[+b.dataset.bookmark].url); });
  loading.before(startPage);

  const bookmarksBtn = document.getElementById('browserBookmarks');
  const bookmarksMenu = document.createElement('div');
  bookmarksMenu.className = 'browser-bookmarks';
  bookmarksMenu.setAttribute('role', 'menu');
  bookmarksMenu.innerHTML = `<div class="browser-bookmarks-title">Bookmarks</div>${bookmarkHTML('browser-bookmark')}`;
  bookmarksMenu.querySelectorAll('[data-bookmark]').forEach(el => el.setAttribute('role', 'menuitem'));
  fillBookmarks(bookmarksMenu);
  win.appendChild(bookmarksMenu);
  const setBookmarksOpen = (open) => {
    if (open) bookmarksMenu.style.top = (chromeEl.offsetTop + chromeEl.offsetHeight + 2) + 'px';
    bookmarksMenu.classList.toggle('open', open);
    bookmarksBtn.setAttribute('aria-expanded', String(open));
  };
  bookmarksBtn.addEventListener('click', (e) => { e.stopPropagation(); setBookmarksOpen(!bookmarksMenu.classList.contains('open')); });
  bookmarksMenu.addEventListener('mousedown', (e) => e.stopPropagation());
  bookmarksMenu.addEventListener('click', (e) => {
    const b = e.target.closest('[data-bookmark]');
    if (!b) return;
    setBookmarksOpen(false);
    navigate(BOOKMARKS[+b.dataset.bookmark].url);
  });
  document.addEventListener('mousedown', (e) => { if (!bookmarksMenu.contains(e.target) && !bookmarksBtn.contains(e.target)) setBookmarksOpen(false); });
  // Escape closes just the menu (it would otherwise close the whole browser window)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && bookmarksMenu.classList.contains('open')) { e.stopPropagation(); setBookmarksOpen(false); }
  }, true);
  window.addEventListener('blur', () => setBookmarksOpen(false));   // a click into the page in the frame

  // ----- Zoom -----
  // Every site lays out on a 1280px-wide desktop, scaled to fit the window. At that width the
  // brand sites' content columns (1200-1250px) fill the window the same way, and a resized
  // window scales the page rather than changing its layout.
  const PAGE_WIDTH = 1280;
  const contentEl = win.querySelector('.browser-content');
  new ResizeObserver(([e]) => {
    const w = e.contentRect.width;
    if (w) iframe.style.setProperty('--browser-zoom', Math.min(1, Math.max(0.4, w / PAGE_WIDTH)).toFixed(4));
  }).observe(contentEl);

  function ensureBrowserVisible() {
    const surface = win.offsetParent || win.parentElement;
    const W = surface.clientWidth, H = surface.clientHeight;
    if (!win.style.width) {
      const w = Math.max(240, Math.min(W - 40, 920));
      const h = Math.max(200, Math.min(H - WIN_DOCK - 24, 580));
      win.style.width = w + 'px';
      win.style.height = h + 'px';
      win.style.left = Math.round((W - w) / 2) + 'px';
      win.style.top = Math.max(12, Math.round((H - WIN_DOCK - h) / 2)) + 'px';
    }
    clampWindow(win);
    if (!win.classList.contains('open')) {
      win.classList.add('open');
    }
    // If browser was minimized, restore it when a brand reopens it
    if (win.classList.contains('minimized')) {
      win.classList.remove('minimized');
      const pill = document.getElementById('browserRestorePill');
      if (pill) pill.classList.remove('show');
    }
    window.scrollTo({ top: laptopTop(), behavior: 'smooth' });
  }

  function closeBrowser() {
    fullScreen.release(win);
    win.classList.remove('open');
    win.classList.remove('minimized');
    setBookmarksOpen(false);
    const pill = document.getElementById('browserRestorePill');
    if (pill) pill.classList.remove('show');
    setTimeout(() => {
      tabs.length = 0;
      activeIdx = -1;
      if (traversal) { clearTimeout(traversal.timer); traversal = null; }
      frameGo('about:blank', null, true);
      renderTabs();
      syncToolbar();
      loading.classList.add('show');
      loading.classList.remove('refused');
      loadingTx.textContent = 'Loading…';
      if (embedPage) embedPage.classList.remove('show');
      startPage.classList.remove('show');
    }, 250);
  }

  // Controls — traffic lights: close, minimize, maximize (mirrors every other window)
  const minBtn = document.getElementById('browserMin');
  const maxBtn = document.getElementById('browserMax');
  const restorePill = document.getElementById('browserRestorePill');
  let bMaxOrig = null;
  function toggleMaxBrowser() {
    const surface = win.offsetParent || win.parentElement;
    const sRect = surfaceBox(surface);
    if (!bMaxOrig) {
      bMaxOrig = {
        left: win.style.left, top: win.style.top,
        width: win.style.width, height: win.style.height
      };
      win.style.left = '10px';
      win.style.top = '10px';
      win.style.width = (sRect.width - 20) + 'px';
      win.style.height = Math.max(200, sRect.height - 100) + 'px';
    } else {
      win.style.left = bMaxOrig.left; win.style.top = bMaxOrig.top;
      win.style.width = bMaxOrig.width; win.style.height = bMaxOrig.height;
      bMaxOrig = null;
    }
  }
  function minimizeBrowser() {
    if (!win.classList.contains('open')) return;
    fullScreen.release(win);
    win.classList.add('minimized');
    restorePill.classList.add('show');
  }
  function restoreBrowser() {
    win.classList.remove('minimized');
    restorePill.classList.remove('show');
    bringToFront();
  }
  closeBtn.addEventListener('click', (e) => { e.stopPropagation(); closeBrowser(); });
  minBtn.addEventListener('click',   (e) => { e.stopPropagation(); minimizeBrowser(); });
  maxBtn.addEventListener('click',   (e) => { e.stopPropagation(); setBookmarksOpen(false); fullScreen.toggle(win); });
  restorePill.addEventListener('click', restoreBrowser);
  backBtn.addEventListener('click', goBack);
  fwdBtn.addEventListener('click', goForward);
  reloadBtn.addEventListener('click', reloadActive);
  newTabBtn.addEventListener('click', () => {
    tabs.push(newTab(NEWTAB));
    activeIdx = tabs.length - 1;
    ensureBrowserVisible();
    showActive();
  });

  // Click anywhere on the window → bring to front
  win.addEventListener('mousedown', bringToFront);

  // ----- Drag via the Chrome header -----
  let drag = null;
  chromeEl.addEventListener('mousedown', (e) => {
    if (e.target.closest('button, input, .tab-close, .browser-tab, .browser-new-tab, .tl, .resize-handle') || fullScreen.is(win)) return;
    const surface = win.offsetParent || win.parentElement;
    const sRect = surface.getBoundingClientRect();
    const r = win.getBoundingClientRect();
    drag = {
      offsetX: e.clientX - (r.left - sRect.left),
      offsetY: e.clientY - (r.top - sRect.top)
    };
    chromeEl.classList.add('dragging');
    bringToFront();
    e.preventDefault();
  });
  document.addEventListener('mousemove', (e) => {
    if (!drag) return;
    const surface = win.offsetParent || win.parentElement;
    const sRect = surface.getBoundingClientRect();
    const r = win.getBoundingClientRect();
    let x = e.clientX - drag.offsetX;
    let y = e.clientY - drag.offsetY;
    x = Math.max(-r.width + 120, Math.min(sRect.width - 120, x));
    y = Math.max(0, Math.min(sRect.height - 60, y));
    win.style.left = x + 'px';
    win.style.top = y + 'px';
  });
  document.addEventListener('mouseup', () => {
    if (drag) { chromeEl.classList.remove('dragging'); drag = null; }
  });

  // ----- Resize via 8 handles -----
  const MIN_W = 540, MIN_H = 360;
  let rs = null;
  win.querySelectorAll('.resize-handle').forEach(h => {
    h.addEventListener('mousedown', (e) => {
      e.stopPropagation();
      e.preventDefault();
      const surface = win.offsetParent || win.parentElement;
      const sRect = surface.getBoundingClientRect();
      const r = win.getBoundingClientRect();
      rs = {
        dir: h.dataset.resize,
        startX: e.clientX, startY: e.clientY,
        startW: r.width, startH: r.height,
        startL: r.left - sRect.left,
        startT: r.top - sRect.top,
        sRect
      };
      win.classList.add('resizing');
      document.body.style.cursor = getComputedStyle(h).cursor;
      bringToFront();
    });
  });
  document.addEventListener('mousemove', (e) => {
    if (!rs) return;
    const dx = e.clientX - rs.startX, dy = e.clientY - rs.startY;
    let W = rs.startW, H = rs.startH, L = rs.startL, T = rs.startT;
    if (rs.dir.includes('e')) W = rs.startW + dx;
    if (rs.dir.includes('s')) H = rs.startH + dy;
    if (rs.dir.includes('w')) { W = rs.startW - dx; L = rs.startL + dx; }
    if (rs.dir.includes('n')) { H = rs.startH - dy; T = rs.startT + dy; }
    if (W < MIN_W) { if (rs.dir.includes('w')) L = rs.startL + (rs.startW - MIN_W); W = MIN_W; }
    if (H < MIN_H) { if (rs.dir.includes('n')) T = rs.startT + (rs.startH - MIN_H); H = MIN_H; }
    // Browser may extend behind the dock — clamp only to the desktop surface
    L = Math.max(0, Math.min(rs.sRect.width - W, L));
    T = Math.max(0, Math.min(rs.sRect.height - H, T));
    win.style.left = L + 'px';
    win.style.top = T + 'px';
    win.style.width = W + 'px';
    win.style.height = H + 'px';
  });
  document.addEventListener('mouseup', () => {
    if (rs) { rs = null; win.classList.remove('resizing'); document.body.style.cursor = ''; }
  });

  // Brands dropdown
  document.querySelectorAll('.site-dropdown-item[data-brand-url]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-chip-url]');
      if (chip) {
        openUrl(chip.dataset.chipUrl, chip.dataset.chipHost || hostFromUrl(chip.dataset.chipUrl));
      } else if (btn.dataset.brandApp) {
        // Brands with a dock app open the app; its Website button loads the site in the browser
        if (isPhone()) openPhoneApp(btn.dataset.brandApp);
        else {
          if (window.scrollY !== laptopTop()) window.scrollTo({ top: laptopTop(), behavior: 'smooth' });
          if (typeof openDesktopApp === 'function') openDesktopApp(btn.dataset.brandApp, document.querySelector(`.dock-icon[data-app="${btn.dataset.brandApp}"]`) || btn);
        }
      } else {
        openUrl(btn.dataset.brandUrl, btn.dataset.brandName);
      }
      const dd = btn.closest('.site-nav-item.has-dropdown');
      if (dd) dd.classList.remove('open');
    });
  });

  // Phone layout has no laptop to open things in: sites open in a new tab, apps open as sheets
  const isPhone = () => window.matchMedia('(max-width: 767px)').matches;
  const openExternal = (url) => window.open(url, '_blank', 'noopener');
  const openPhoneApp = (key) => {
    const icon = document.querySelector(`.mobile-app[data-app="${key}"] .mobile-icon`) || document.getElementById('siteMenuBtn');
    if (typeof openMobileApp === 'function') openMobileApp(key, icon);
  };

  // URL triggers (Media → Forbes, Resources / footer → newsletter). They open in the laptop's
  // browser; on phones there is no laptop, so they open in a new tab. Footer links are real
  // anchors, so on phones the anchor's own href does the work.
  document.querySelectorAll('[data-nav-url]').forEach(el => {
    el.addEventListener('click', (e) => {
      // No real href on these links, so a host that opens links itself has nothing to open in a new tab
      e.preventDefault();
      if (isPhone()) { openExternal(el.dataset.navUrl); return; }
      // From further down the page, bring the laptop back into view first
      if (window.scrollY !== laptopTop()) window.scrollTo({ top: laptopTop(), behavior: 'smooth' });
      openUrl(el.dataset.navUrl, el.dataset.navHost);
      const dd = el.closest('.site-nav-item.has-dropdown');
      if (dd) dd.classList.remove('open');
    });
  });

  // ----- Newsletter embed (Substack) -----
  // The form is Substack's own iframe. Where the host page forbids third-party frames the
  // browser reports it, and the card swaps to a plain link instead of sitting empty.
  document.addEventListener('securitypolicyviolation', (e) => {
    const dir = e.effectiveDirective || e.violatedDirective || '';
    if (!/^(frame-src|child-src)/.test(dir)) return;
    const host = frameHost(e.blockedURI);
    if (!host) return;
    blockedFrameHosts.add(host);
    // Embeds of that site (page section and browser embed page) switch to their link card
    document.querySelectorAll('iframe[data-src]').forEach(f => {
      if (frameHost(f.dataset.src) === host) f.parentElement.classList.add('is-blocked');
    });
    // A browser tab trying to show that site gets the message instead of an error page
    const t = active();
    if (t && entry(t).url && !EMBED_PAGES[entry(t).url] && frameHost(entry(t).url) === host) showFrameRefused(t);
  });
  // Substack embeds: transparent, plus Substack's light text (light=1) when the site is dark.
  // A theme change reloads any embed already showing so its text stays readable.
  const syncSubstackEmbeds = () => {
    const src = 'https://vpvg.substack.com/embed?transparent=1' +
      (document.documentElement.getAttribute('data-theme') === 'dark' ? '&light=1' : '');
    document.querySelectorAll('iframe[data-substack]').forEach(f => {
      if (f.dataset.src === src) return;
      f.dataset.src = src;
      if (f.getAttribute('src')) f.src = src;
    });
  };
  syncSubstackEmbeds();
  new MutationObserver(syncSubstackEmbeds).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  // ----- Substack window -----
  // Substack opens in a browser window of its own, so it can be its own size: a post shows
  // Substack's post card at its native 550px width (cover, title, Read on Substack), and the
  // subscribe page shows the 480x320 signup embed. The main browser keeps its size for other sites.
  const SUBSTACK_POST = { w: 550 + 24, h: 622 + 24 };   // Substack's post card at 550px (626 tall, less its clipped border) plus the page's padding
  const SUBSTACK_SIGNUP = { w: 560, h: 380 };   // 480x320 signup embed plus the page's padding
  const sw = document.createElement('div');
  sw.className = 'browser-window substack-window';
  sw.id = 'substackWindow';
  sw.innerHTML = `
    <div class="browser-chrome">
      <div class="browser-tab-strip">
        <div class="browser-traffic">
          <span class="tl close" title="Close"></span><span class="tl min" title="Minimize"></span><span class="tl max" title="Full screen"></span>
        </div>
        <div class="browser-tabs-container"><div class="browser-tab active"><img class="tab-favicon" src="" alt=""><div class="tab-title"></div><div class="tab-close" title="Close tab">✕</div></div></div>
      </div>
      <div class="browser-toolbar">
        <button class="browser-tool-btn disabled" title="Back" aria-label="Back" disabled><svg viewBox="0 0 24 24"><path d="M15 18 L9 12 L15 6"/></svg></button>
        <button class="browser-tool-btn disabled" title="Forward" aria-label="Forward" disabled><svg viewBox="0 0 24 24"><path d="M9 6 L15 12 L9 18"/></svg></button>
        <button class="browser-tool-btn sw-reload" title="Reload" aria-label="Reload"><svg viewBox="0 0 24 24"><path d="M3 12 A9 9 0 1 1 12 21"/><path d="M3 4 L3 12 L11 12"/></svg></button>
        <div class="browser-url-bar">
          <span class="browser-site-info" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="8" cy="8" r="2.4"/><path d="M13 8h7"/><circle cx="16" cy="16" r="2.4"/><path d="M4 16h7"/></svg></span>
          <input type="text" readonly value="" aria-label="Address">
        </div>
      </div>
    </div>
    <div class="browser-content">
      <div class="substack-post-page"><div class="substack-card">
        <iframe class="substack-frame" title="Substack post" scrolling="no" referrerpolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>
      </div></div>
      <div class="browser-embed-page">
        <div class="browser-embed">
          <iframe data-substack width="480" height="320" style="border: 0; background: transparent" frameborder="0" scrolling="no" title="Subscribe to Vincent's Substack"></iframe>
        </div>
      </div>
    </div>
    ${['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'].map(d => `<div class="resize-handle resize-${d}" data-resize="${d}"></div>`).join('')}`;
  win.after(sw);
  // Same fallback card as the main browser's signup page, for when Substack can't be framed
  const fallback = embedBox && embedBox.querySelector('.browser-embed-fallback');
  if (fallback) sw.querySelector('.browser-embed').appendChild(fallback.cloneNode(true));
  syncSubstackEmbeds();
  const swPill = restorePill.cloneNode(true);
  swPill.id = 'substackRestorePill';
  swPill.classList.add('substack-restore-pill');
  swPill.title = 'Restore Substack';
  swPill.querySelector('.brp-label').textContent = 'Substack';
  swPill.querySelector('.brp-icon').innerHTML = `<img src="${faviconSrcFor('vpvg.substack.com')}" alt="" width="14" height="14" style="border-radius:3px">`;
  restorePill.after(swPill);

  const swChrome = sw.querySelector('.browser-chrome');
  const swPost = sw.querySelector('.substack-frame');
  const swPostPage = sw.querySelector('.substack-post-page');
  // Substack's post card is always white with a grey 1px border and rounded corners, inside a white
  // page. The card box clips that border and the page's white corners away, so the card sits on the
  // window's own background (dark or light). The embed posts its height, which the clip follows.
  window.addEventListener('message', (e) => {
    if (e.source !== swPost.contentWindow || !e.data || typeof e.data.iframeHeight !== 'number' || !swPost.offsetWidth) return;   // hidden: it measures 0 wide
    sw.style.setProperty('--card-h', Math.max(100, e.data.iframeHeight - 4) + 'px');
  });
  const swSignupPage = sw.querySelector('.browser-embed-page');
  const swSignup = swSignupPage.querySelector('iframe');
  const swUrl = sw.querySelector('input');
  let swKind = null, swAddr = '';
  const swFront = () => { if (typeof windowManager !== 'undefined') sw.style.zIndex = ++windowManager.topZ; };
  function swFit(kind) {
    const surface = sw.offsetParent || sw.parentElement;
    const W = surface.clientWidth, H = surface.clientHeight;
    const size = kind === 'post' ? SUBSTACK_POST : SUBSTACK_SIGNUP;
    const chromeH = swChrome.offsetHeight || 80;
    const w = Math.min(size.w, W - 2 * WIN_MARGIN);
    const h = Math.min(size.h + chromeH, H - WIN_DOCK - 24);
    sw.style.width = w + 'px';
    sw.style.height = h + 'px';
    sw.style.left = Math.round((W - w) / 2) + 'px';
    sw.style.top = Math.max(12, Math.round((H - WIN_DOCK - h) / 2)) + 'px';
    clampWindow(sw);
  }
  function swLoad(reload) {
    const post = frameSrc(swAddr);
    swPostPage.style.display = swKind === 'post' ? '' : 'none';
    swSignupPage.classList.toggle('show', swKind !== 'post');
    if (swKind === 'post') {
      if (reload || swPost.dataset.at !== post) { swPost.dataset.at = post; swPost.src = post; }
    } else if (!swSignupPage.querySelector('.browser-embed').classList.contains('is-blocked') && (reload || !swSignup.getAttribute('src'))) {
      swSignup.src = swSignup.dataset.src;
    }
  }
  function openSubstack(url) {
    const kind = frameSrc(url) !== url ? 'post' : 'signup';
    const wasShowing = sw.classList.contains('open') && !sw.classList.contains('minimized');
    if (sw.classList.contains('minimized')) { sw.classList.remove('minimized'); swPill.classList.remove('show'); }
    if (!sw.classList.contains('open')) sw.classList.add('open');
    // Sized for what it shows each time it opens; once open, a size the visitor chose is kept
    // unless the page changes between a post and the signup form
    if (!wasShowing || kind !== swKind || !sw.style.width) { if (!fullScreen.is(sw)) swFit(kind); }
    swKind = kind; swAddr = url;
    const host = hostFromUrl(url);
    sw.querySelector('.tab-favicon').src = faviconSrcFor(host);
    sw.querySelector('.tab-title').textContent = kind === 'post' ? (document.querySelector('.wg-news-title')?.textContent.trim() || brandTitleFor(host)) : brandTitleFor(host);
    swUrl.dataset.full = url;
    swUrl.value = document.activeElement === swUrl ? url : simpleAddress(url);
    swLoad(false);
    swFront();
    window.scrollTo({ top: laptopTop(), behavior: 'smooth' });
  }
  function closeSubstack() {
    fullScreen.release(sw);
    sw.classList.remove('open', 'minimized');
    swPill.classList.remove('show');
  }
  swUrl.addEventListener('focus', () => { swUrl.value = swUrl.dataset.full || ''; swUrl.select(); });
  swUrl.addEventListener('blur', () => { swUrl.value = simpleAddress(swUrl.dataset.full); });
  sw.querySelector('.tl.close').addEventListener('click', (e) => { e.stopPropagation(); closeSubstack(); });
  sw.querySelector('.tab-close').addEventListener('click', (e) => { e.stopPropagation(); closeSubstack(); });
  sw.querySelector('.tl.min').addEventListener('click', (e) => {
    e.stopPropagation(); fullScreen.release(sw); sw.classList.add('minimized'); swPill.classList.add('show');
  });
  sw.querySelector('.tl.max').addEventListener('click', (e) => { e.stopPropagation(); fullScreen.toggle(sw); });
  sw.querySelector('.sw-reload').addEventListener('click', () => swLoad(true));
  swPill.addEventListener('click', () => { sw.classList.remove('minimized'); swPill.classList.remove('show'); swFront(); });
  sw.addEventListener('mousedown', swFront);
  // Drag by the header, resize by the edges (the same rules as the main browser)
  let swDrag = null, swRs = null;
  swChrome.addEventListener('mousedown', (e) => {
    if (e.target.closest('button, input, .tab-close, .tl, .resize-handle') || fullScreen.is(sw)) return;
    const sR = (sw.offsetParent || sw.parentElement).getBoundingClientRect(), r = sw.getBoundingClientRect();
    swDrag = { x: e.clientX - (r.left - sR.left), y: e.clientY - (r.top - sR.top) };
    swChrome.classList.add('dragging'); e.preventDefault();
  });
  sw.querySelectorAll('.resize-handle').forEach(hd => hd.addEventListener('mousedown', (e) => {
    if (fullScreen.is(sw)) return;
    e.stopPropagation(); e.preventDefault();
    const sR = (sw.offsetParent || sw.parentElement).getBoundingClientRect(), r = sw.getBoundingClientRect();
    swRs = { dir: hd.dataset.resize, x: e.clientX, y: e.clientY, w: r.width, h: r.height, l: r.left - sR.left, t: r.top - sR.top, sR };
    sw.classList.add('resizing'); document.body.style.cursor = getComputedStyle(hd).cursor;
  }));
  document.addEventListener('mousemove', (e) => {
    if (swDrag) {
      const sR = (sw.offsetParent || sw.parentElement).getBoundingClientRect(), r = sw.getBoundingClientRect();
      sw.style.left = Math.max(-r.width + 120, Math.min(sR.width - 120, e.clientX - swDrag.x)) + 'px';
      sw.style.top = Math.max(0, Math.min(sR.height - 60, e.clientY - swDrag.y)) + 'px';
    }
    if (swRs) {
      const MIN_SW = 320, MIN_SH = 260, dx = e.clientX - swRs.x, dy = e.clientY - swRs.y, d = swRs.dir;
      let W = swRs.w, H = swRs.h, L = swRs.l, T = swRs.t;
      if (d.includes('e')) W += dx;
      if (d.includes('s')) H += dy;
      if (d.includes('w')) { W -= dx; L += dx; }
      if (d.includes('n')) { H -= dy; T += dy; }
      if (W < MIN_SW) { if (d.includes('w')) L = swRs.l + swRs.w - MIN_SW; W = MIN_SW; }
      if (H < MIN_SH) { if (d.includes('n')) T = swRs.t + swRs.h - MIN_SH; H = MIN_SH; }
      L = Math.max(0, Math.min(swRs.sR.width - W, L));
      T = Math.max(0, Math.min(swRs.sR.height - H, T));
      Object.assign(sw.style, { left: L + 'px', top: T + 'px', width: W + 'px', height: H + 'px' });
    }
  });
  document.addEventListener('mouseup', () => {
    if (swDrag) { swDrag = null; swChrome.classList.remove('dragging'); }
    if (swRs) { swRs = null; sw.classList.remove('resizing'); document.body.style.cursor = ''; }
  });
  const newsBox = document.getElementById('newsletterEmbed');
  if (newsBox) {
    const newsFrame = newsBox.querySelector('iframe');
    newsFrame.addEventListener('error', () => newsBox.classList.add('is-blocked'));
    // Substack's embed is heavy (≈1 MB of script, plus its cookies): load it only as the
    // newsletter section nears the viewport, not with the page
    const loadNews = () => { if (!newsFrame.getAttribute('src')) newsFrame.src = newsFrame.dataset.src; };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => {
        if (es.some(e => e.isIntersecting)) { io.disconnect(); loadNews(); }
      }, { rootMargin: '300px 0px' });
      io.observe(newsBox);
    } else loadNews();
  }

  // ----- Phone menu (hamburger) -----
  const menuBtn = document.getElementById('siteMenuBtn');
  const mMenu = document.getElementById('siteMobileMenu');
  const mMore = document.getElementById('mTabMore');
  let setMobileMenu = () => {};
  if (menuBtn && mMenu) {
    const brandsBox = document.getElementById('siteMobileBrands');
    document.querySelectorAll('.site-dropdown .site-dropdown-item[data-brand-url]').forEach(item => {
      const row = item.cloneNode(true);
      row.removeAttribute('role');   // a menu item on the desktop dropdown; a plain button here
      brandsBox.appendChild(row);
      // A pill nested inside a row is too small and too close to the row's own text to tap
      // reliably, so on phones it becomes a label and its link gets a full-width row of its own.
      const chip = row.querySelector('[data-chip-url]');
      if (chip) {
        const link = document.createElement('button');
        link.className = 'site-mobile-link site-mobile-sublink';
        link.dataset.mUrl = chip.dataset.chipUrl;
        link.innerHTML = 'Read the acquisition announcement <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>';
        brandsBox.appendChild(link);
        ['data-chip-url', 'data-chip-host', 'role', 'tabindex'].forEach(a => chip.removeAttribute(a));
      }
    });
    const setMenu = (open) => {
      mMenu.classList.toggle('open', open);
      menuBtn.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (mMore) {
        mMore.setAttribute('aria-expanded', String(open));
        mMore.setAttribute('aria-label', open ? 'Close menu' : 'More');
      }
      mMenu.setAttribute('aria-hidden', String(!open));
      mMenu.inert = !open;   // closed menu's links can't take focus
      if (open) document.documentElement.classList.remove('m-nav-compact');
    };
    setMobileMenu = setMenu;
    const toggleMenu = (e) => {
      if (e) { e.preventDefault(); e.stopPropagation(); }
      setMenu(!mMenu.classList.contains('open'));
    };
    menuBtn.addEventListener('click', toggleMenu);
    if (mMore) mMore.addEventListener('click', toggleMenu);
    mMenu.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-chip-url]');
      const brand = e.target.closest('[data-brand-url]');
      const link = e.target.closest('.site-mobile-link');
      if (chip) openExternal(chip.dataset.chipUrl);
      else if (brand && brand.dataset.brandApp) openPhoneApp(brand.dataset.brandApp);
      else if (brand) openExternal(brand.dataset.brandUrl);
      else if (link && link.dataset.mUrl) openExternal(link.dataset.mUrl);
      else if (link && link.dataset.mApp) openPhoneApp(link.dataset.mApp);
      else return;
      setMenu(false);
    });
    document.addEventListener('click', (e) => {
      if (!mMenu.contains(e.target) && !menuBtn.contains(e.target) && !(mMore && mMore.contains(e.target))) setMenu(false);
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
    window.addEventListener('resize', () => { if (!isPhone()) setMenu(false); });
    // Opening the account menu closes this one (its own handler stops the click from bubbling)
    const av = document.getElementById('siteAvatarBtn');
    if (av) av.addEventListener('click', () => setMenu(false));
  }


  // ----- Phone tab bar (Liquid Glass) -----
  (function initTabbar() {
    const bar = document.getElementById('mTabbar');
    if (!bar) return;
    const ind = bar.querySelector('.m-tab-indicator');
    const tabs = [...bar.querySelectorAll('.m-tab')];
    const setActive = (key) => {
      const i = Math.max(0, tabs.findIndex(x => x.dataset.mTab === key));
      const t = tabs[i];
      tabs.forEach(x => x.toggleAttribute('aria-current', x === t)); t.setAttribute('aria-current', 'page');
      bar.style.setProperty('--tab-i', String(i));
      ind.style.opacity = '1';
    };
    const setCompact = (on) => document.documentElement.classList.toggle('m-nav-compact', !!on);
    let pinned = null;   // a tab that opened a sheet stays selected until the sheet closes
    const fromScroll = () => {
      if (pinned) return;
      const n = document.getElementById('newsletter');
      const nr = n && n.getBoundingClientRect();
      const inNews = nr && nr.top < innerHeight * 0.6 && nr.bottom > innerHeight * 0.35;
      setActive(inNews ? 'newsletter' : 'home');
    };
    let lastY = Math.max(0, window.scrollY), accum = 0;
    const onScrollDir = () => {
      if (!isPhone() || document.documentElement.classList.contains('sheet-open')) return;
      if (mMenu && mMenu.classList.contains('open')) { setCompact(false); return; }
      const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const rawY = window.scrollY;
      // Ignore iOS elastic rubber-band overscroll past the bottom edge
      if (rawY > maxY) { lastY = maxY; accum = 0; return; }
      const y = Math.max(0, rawY);
      if (y <= 32) { setCompact(false); lastY = y; accum = 0; return; }
      const dy = y - lastY;
      lastY = y;
      if (!dy) return;
      if ((dy > 0 && accum < 0) || (dy < 0 && accum > 0)) accum = 0;
      accum += dy;
      if (accum >= 18 && y > 48) { setCompact(true); accum = 0; }
      else if (accum <= -12) { setCompact(false); accum = 0; }
    };
    tabs.forEach(t => t.addEventListener('click', (e) => {
      const k = t.dataset.mTab;
      setMobileMenu(false);
      if (k === 'home') { e.preventDefault(); pinned = null; setCompact(false); window.scrollTo({ top: 0, behavior: 'smooth' }); setActive('home'); }
      else if (k === 'newsletter') { e.preventDefault(); pinned = null; document.getElementById('newsletter').scrollIntoView({ behavior: 'smooth', block: 'start' }); setActive('newsletter'); }
      else { pinned = k; setActive(k); }
    }));
    // When the sheet closes, go back to the tab for where the page is
    new MutationObserver(() => { if (!document.documentElement.classList.contains('sheet-open') && pinned) { pinned = null; fromScroll(); } })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    addEventListener('scroll', fromScroll, { passive: true });
    addEventListener('scroll', onScrollDir, { passive: true });
    addEventListener('resize', () => { fromScroll(); if (!isPhone()) setCompact(false); });
    setTimeout(fromScroll, 300);
  })();

  // ----- Avatar dropdown menu (shadcn-style) with theme switcher -----
  const avatarBtn = document.getElementById('siteAvatarBtn');
  const avatarMenu = document.getElementById('avatarMenu');
  if (avatarBtn && avatarMenu) {
    const closeAvatarMenu = () => {
      avatarMenu.classList.remove('open');
      avatarBtn.setAttribute('aria-expanded', 'false');
      avatarMenu.setAttribute('aria-hidden', 'true');
      avatarMenu.inert = true;
    };
    const openAvatarMenu = () => {
      avatarMenu.classList.add('open');
      avatarBtn.setAttribute('aria-expanded', 'true');
      avatarMenu.setAttribute('aria-hidden', 'false');
      avatarMenu.inert = false;
    };
    avatarBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (avatarMenu.classList.contains('open')) closeAvatarMenu();
      else openAvatarMenu();
    });
    document.addEventListener('click', (e) => {
      if (!avatarMenu.contains(e.target) && !avatarBtn.contains(e.target)) closeAvatarMenu();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && avatarMenu.classList.contains('open')) closeAvatarMenu();
    });
    // Theme radio-group behavior
    function applyAvatarTheme(mode, persist) {
      if (mode !== 'light' && mode !== 'dark' && mode !== 'system') mode = 'dark';
      if (persist) { try { localStorage.setItem('vpvg.theme', mode); } catch (e) {} }
      if (mode === 'system') {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
      } else {
        document.documentElement.setAttribute('data-theme', mode);
      }
      document.documentElement.setAttribute('data-theme-source', mode);
      // Account menu Theme row shows the icon of the current setting
      const themeIcon = document.getElementById('avatarThemeIcon');
      const src = document.querySelector('[data-footer-theme="' + mode + '"] svg');
      if (themeIcon && src) themeIcon.innerHTML = src.outerHTML;
      // Keep the laptop's Control Center "Dark Mode" tile in step
      const ccIcon = document.querySelector('[data-cc-icon]'), ccSub = document.querySelector('[data-cc-sub]');
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (ccIcon) ccIcon.classList.toggle('off', !isDark);
      if (ccSub) ccSub.textContent = isDark ? 'On' : 'Off';
      // Keep the footer switcher in step
      document.querySelectorAll('[data-footer-theme]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.footerTheme === mode)));
      avatarMenu.querySelectorAll('[data-avatar-theme]').forEach(b => {
        b.classList.toggle('active', b.dataset.avatarTheme === mode);
        b.setAttribute('aria-checked', b.dataset.avatarTheme === mode ? 'true' : 'false');
      });
    }
    avatarMenu.querySelectorAll('[data-avatar-theme]').forEach(b => {
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        applyAvatarTheme(b.dataset.avatarTheme, true);
        closeAvatarMenu();
      });
    });
    window.vpvSetTheme = (m) => applyAvatarTheme(m, true);
    // Start from the visitor's saved choice (set in <head> before paint); dark for first-time visitors
    applyAvatarTheme(document.documentElement.getAttribute('data-theme-source') || 'dark');
    // In System mode, follow the OS live (e.g. macOS switching to dark at sunset)
    try {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const onOsChange = () => { if (document.documentElement.getAttribute('data-theme-source') === 'system') applyAvatarTheme('system'); };
      mq.addEventListener ? mq.addEventListener('change', onOsChange) : mq.addListener(onOsChange);
    } catch (e) {}
    // Another open tab changed the setting: match it
    window.addEventListener('storage', (e) => { if (e.key === 'vpvg.theme' && e.newValue) applyAvatarTheme(e.newValue); });
    // Footer theme switcher uses the same setting as the account menu
    document.querySelectorAll('[data-footer-theme]').forEach(b => b.addEventListener('click', () => applyAvatarTheme(b.dataset.footerTheme, true)));
    // Status and Privacy/Terms: close the menu and let the link / Files handler run
    avatarMenu.querySelectorAll('#avatarStatus, [data-avatar-action="legal"]').forEach(el => el.addEventListener('click', () => closeAvatarMenu()));
  }
  // App triggers (About VPVG → About, Ask VPVG → Terminal)
  document.querySelectorAll('[data-nav-app]').forEach(el => {
    el.addEventListener('click', (e) => {
      if (el.tagName === 'A') e.preventDefault();
      const key = el.dataset.navApp;
      if (isPhone()) { openPhoneApp(key); return; }
      window.scrollTo({ top: laptopTop(), behavior: 'smooth' });
      const dockIcon = document.querySelector(`.dock-icon[data-app="${key}"]`);
      const anchor = dockIcon || el;
      if (typeof openDesktopApp === 'function') openDesktopApp(key, anchor);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && win.classList.contains('open')) closeBrowser();
  });
})();

// ============================================================
// TIME MACHINE TIMELINE
// Same magnification math as the dock, Y axis, on the right edge.
// Scoped to the desktop surface — mouse Y is relative to it.
// ============================================================
(function setupTimeMachine() {
  const container = document.getElementById('historyTimeline');
  if (!container) return;

  // Mock VPV Group history: one entry every 2 "days" back from now.
  function generateMockHistory() {
    const now = Date.now();
    const entries = [];
    for (let i = 0; i < 100; i++) {
      entries.push(now - i * 1000 * 60 * 60 * 36); // every 1.5 days
    }
    return entries.reverse();
  }

  function draw() {
    const surface = container.parentElement;
    const surfaceRect = surface.getBoundingClientRect();
    const h = surfaceRect.height;
    const elH = parseFloat(getComputedStyle(container).getPropertyValue('--element-height-unitless')) || 2;
    const gap = parseFloat(getComputedStyle(container).getPropertyValue('--gap-unitless')) || 10;
    const maxItems = Math.max(10, Math.floor((h - 80) / (elH + gap)));
    const all = generateMockHistory();
    const shown = all.slice(-maxItems);

    container.style.setProperty('--items', shown.length);
    // Center the timeline vertically within the desktop surface
    const totalH = (elH + gap) * shown.length;
    const localTop = Math.max(20, (h - totalH) / 2);
    container.style.top = localTop + 'px';
    // The CSS magnification math uses viewport-relative --y, so container-top
    // must also be viewport-relative.
    const viewportTop = surfaceRect.top + localTop;
    container.style.setProperty('--container-top', viewportTop + 'px');

    const options = {
      weekday: 'short', day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit', hour12: false
    };
    container.innerHTML = shown.map((ts, i) => {
      const formatted = new Intl.DateTimeFormat(undefined, options).format(new Date(ts));
      return `
        <div class="history-entry" style="--index: ${i}">
          <div class="history-bar">
            <div class="history-date">${formatted}</div>
          </div>
        </div>`;
    }).join('');
  }

  let cachedRect = null;

  function refreshContainerTop() {
    const surface = container.parentElement;
    if (!surface) return;
    const sRect = surface.getBoundingClientRect();
    const localTop = parseFloat(container.style.top) || 0;
    container.style.setProperty('--container-top', (sRect.top + localTop) + 'px');
  }

  function onMove(e) {
    const surface = container.parentElement;
    if (!surface) return;
    const sRect = surface.getBoundingClientRect();
    const x = e.clientX;
    const y = e.clientY;

    // Only engage when cursor is over the desktop surface
    if (y < sRect.top || y > sRect.bottom || x < sRect.left || x > sRect.right) {
      if (container.classList.contains('hover')) container.classList.remove('hover');
      return;
    }

    const hasHover = container.classList.contains('hover');
    if (!hasHover) {
      refreshContainerTop();
      cachedRect = container.getBoundingClientRect();
    }

    // Engage hover when cursor is near the right edge of the desktop surface
    const rightEdge = sRect.right;
    const nearRight = x > rightEdge - 50;

    if (hasHover && (x < rightEdge - 100 || y < cachedRect.top - 30 || y > cachedRect.bottom + 30)) {
      container.classList.remove('hover');
    } else if (!hasHover && nearRight && y > cachedRect.top - 30 && y < cachedRect.bottom + 30) {
      container.classList.add('hover');
    }

    container.style.setProperty('--y', y);
  }

  window.addEventListener('scroll', refreshContainerTop, true);

  draw();
  window.addEventListener('resize', draw);
  document.addEventListener('mousemove', onMove);
})();

// Vercel-style: header gets background when scrolled past a threshold
(function() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const onScroll = () => {
    if (window.scrollY > 8) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();



// ============================================================
// LAPTOP TIP — follows the pointer over the laptop screen until the first click inside it
// ============================================================
(function setupScreenTip() {
  const screen = document.querySelector('.desktop-view .screen');
  if (!screen || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const KEY = 'vpvg.tip.laptop';
  try { if (localStorage.getItem(KEY) === 'done') return; } catch (e) {}

  const tip = document.createElement('div');
  tip.className = 'screen-tip';
  tip.setAttribute('role', 'tooltip');
  tip.innerHTML =
    '<span class="screen-tip-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="14" width="18" height="6" rx="2.5"/><path d="M7 17h.01M12 17h.01M17 17h.01"/><path d="M12 4v6M9.5 7.5 12 10l2.5-2.5"/></svg></span>' +
    '<span><div class="screen-tip-title">This laptop really works</div>' +
    '<div class="screen-tip-text">Click an app in the dock to open it.</div></span>';
  screen.appendChild(tip);

  // Distance from the pointer to the tip's arrow: more below it, where the cursor itself hangs
  const GAP_ABOVE = 18, GAP_BELOW = 34;
  let x = 0, y = 0, frame = 0, done = false;
  // During the scroll intro the tip waits until the laptop is free to use (not moving, no tour)
  const allowed = () => !window.vpvIntro || window.vpvIntro.phase === 'try' || window.vpvIntro.phase === 'after';
  let px = -1, py = -1;   // last pointer position in the window, to show the tip where it already is
  document.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { px = e.clientX; py = e.clientY; } }, { passive: true });
  function moveTo(cx, cy) {
    const r = screen.getBoundingClientRect();
    if (cx < r.left || cx > r.right || cy < r.top || cy > r.bottom) return false;
    // The screen can be scaled a hair (laptop hover); map back to its own pixels
    x = (cx - r.left) * (screen.clientWidth / r.width);
    y = (cy - r.top) * (screen.clientHeight / r.height);
    return true;
  }
  function place() {
    frame = 0;
    const W = screen.clientWidth, H = screen.clientHeight;
    const w = tip.offsetWidth, h = tip.offsetHeight;
    // Below and to the right of the pointer; flip above near the dock, left near the right edge
    const above = y + GAP_BELOW + h > H - 8 || y > H * 0.62;
    const left = x + w - 21 > W - 8;
    const tx = left ? x - w + 21 : x - 21;
    const ty = above ? y - GAP_ABOVE - h : y + GAP_BELOW;
    tip.classList.toggle('is-above', above);
    tip.classList.toggle('is-left', left);
    tip.style.transform = `translate3d(${Math.round(Math.max(8, Math.min(W - w - 8, tx)))}px, ${Math.round(ty)}px, 0)`;
  }
  screen.addEventListener('pointermove', (e) => {
    if (done || e.pointerType !== 'mouse' || !allowed()) return;
    if (!moveTo(e.clientX, e.clientY)) return;
    if (!frame) frame = requestAnimationFrame(place);
    if (!tip.classList.contains('is-visible')) { place(); tip.classList.add('is-visible'); }
  });
  screen.addEventListener('pointerleave', () => { if (!done) tip.classList.remove('is-visible'); });
  // Scroll intro: hide while the laptop moves or the tour runs; when it's time to try the laptop,
  // show it right away if the pointer is already over the screen (scrolling doesn't move the pointer)
  document.addEventListener('vpv-intro', () => {
    if (done) return;
    if (!allowed()) { tip.classList.remove('is-visible'); return; }
    if (window.vpvIntro.phase === 'try' && moveTo(px, py)) { place(); tip.classList.add('is-visible'); }
  });
  // First click anywhere on the screen: fade out, and don't show it again on later visits
  screen.addEventListener('pointerdown', () => {
    if (done) return;
    done = true;
    tip.classList.add('is-dismissed');
    tip.classList.remove('is-visible');
    try { localStorage.setItem(KEY, 'done'); } catch (e) {}
    setTimeout(() => tip.remove(), 450);
  }, true);
})();


// ============================================================
// DESKTOP DRAG-SELECT — click and drag on an empty part of the desktop draws a selection
// rectangle, as in macOS Finder
// ============================================================
(function setupDesktopSelect() {
  const surface = document.getElementById('desktopSurface');
  if (!surface) return;
  let box = null, start = null, scale = 1, origin = null;
  const local = (e) => ({ x: (e.clientX - origin.left) * scale, y: (e.clientY - origin.top) * scale });
  surface.addEventListener('pointerdown', (e) => {
    // Empty desktop only (widgets, windows, dock and overlays are their own targets); mouse or pen
    if (e.target !== surface || e.button !== 0 || e.pointerType === 'touch') return;
    origin = surface.getBoundingClientRect();
    scale = surface.clientWidth / origin.width;   // the laptop can be scaled a hair on hover
    start = local(e);
    e.preventDefault();
    surface.setPointerCapture(e.pointerId);
  });
  surface.addEventListener('pointermove', (e) => {
    if (!start) return;
    const p = local(e);
    const W = surface.clientWidth, H = surface.clientHeight;
    const x = Math.max(0, Math.min(W, p.x)), y = Math.max(0, Math.min(H, p.y));
    if (!box) {
      if (Math.hypot(x - start.x, y - start.y) < 3) return;   // a plain click draws nothing
      box = document.createElement('div');
      box.className = 'desk-select';
      surface.appendChild(box);
    }
    Object.assign(box.style, {
      left: Math.min(start.x, x) + 'px', top: Math.min(start.y, y) + 'px',
      width: Math.abs(x - start.x) + 'px', height: Math.abs(y - start.y) + 'px'
    });
  });
  const end = () => { start = null; if (box) { box.remove(); box = null; } };
  // A plain click (no selection box drawn) on the wallpaper toggles Show Desktop
  surface.addEventListener('pointerup', () => {
    if (start && !box && typeof window.vpvToggleShowDesktop === 'function') window.vpvToggleShowDesktop();
    end();
  });
  surface.addEventListener('pointercancel', end);
  surface.addEventListener('lostpointercapture', end);
})();

// ============================================================
// SHOW DESKTOP — as in macOS Sonoma: with windows open the widgets sit back, faded and
// monochrome; click the wallpaper and every window slides off the nearest edge while the
// widgets come forward in full colour. Click the wallpaper again (or open anything) to return.
// ============================================================
(function setupShowDesktop() {
  const surface = document.getElementById('desktopSurface');
  const widgets = document.getElementById('deskWidgets');
  if (!surface) return;
  let showing = false;
  const visibleWindows = () => [...surface.querySelectorAll('.window.open, .browser-window.open')]
    .filter(el => !el.classList.contains('minimized') && !el.classList.contains('closing'));

  function flyOff(el) {
    const W = surface.clientWidth, H = surface.clientHeight;
    const L = el.offsetLeft, T = el.offsetTop, w = el.offsetWidth, h = el.offsetHeight;
    // As in macOS, windows slide to the nearer side edge and leave a thin sliver showing
    const SLIVER = Math.max(5, Math.round(W * 0.006));
    const x = (L + w / 2 >= W / 2) ? W - L - SLIVER : -(L + w - SLIVER);
    el.style.setProperty('--fly-x', x + 'px');
    el.style.setProperty('--fly-y', '0px');
    el.classList.add('flown');
  }
  function sync() {
    if (showing && !visibleWindows().length) showing = false;
    if (widgets) widgets.classList.toggle('wg-muted', visibleWindows().length > 0 && !showing);
  }
  function enter() {
    const wins = visibleWindows();
    if (!wins.length) return;
    fullScreen.exit(true);
    showing = true;
    wins.forEach(flyOff);
    sync();
  }
  function exit() {
    showing = false;
    surface.querySelectorAll('.flown').forEach(el => el.classList.remove('flown'));
    sync();
  }
  window.vpvToggleShowDesktop = () => {
    // Not while the scroll intro is still zooming in
    const ph = window.vpvIntro && window.vpvIntro.phase;
    if (ph === 'intro' || ph === 'hold') return;
    showing ? exit() : enter();
  };
  window.vpvShowingDesktop = () => showing;
  // Clicking a window's sliver at the edge brings everything back (and does nothing else)
  surface.addEventListener('pointerdown', (e) => {
    if (!showing || !e.target.closest('.flown')) return;
    e.preventDefault(); e.stopPropagation();
    exit();
  }, true);
  // Opening any app or link brings everything back
  document.addEventListener('click', (e) => {
    if (showing && e.target.closest('.dock-icon, .menubar, .spotlight, [data-nav-url], [data-nav-app], [data-open-url], [data-brand-url], [data-bookmark], .browser-restore-pill')) setTimeout(exit, 0);
  }, true);
  // Track windows opening, closing and minimising: a window that appears while the desktop
  // is showing brings the rest back, and the widgets' muted state follows what is on screen
  new MutationObserver(() => {
    if (showing && visibleWindows().some(el => !el.classList.contains('flown'))) exit();
    else sync();
  }).observe(surface, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  sync();
})();
