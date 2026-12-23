// Page Prestations : langue, menu mobile, pluie Matrix, ligne « en direct ».
// Le français est écrit dans services.html ; seul l'anglais est ici.
(function () {
  const en = {
    nav_home: 'Home', nav_offers: 'Services', nav_method: 'How it works', nav_faq: 'FAQ', nav_about: 'About',
    nav_quote: 'Request a quote',
    hero_title: 'The platform behind this site, plugged into your project',
    hero_lead: 'AI agents read your repository and prepare the CI/CD, monitoring and infrastructure. I review and test every change. Nothing goes into your systems without your approval.',
    hero_price: 'Services from <strong>€2,000 excl. tax</strong>, final price by quote.',
    hero_cta_offers: 'See the services', hero_cta_quote: 'Request a quote',
    plug_title: 'How the agents plug in',
    plug_repo: 'Your project', plug_repo_d: 'Git repository, application, cloud or servers',
    plug_agents: 'The AI agents',
    plug_a1: 'Analysis', plug_a1d: 'reads the code and takes stock',
    plug_a2: 'Delivery', plug_a2d: 'writes the CI/CD pipeline',
    plug_a3: 'Monitoring', plug_a3d: 'prepares dashboards and alerts',
    plug_gate: 'Human check', plug_gate_d: 'I review and test, you approve',
    plug_out: 'Your platform', plug_out_d: 'Automated deployments, metrics, logs, alerts',
    offers_title: 'Services and starting prices',
    offers_intro: 'Each price is a minimum for the scope shown. The quote adjusts it to your project.',
    group_plug: 'Plug the agents into your project',
    group_platform: 'Build your platform',
    group_app: 'Transform your application',
    from: 'From', ht: 'excl. tax', ask: 'Ask for this quote',
    o1_price: '€2,000', o2_price: '€3,000', o3_price: '€3,500', o4_price: '€4,500', o5_price: '€6,000', o6_price: '€9,000', o7_price: '€15,000',
    o1_title: 'CI/CD and monitoring',
    o1_promise: 'Your code is tested, built and deployed automatically, and you see right away when something breaks.',
    o1_i1: 'GitHub Actions or GitLab CI pipeline: tests, image, scan, deployment',
    o1_i2: 'Prometheus and Grafana with dashboards and useful alerts',
    o1_i3: 'Documentation and handover to your team',
    o1_scope: 'Starting price for one application and one environment.',
    o2_title: 'Security in the delivery pipeline',
    o2_promise: 'Known vulnerabilities are found and blocked before they reach production.',
    o2_i1: 'Image scanning with Trivy and a software bill of materials (SBOM)',
    o2_i2: 'Secrets management: no more passwords in the code',
    o2_i3: 'Access rights and network rules reviewed and written in Git',
    o2_scope: 'Starting price for an existing delivery pipeline.',
    o3_title: 'Automatic incident repair',
    o3_promise: 'Recurring failures fix themselves. The others reach you with what you need to act.',
    o3_i1: 'Alerts connected to automated scenarios with n8n',
    o3_i2: 'A clear runbook for every alert',
    o3_i3: 'Failure tests before going live',
    o3_scope: 'Starting price for three scenarios, with monitoring already in place.',
    o4_title: 'Highly available databases and messaging',
    o4_promise: 'PostgreSQL and Kafka stay up when a server fails, and your backups really restore.',
    o4_i1: 'PostgreSQL with CloudNativePG, Kafka with Strimzi',
    o4_i2: 'Backups and a restore test',
    o4_i3: 'Data migration rehearsed before the real day',
    o4_scope: 'Starting price for one database or one Kafka cluster, on an existing Kubernetes.',
    o5_title: 'Kubernetes and GitOps platform',
    o5_promise: 'The same system as this site, installed in your company, on your cloud or your servers.',
    o5_i1: 'Infrastructure written with Terraform and Ansible',
    o5_i2: 'Deployments by ArgoCD, gateway and TLS certificates',
    o5_i3: 'Metrics and logs with Prometheus, Grafana and Loki',
    o5_scope: 'Starting price for one cluster. AWS, Azure, OpenStack or bare metal.',
    o6_title: 'Internal developer platform (IDP)',
    o6_promise: 'Your developers create a complete cloud-native test environment themselves, then delete it, without waiting for the operations team.',
    o6_i1: 'Environment templates: application, database, message queue',
    o6_i2: 'Creation from a portal such as Backstage or through a pull request',
    o6_i3: 'Lifetime, automatic deletion and resource limits',
    o6_scope: 'Starting price for two environment templates, on an existing Kubernetes.',
    o7_title: 'From monolith to microservices',
    o7_promise: 'We split your application one service at a time. The old version keeps running during the work.',
    o7_i1: 'Application map and splitting plan',
    o7_i2: 'First service extracted, traffic moved over step by step',
    o7_i3: 'Each service delivered with its CI/CD and monitoring',
    o7_scope: 'Starting price for the splitting plan and the first service. The next ones are quoted one by one.',
    note_title: 'How to read these prices',
    note_text: 'These are starting prices, excluding tax. The final amount depends on the size of the project, the number of applications and environments, the cloud you use and your security rules. After a first conversation, you get a written quote. Nothing starts without your approval. Your cloud hosting and subscriptions are not included.',
    method_title: 'How an engagement works',
    s1_t: 'First conversation', s1_d: 'You describe your project and what is blocking you today.',
    s2_t: 'Assessment and quote', s2_d: 'With read access, the agents analyse your repository. You get the scope, price and timeline in writing.',
    s3_t: 'Preparation', s3_d: 'The agents prepare the changes as pull requests.',
    s4_t: 'Check', s4_d: 'I review and test. You approve before the merge.',
    s5_t: 'Handover', s5_d: 'The code and documentation stay with you. I show your team how to use them.',
    proof_title: 'Check before you order',
    proof_intro: 'The reference platform runs on this site. You can watch it work.',
    p1_t: 'The live cluster', p1_d: 'Pods, databases, Kafka and alerts, read in real time.',
    p2_t: 'Automatic repair', p2_d: 'Trigger a failure and watch the system fix it.',
    p3_t: 'Resolved incidents', p3_d: 'Real problems met here, with their cause and fix.',
    p4_t: 'The code on GitHub', p4_d: 'Terraform, Ansible and Kubernetes manifests.',
    proof_honest: 'The IDP and the move to microservices are not demonstrated on this site. For the rest of my background: 13 years of experience and the CKA certification, detailed on the <a href="about.html">About</a> page.',
    faq_title: 'Common questions',
    q1: 'Do we already need to use Kubernetes?',
    a1: 'No. CI/CD and monitoring also work with regular servers or a managed service. When a service needs an existing cluster, it says so under the service.',
    q2: 'What do the AI agents do, and what do you do?',
    a2: 'The agents do the long, repetitive work: reading code, writing configuration files, preparing dashboards. I decide the architecture, review, test and answer for what is delivered.',
    q3: 'Is my code sent to an AI?',
    a3: 'The agents use online AI models, so part of your code is sent to them to be analysed. Before starting, we write down what they are allowed to read. If your code must not leave your company, say so in the first conversation.',
    q4: 'Do the agents change production on their own?',
    a4: 'No. They propose changes. Those changes are reviewed, tested and approved before they are applied.',
    q5: 'Do you work remotely?',
    a5: 'Yes, across France and Europe. On site on request.',
    contact_title: 'Let us talk about your project',
    contact_text: 'Write a few lines about what you have and what you want to get. I reply within 48 hours.',
    contact_mail: 'Send an email', contact_linkedin: 'Reach me on LinkedIn',
    footer_text: 'DevOps and cloud platforms.', footer_issues: 'Resolved incidents',
  };

  const nodes = [...document.querySelectorAll('[data-i18n]')];
  const fr = new Map(nodes.map((n) => [n, n.innerHTML]));
  let lang = 'fr';
  let live = null;

  function mailLinks() {
    document.querySelectorAll('.offer__ask').forEach((a) => {
      const key = a.dataset.offer;
      const el = key ? document.querySelector(`[data-i18n="${key}"]`) : null;
      const what = el ? el.textContent : (lang === 'fr' ? 'mon projet' : 'my project');
      const subject = (lang === 'fr' ? 'Devis : ' : 'Quote: ') + what;
      a.href = 'mailto:khalil.aliouich@gmail.com?subject=' + encodeURIComponent(subject);
    });
  }

  function showLive() {
    const out = document.getElementById('plugLive');
    if (!out || !live) return;
    out.textContent = lang === 'fr'
      ? `En ce moment sur la plateforme de ce site : ${live.ready} pods prêts sur ${live.total}${live.targets ? `, ${live.targets} cibles supervisées` : ''}.`
      : `Right now on this site's platform: ${live.ready} of ${live.total} pods ready${live.targets ? `, ${live.targets} monitored targets` : ''}.`;
    out.hidden = false;
  }

  function setLang(next, save) {
    lang = next === 'en' ? 'en' : 'fr';
    nodes.forEach((n) => { n.innerHTML = lang === 'en' ? (en[n.dataset.i18n] ?? fr.get(n)) : fr.get(n); });
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang-btn').forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));
    if (save) { try { localStorage.setItem('lang', lang); } catch (e) { /* navigation privée */ } }
    mailLinks();
    showLive();
  }

  // Même choix de langue que le reste du site.
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) { /* navigation privée */ }
  setLang(saved || ((navigator.language || 'en').startsWith('fr') ? 'fr' : 'en'), false);
  document.querySelectorAll('.lang-btn').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang, true)));

  // Menu mobile
  const nav = document.getElementById('nav');
  const burger = document.getElementById('hamburgerBtn');
  const setMenu = (open) => { nav.classList.toggle('mobile-open', open); burger.setAttribute('aria-expanded', String(open)); };
  burger.addEventListener('click', () => setMenu(!nav.classList.contains('mobile-open')));
  nav.querySelectorAll('.nav__link, .sitenav__cta').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // Ligne « en direct » : mêmes règles de comptage que l'accueil. Sans réponse, elle reste cachée.
  (async function () {
    try {
      const infra = await (await fetch('/api/infra')).json();
      if (!Array.isArray(infra.pods)) return;
      const pods = infra.pods.filter((p) => p.status !== 'Succeeded' && p.status !== 'Completed'
        && !(p.ns === 'trivy-system' && /^scan-/.test(p.name)));
      const ready = pods.filter((p) => { const [a, b] = String(p.ready || '0/0').split('/'); return p.status === 'Running' && a === b; });
      live = { ready: ready.length, total: pods.length, targets: null };
      showLive();
      const obs = await (await fetch('/api/observability/stats')).json();
      if (obs.targetsUp) { live.targets = obs.targetsUp; showLive(); }
    } catch (e) { /* la page reste complète sans ces chiffres */ }
  })();

  // Pluie Matrix, même dessin que l'accueil (js/app.js, initMatrix).
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = document.createElement('canvas');
  canvas.className = 'matrix-rain';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d');
  const CHARS = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉ0123456789ABCDEFZ:=*+-<>|';
  let w = 0, h = 0, fs = 16, drops = [], last = 0, raf = 0;

  function draw(trail) {
    ctx.fillStyle = `rgba(4, 8, 5, ${trail})`;
    ctx.fillRect(0, 0, w, h);
    ctx.font = `${fs}px "JetBrains Mono", monospace`;
    for (let i = 0; i < drops.length; i++) {
      const y = drops[i];
      if (y >= 0) {
        ctx.fillStyle = Math.random() < 0.06 ? '#d7ffe3' : '#2dff6e';
        ctx.fillText(CHARS[Math.floor(Math.random() * CHARS.length)], i * fs, y * fs);
      }
      drops[i] = (y * fs > h && Math.random() > 0.972) ? -Math.random() * 12 : y + 1;
    }
  }
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    fs = window.innerWidth < 700 ? 15 : 16;
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#040805'; ctx.fillRect(0, 0, w, h);
    const rows = Math.ceil(h / fs);
    drops = Array.from({ length: Math.ceil(w / fs) }, () => Math.floor(Math.random() * rows) - 6);
    for (let i = 0; i < 90; i++) draw(0.07);
  }
  function step(ts) {
    raf = requestAnimationFrame(step);
    if (ts - last < 50) return;
    last = ts;
    draw(0.09);
  }
  function sync() {
    cancelAnimationFrame(raf);
    if (!document.hidden && !reduced.matches) raf = requestAnimationFrame(step);
  }
  let timer = 0;
  window.addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(resize, 150); });
  document.addEventListener('visibilitychange', sync);
  resize();
  sync();
})();
