// ============================================================================
// DevOps Showcase — Main Application Logic
// Live K8s data, typewriter, i18n, admin mode, scroll animations
// ============================================================================

const VM_IP = '<YOUR_VM_IP>';
const NIP = 'khalilaliouich.com';
const TAMAGOTCHI_API = `https://demo.${NIP}/api`;
const SHOWCASE_API = window.location.origin;
const DEMO_SECRET = '<YOUR_DEMO_SECRET>';

// ---- i18n ----
const i18n = {
  en: {
    nav_home: 'Home', nav_architecture: 'Architecture', nav_infra: 'Live Infra',
    nav_demo: 'Demo App', nav_tools: 'Tools', nav_admin: '🔐 Admin',
    nav_freelance: '💼 Hire Me',
    hero_badge: 'Live Infrastructure — Oracle Cloud Always Free',
    hero_badge_freelance: 'Freelance — available for your projects',
    hero_title_1: "Hi, I'm", hero_desc: 'This entire infrastructure — Kubernetes cluster, GitOps pipeline, monitoring stack, and demo app — is running live on a single ARM server provisioned for free on Oracle Cloud.',
    hero_cta_explore: '🚀 Explore Live Infrastructure', hero_cta_demo: '🐣 See Demo App',
    hero_cta_hire: '💼 Work With Me',
    nav2_live: 'Live', nav2_demo: 'Demo', nav2_services: 'Services', freelance_cta_services: 'See services and prices', nav2_ops: 'Operators', nav2_about: 'About', nav2_more: 'More',
    nav2_arch: 'Architecture', nav2_heal: 'Self-healing', nav2_slo: 'Reliability', nav2_events: 'Events',
    nav2_iac: 'Infrastructure as code', nav2_tools: 'Tools', nav2_issues: 'Issues resolved', nav2_status: 'Status page',
    nav2_admin: 'Admin', nav2_contact: 'Work with me',
    hero2_avail: 'Available for freelance missions',
    hero2_title: 'One server.<br>Everything you see runs on it.',
    hero2_lead: 'Kubernetes, GitOps, Kafka and PostgreSQL, for real, on a free Oracle Cloud ARM server. The figures in the panel are read from the cluster, not typed by hand.',
    hero2_name: 'Khalil Aliouich, DevOps and cloud engineer',
    hero2_cta_live: 'See the cluster live', hero2_cta_contact: 'Work with me', hero2_cta_demo: 'Try the demo',
    live2_title: 'Live from the cluster', live2_updated: 'read at',
    live2_pods: 'Pods ready', live2_pg: 'PostgreSQL instances', live2_kafka: 'Kafka brokers', live2_lag: 'Consumer lag',
    live2_msgs: 'messages', live2_events: 'Events kept', live2_p95: 'Event latency, p95', live2_of: 'of',
    live2_obs: 'Observability', live2_targets: 'Targets scraped', live2_alerts: 'Alerts firing', live2_rules: 'rules',
    live2_series: 'Live metric series', live2_history: 'Metric history kept', live2_days: 'days', live2_dash: 'Grafana dashboards',
    live2_foot: '1 ARM server · 4 cores · 24 GB · Oracle Cloud, free tier',
    arch_badge: 'System Design', arch_title: 'Architecture Overview',
    arch_subtitle: 'A complete DevOps ecosystem running on a single ARM instance',
    arch_infra: 'Infrastructure', arch_platform: 'Platform',
    arch_app: 'Demo App — Tamagotchi as a Service',
    infra_badge: 'Real-time', infra_title: 'Live Infrastructure Status',
    infra_subtitle: 'All data below is fetched live from the Kubernetes API',
    infra_node: 'Cluster Node', infra_pods: 'Running Pods',
    infra_namespaces: 'Namespaces', infra_services: 'Services',
    infra_across: 'across all namespaces', infra_active: 'active namespaces',
    infra_endpoints: 'exposed endpoints', infra_pod_list: 'Pod Status by Namespace',
    live_subtitle: 'Two ways to look at the same running cluster: raw data straight from the Kubernetes API, or the Grafana dashboards it feeds.',
    live_tab_k8s: '☸️ Kubernetes API', live_tab_grafana: '📈 Grafana Dashboards',
    loading: 'Loading...',
    demo_badge: 'Live Demo',
    demo_subtitle_short: 'Virtual creatures living as Kubernetes pods. Feed them or they die — and every action becomes a Prometheus metric.',
    demo_issues_link: '🔧 How I debugged it →',
    demo_subtitle: 'A 3-tier application where virtual creatures live as Kubernetes pods. Feed them or they die! All metrics flow to Prometheus & Grafana in real-time.',
    demo_frontend: 'Frontend', demo_api: 'API Backend', demo_metrics: 'Metrics Pipeline',
    demo_frontend_desc: 'Interactive UI to adopt, feed, play with, and monitor your creatures. Dark theme with real-time stat bars.',
    demo_api_desc: 'Node.js REST API with custom Prometheus metrics: hunger_level, happiness_score, energy_level, feed/play/sleep counters.',
    demo_metrics_desc: 'Custom metrics scraped by Prometheus every 15s, visualized in a dedicated Grafana dashboard with gauges, time series, and alerts.',
    demo_open: 'Open App →', demo_api_btn: 'View API →', demo_grafana: 'Open Grafana →',
    demo_live_title: '🐣 Creature Stats — Live',
    demo_alive: 'Alive', demo_dead: 'Dead', demo_starving: 'Starving',
    demo_avg_hunger: 'Avg Hunger', demo_avg_happy: 'Avg Happiness',
    nav_heal: "♻️ Self-healing",
    demo_heal_link: "♻️ What happens when one dies →",
    heal_badge: "Self-healing",
    heal_title: "When a creature dies, <span class=\"gradient-text\">nobody gets woken up</span>",
    heal_subtitle: "Collecting metrics is the easy part. The gap between a dashboard and being on call is the alert — and what it triggers. Here is the full loop, running in production above, measured end to end.",
    heal_s1: "A business rule evaluates <code>max(tamagotchi_creatures_dead_total) &gt; 0</code> every 30s. The <code>for: 1m</code> is what stops a pod restart from triggering anything.",
    heal_s2: "Routing is done on <strong>labels</strong>, never on alert names. The rule carries <code>remediation: auto</code>, and that single label sends it to a machine instead of a human. Ten more alerts can be added tomorrow without touching the routing.",
    heal_s3: "A webhook workflow lists the creatures, keeps only the dead ones, revives them, and records what it did. A silent remediation is an outage you never learn about.",
    heal_s4_title: "The metric closes the loop",
    heal_s4: "The API updates the gauge, Prometheus scrapes it, the alert resolves on its own. Measured end to end, no human involved: <strong>91 seconds</strong> for a fresh incident, near-instant when a death lands while the alert group is already active.",
    heal_insight_title: "⚠️ The alert that actually matters is the second one",
    heal_insight: "Alerting only on the symptom is an anti-pattern: automation would repair it silently, the alert would always resolve itself, and the day the remediation breaks, nobody would know. So a second rule watches the remediation itself — if creatures are still dead ten minutes later, <code>TamagotchiSelfHealingFailed</code> goes critical and asks for a human. Knowing to alert on the failure of your automation, rather than on the incident it handles, is the difference between having read about SRE and having been on call.",
    heal_chips: "<span class=\"hire-chip\">PrometheusRule</span><span class=\"hire-chip\">AlertmanagerConfig</span><span class=\"hire-chip\">Label routing</span><span class=\"hire-chip\">Webhook remediation</span><span class=\"hire-chip\">Two-level alerting</span>",
    heal_link_rules: "📂 The alert rules →",
    heal_link_wf: "🤖 The n8n workflow →",
    slo_badge: 'SLO Board', slo_title: 'The <span class="gradient-text">99.9%</span> everyone claims, actually measured',
    slo_subtitle: "The alert chain above tells you when something breaks. An SLO tells you how much broken you can afford before it matters — and how much of that budget is already spent.",
    slo_explainer_title: '🎯 99.9% over 30 days = 43.2 minutes of budget, no more',
    slo_explainer: 'The SLI is request-based, not just <code>up</code>: <code>1 - (failed requests / total requests)</code>, summed over the window rather than averaged, because averaging ratios lies when traffic isn\'t flat. Two Prometheus recording rules compute it continuously — <code>tamagotchi:availability:ratio30d</code> and <code>tamagotchi:error_budget:consumed_ratio30d</code> — so Grafana only ever reads a pre-computed number, never re-runs a 30-day range query per dashboard load. The 30-day window is real, not decorative: Prometheus\'s own retention was bumped from 15 days to 30, and — since it turned out to be running on ephemeral storage — given a persistent volume so a pod restart doesn\'t reset the clock.',
    slo_link_rules: '📂 The recording rules →', slo_dashboard_label: 'Live SLO Dashboard',
    chaos_badge: 'Chaos Button', chaos_title: 'Break it yourself. <span class="gradient-text">Watch it heal.</span>',
    chaos_subtitle: 'Reading about the self-healing chain above is not the same as watching it fire. This button wipes out every living creature in the live database — not a pod, not a Kubernetes object.',
    chaos_explainer_poison: '<strong>☄️ Send a Meteor</strong> calls <code>POST /creatures/:id/kill</code> on <code>tamagotchi-api</code> for every currently living creature, setting each one\'s <code>is_alive</code> to <code>false</code> — the same state natural decay reaches on its own. That\'s what feeds <code>tamagotchi_creatures_dead_total</code>, which is exactly what <code>TamagotchiCreatureDied</code> watches. A full wipe makes the alert impossible to miss. Nothing here touches a pod: what heals it is the automation described above — Prometheus notices within a minute, Alertmanager routes on the <code>remediation: auto</code> label, and n8n revives every one of them. Usually under <strong>90 seconds</strong>, not instant on purpose — the full chain runs for real, no shortcut.',
    kill_btn_label: '💥 Kill a broker',
    kill_explainer: '<strong>💥 Kill a broker</strong> deletes one of the three Kafka brokers with no graceful shutdown. With replication factor 3 and <code>min.insync.replicas=2</code> the stream keeps accepting writes: watch <em>Brokers up</em> drop to 2/3 and <em>Under-replicated partitions</em> spike, then the Strimzi operator bring the third one back and the count return to 0. Feed a creature in the demo app during the outage: its event still lands in the feed above. The alerts stay quiet on purpose — they wait 3 minutes, and recovery takes about one. A small service with delete rights on those three pods only (and nothing else) does the killing; the site itself stays read-only. One strike per 10 minutes, and never while the cluster is already degraded.',
    kill_status_working: 'Killing a broker…', kill_status_done: '{broker} killed 💥 — watch Brokers up and the feed',
    kill_status_degraded: 'The cluster is already recovering, try again in a minute', kill_status_cooldown: 'Cooling down, one strike every 10 minutes',
    poison_btn_label: '☄️ Send a Meteor',
    chaos_note: 'Rate-limited to one strike per minute, capped per hour — this kills every creature at once, it needs room to actually recover before it can fire again. Watch the counts above, or the Tamagotchi dashboard in the Live Infra tab, to see a meteor strike land and, a few minutes later, get reversed. Want to remove a creature permanently instead? That\'s a per-creature action in <a href="https://demo.khalilaliouich.com" target="_blank">the app itself</a> — the opposite of Adopt, not a chaos event.',
    nav_events: '📨 Events',
    events_badge: 'Event streaming',
    events_title: 'Every creature action is an event. <span class="gradient-text">Replicated three times.</span>',
    events_subtitle: 'Kafka, run by the Strimzi operator, carries the Tamagotchi\'s life as a stream. This feed is live: what you see below was published by the API, stored on three brokers, and read back by a consumer group.',
    events_k_under: 'Under-replicated partitions',
    events_k_brokers: 'Brokers up / 3', events_k_stored: 'Events stored', events_k_p95: 'End-to-end p95', events_k_lag: 'Consumer lag',
    events_feed_title: 'Live feed — topic tamagotchi.events',
    events_feed_empty: 'Waiting for events… feed, play with or adopt a creature in the demo app, or send a meteor below.',
    events_explainer: 'Each event is keyed by creature id, so one creature\'s story stays ordered inside a single partition. The topic, its ACLs and both service accounts are declared as <code>KafkaTopic</code> / <code>KafkaUser</code> custom resources in Git; the listener is TLS with SCRAM-SHA-512. Metrics and consumer lag are on the <a href="https://grafana.khalilaliouich.com/d/kafka-showroom" target="_blank">Kafka dashboard</a>.',
    events_honest: 'Honest limits: the three brokers share one VM, so this survives the loss of a broker process (replication factor 3, min.insync.replicas 2, rolling restarts by the operator), not the loss of the machine. The self-healing chain above does not depend on Kafka — the stream observes it, it does not drive it.',
    nav_ops: `🧩 Operators`,
    ops_badge: `Operators & CRDs`,
    ops_title: `Two YAML files. <span class="gradient-text">A replicated database and a replicated event stream.</span>`,
    ops_subtitle: `Kubernetes does not know what a PostgreSQL cluster or a Kafka topic is. Two operators teach it, by adding custom resource definitions (CRDs): I declare the result I want, the operator does the work and keeps doing it. Below, the real use case of this showroom, then the real manifests.`,
    ops_flow_api_t: `Tamagotchi API`, ops_flow_api_b: `You feed, play with or adopt a creature in the demo app.`,
    ops_flow_step1: `① write the state`, ops_flow_step2: `② then publish the event`, ops_flow_step3: `③ a consumer relays it`,
    ops_flow_db_b: `1 primary + 2 replicas, synchronous replication. The state of every creature.`,
    ops_flow_kafka_b: `3 brokers, topic <code>tamagotchi.events</code> keyed by creature. The story of every creature.`,
    ops_flow_feed_t: `Live feed`, ops_flow_feed_b: `The feed above, over server-sent events. What you see was really stored on three brokers.`,
    ops_term_title: `Real output, taken on the cluster`,
    ops_does_title: `What the operators do that I did not script`,
    ops_c1_t: `🔁 Database failover`, ops_c1_b: `Kill the primary and an operator promotes a replica and repoints the <code>-rw</code> Service. Measured end to end: 10 to 27 seconds of write outage, depending on the run.`,
    ops_c2_t: `🧾 No acknowledged write lost`, ops_c2_b: `With <code>dataDurability: required</code>, a write is confirmed only once a second pod has it. Over three induced failures: 439 acknowledged writes, 0 lost.`,
    ops_c3_t: `💥 Broker loss`, ops_c3_b: `Replication 3 and <code>min.insync.replicas=2</code>: the stream keeps accepting writes with a broker down, and Strimzi brings it back. The button above does it for real.`,
    ops_c4_t: `🔄 Rolling updates`, ops_c4_b: `Change the image or a parameter in Git: the operator restarts replicas one at a time, then switches the primary over. The PostgreSQL image change took 83 seconds.`,
    ops_c5_t: `🔑 Users, ACLs, credentials`, ops_c5_b: `A <code>KafkaUser</code> becomes a SCRAM account with its ACLs; the database role and its password are generated into a Secret the API reads. Nothing is typed by hand.`,
    ops_c6_t: `📈 Observability as code`, ops_c6_b: `Both ship metrics. Alerts, dashboards and the pod monitors live in the same repository, synchronized by ArgoCD: <a href="https://grafana.khalilaliouich.com/d/cloudnative-pg" target="_blank">PostgreSQL dashboard</a> · <a href="https://grafana.khalilaliouich.com/d/kafka-showroom" target="_blank">Kafka dashboard</a>.`,
    ops_honest: `Honest limits: three PostgreSQL pods and three brokers share one VM, so this survives the loss of a process, not of the machine. There is no object storage yet, hence no point-in-time recovery: the safety net is a nightly <code>pg_dump</code>. Both operators are installed by Ansible, their custom resources are applied by ArgoCD from <a href="https://github.com/kaliouich/showroom/tree/main/k8s" target="_blank">Git</a>.`,
    ev_adopted: 'adopted', ev_fed: 'was fed', ev_played: 'played', ev_slept: 'slept', ev_died: 'died', ev_revived: 'was revived', ev_deleted: 'was deleted',
    poison_status_working: 'Calling down a meteor…', poison_status_done: '{count} creature(s) poisoned ☄️ — watch for the revival, usually under 90s',
    chaos_status_cooldown: 'Cooling down, try again in a few seconds', chaos_status_error: "Couldn't reach tamagotchi-api",
    tool_n8n: "Receives Alertmanager webhooks and revives the dead creatures. This is the remediation step of the self-healing chain, not a demo.",
    tool_n8n_creds: "Private instance — workflow on GitHub",
    tool_uptime: 'Public status page: availability of the showcase services, checked every minute from inside the cluster.',
    tool_trivy: 'Daily vulnerability, misconfiguration and exposed-secret scan of every image in the cluster, read through a Grafana dashboard.',
    tool_kafka: 'Strimzi-run Kafka: brokers, under-replicated partitions, throughput and consumer lag on a Grafana dashboard.', tool_cnpg: 'PostgreSQL cluster health: primary, replicas, replication lag, WAL and connections on the official dashboard.',
    nav_iac: "⚙️ IaC",
    iac_badge: "Infrastructure as Code",
    iac_title: "This cluster is <span class=\"gradient-text\">rebuildable from zero</span>",
    iac_subtitle: "Every layer is declared as code, and the code is public. If this server disappeared tonight, one <code>terraform apply</code> and one <code>ansible-playbook</code> would bring it all back in under an hour — network, cluster, GitOps, observability, applications and data.",
    iac_tf_scope: "stops where the Oracle API ends",
    iac_tf_desc: "VCN, subnet, internet gateway, route table, security list, the ARM instance, and a <strong>reserved public IP</strong>. Terraform is used for what it does best: cloud resources that have a state, where drift must be detected and a plan reviewed before anything changes.",
    iac_tf_chips: "<span class=\"hire-chip\">VCN &amp; subnet</span><span class=\"hire-chip\">Internet Gateway</span><span class=\"hire-chip\">Security lists</span><span class=\"hire-chip\">Compute ARM A1</span><span class=\"hire-chip\">Reserved IP</span>",
    iac_tf_link: "📂 Read the Terraform →",
    iac_ans_scope: "everything inside the machine and the cluster",
    iac_ans_desc: "Packages, firewall, K3s, Helm releases, manifests, images, backup timer. Ansible is used where Terraform would only have <code>local-exec</code>: it is idempotent, replays on a live cluster to correct drift, and turns Helm values into versioned files instead of leaving them buried in a release's state.",
    iac_ans_chips: "<span class=\"hire-chip\">K3s</span><span class=\"hire-chip\">cert-manager</span><span class=\"hire-chip\">Envoy Gateway</span><span class=\"hire-chip\">ArgoCD</span><span class=\"hire-chip\">Linkerd</span><span class=\"hire-chip\">Prometheus</span><span class=\"hire-chip\">Kafka</span><span class=\"hire-chip\">CloudNativePG</span><span class=\"hire-chip\">Trivy</span><span class=\"hire-chip\">Backups</span>",
    iac_ans_link: "📂 Read the playbook →",
    iac_dr: "The full recovery procedure — including the three traps that cost me hours: the K3s cloud-provider flags that silently taint the node, Linkerd breaking ArgoCD's internal gRPC, and Oracle's Ubuntu image dropping ports 80 and 443 whatever the security list says.",
    iac_dr_link: "🚨 Disaster recovery runbook",
    iac_repo_link: "🐙 The whole repository",
    tools_badge: 'Toolbox', tools_title: 'DevOps Tools Portal',
    tools_subtitle: 'Access all tools directly. Visitor accounts are read-only for security.',
    tool_argocd: 'GitOps continuous delivery. See application sync status, health, and history.',
    tool_grafana: 'Dashboards for metrics, Tamagotchi stats, and Loki log exploration.',
    tool_prometheus: 'Query raw metrics with PromQL. Explore Tamagotchi custom metrics.',
    tool_github: 'Public repository of the Tamagotchi service: source code, Kubernetes manifests and pipeline runs.',
    tool_tamagotchi: 'The live 3-tier demo app. Adopt creatures, see metrics flow through the entire stack.',
    tool_readonly: 'Read Only', tool_viewer: 'Viewer', tool_noauth: 'No authentication',
    tool_public: 'Public repos', tool_interactive: 'Interactive!',
    tool_github_actions: 'CI/CD pipeline: builds the ARM64 images, pushes them to GHCR, then ArgoCD deploys.', tool_linkerd: 'Ultralight Service Mesh providing observability, reliability, and security.', tool_public_login: 'Public access',
    footer_text: 'Built with K3s, ArgoCD, Prometheus, Grafana, Loki & GitHub Actions — hosted on Oracle Cloud Always Free (ARM Ampere A1).',
    footer_powered: 'Powered by determination & free cloud credits',
    nav_about: '👤 About', nav_back: '← Back to Home',
    issues_badge: 'Troubleshooting', issues_title: 'Technical Issues Resolved', issues_subtitle: 'A deep dive into the engineering challenges faced and overcome while deploying this architecture on Oracle Cloud.',
    issues_hero_badge: 'Deep Dive Post-Mortem', issues_hero_title: 'Technical <span class="gradient-text">Issues Resolved</span>',
    issues_hero_desc: 'An in-depth look at the engineering challenges faced while deploying the microservices architecture on Oracle Cloud (ARM64). Discover the root causes, the exact error logs, and the terminal commands used to fix them.',
    issue_1_title: 'CI/CD Runner Network Isolation (Gitea Actions)',
    issue_1_symptom: 'CI job containers (via <code>act-runner</code>) failed to <code>git clone</code> or push Docker images, throwing what looked like an authentication error against the internal Gitea service.',
    issue_1_discarded: 'The error read <code>Invalid username or password</code>, so we first regenerated the Gitea token — no change. Then suspected DNS resolution of <code>.svc.cluster.local</code> and patched <code>/etc/hosts</code> in the runner — the timeouts softened but never fully cleared, which was the tell that DNS wasn\'t the real story.',
    issue_1_cause: 'The standard Docker bridge network created by <code>act-runner</code> suffered from MTU fragmentation and NAT translation issues when communicating with K3s Pod IPs and Services on this specific Oracle Cloud virtualized network — the auth-shaped error was just how the connection drop surfaced.',
    issue_1_fix: 'We configured the Gitea <code>act-runner</code> to force all CI job containers onto the host\'s network namespace, letting ephemeral CI containers resolve <code>.svc.cluster.local</code> domains directly, without NAT overhead.',
    issue_1_lesson: 'An authentication-shaped error message doesn\'t mean an authentication problem. When the same credentials work fine outside the automated environment, check the transport layer — MTU, routing, NAT — before touching tokens again.',
    issue_2_title: 'ArgoCD gRPC Interference with Linkerd',
    issue_2_symptom: 'ArgoCD became completely inaccessible, returning <code>502 Bad Gateway</code>. The <code>argocd-server</code> logs were filled with TLS handshake failures.',
    issue_2_discarded: 'A 502 usually means a routing problem, so we first re-checked the Gateway/HTTPRoute config and the certificate — both correct. Then suspected <code>argocd-server</code> itself was crash-looping — but every ArgoCD pod was <code>Running</code> and <code>Ready</code>.',
    issue_2_cause: 'Installing the Linkerd service mesh had globally auto-injected sidecars into the ArgoCD namespace. Linkerd aggressively intercepts gRPC traffic, and ArgoCD relies heavily on internal gRPC between its server, repo-server, and application-controller — the proxy was breaking their TLS handshakes.',
    issue_2_fix: 'We disabled Linkerd proxy injection specifically for the ArgoCD namespace and recreated the pods to restore internal communication.',
    issue_2_lesson: 'Sidecar injection is a namespace-level decision to make before installing anything into that namespace, not a bug to fix afterward. The Ansible role now annotates <code>argocd</code> with <code>linkerd.io/inject=disabled</code> before ArgoCD is ever installed, so this can\'t recur by ordering alone.',
    issue_3_title: 'GitOps Manifest Push Authentication',
    issue_3_symptom: 'Right after a successful image build, the pipeline failed at the manifest-update step with <code>Invalid username or password. fatal: Authentication failed</code>.',
    issue_3_discarded: 'We first assumed the token had expired and regenerated it — same failure. Then suspected a branch-protection rule blocking the push — none was configured on that repository.',
    issue_3_cause: 'The default token injected by Gitea Actions was insufficient for pushing back to the repository from within that specific job\'s context over HTTPS — a scope problem, not an expiry or policy one.',
    issue_3_fix: 'We modified <code>.gitea/workflows/deploy.yaml</code> to inject a dedicated access token directly into the remote URL before executing the push.',
    issue_3_lesson: 'A token being present and valid isn\'t the same as a token being scoped for the operation you\'re about to run. Check what the credential is actually allowed to do, not just whether it exists.',
    issue_4_title: 'ImagePullPolicy Stale Caching',
    issue_4_symptom: 'ArgoCD reported the new manifest as <code>Synced</code>, but the running pods kept serving an old image — no error, just stale behavior.',
    issue_4_discarded: 'We first assumed ArgoCD hadn\'t actually synced and re-triggered it manually — no change. Then diffed the image tag in the manifest against what was built — they matched exactly.',
    issue_4_cause: 'The registry was configured as the internal service <code>gitea-http.gitea.svc.cluster.local:3000</code>, which K3s\'s containerd resolved and authenticated inconsistently. With <code>imagePullPolicy: IfNotPresent</code>, once any pull had ever succeeded, later pulls silently kept the cached layer instead of failing loudly.',
    issue_4_fix: 'We switched the registry target to the external, reliably resolvable domain and set <code>imagePullPolicy: Always</code> to force strict layer validation on every deploy.',
    issue_4_lesson: '<code>IfNotPresent</code> is an availability optimization, not a correctness guarantee. For anything still iterating fast, the extra pull time <code>Always</code> costs is cheap insurance against an entire class of "it deployed but didn\'t actually update" incidents.',
    issue_5_title: 'ArgoCD RBAC "Guest" Credentials',
    issue_5_symptom: 'The showcase site advertised <code>guest</code> / a demo password for ArgoCD, but every login attempt was rejected.',
    issue_5_discarded: 'We first suspected the <code>argocd-rbac-cm</code> policy mapping itself — read it line by line, syntax was correct. Then checked whether the guest account was even enabled — it was.',
    issue_5_cause: 'RBAC and the account definition were both fine; the bcrypt password hash for <code>accounts.guest.password</code> in the separate <code>argocd-secret</code> object was missing.',
    issue_5_fix: 'We generated a bcrypt hash manually via Python, base64-encoded it, and patched <code>argocd-secret</code> directly.',
    issue_5_lesson: 'ArgoCD splits "is this account allowed to exist and what can it do" (the RBAC ConfigMap) from "can it prove who it is" (the Secret). A login failure is ambiguous between the two until both are checked — RBAC looking correct doesn\'t clear the second one.',
    issue_6_title: 'Node.js vs Nginx Port Bindings',
    issue_6_symptom: 'A routine CSS update brought down the entire site with <code>502 Bad Gateway</code>, including the live cluster metrics normally embedded on the homepage.',
    issue_6_discarded: 'Since the change that triggered it was CSS, we first suspected the content itself — but a 502 happens before any HTML is served, which ruled that out as soon as we actually looked at where the error originated.',
    issue_6_cause: 'The build had picked up an older Nginx-based Dockerfile (listening on port 80) instead of the Node.js one, while the Kubernetes Service still targeted port 3000 — a silent mismatch between what got built and what the Service expected.',
    issue_6_fix: 'We restored the Node.js <code>server.js</code> proxy architecture, rebuilt via <code>nerdctl</code>, and rolled out the corrected image.',
    issue_6_lesson: 'The real fix wasn\'t restoring the right file once — it was removing the alternate Dockerfile so it can\'t be picked up by accident again. <code>website/nginx.conf</code> still exists in this repo as a reference, but nothing in the build path touches it.',
    issue_7_title: 'Grafana Persistence & Legacy Ingress Cleanup',
    issue_7_symptom: 'Dashboards, users, and settings created by hand in the Grafana UI vanished on every pod restart. Separately, stray <code>Ingress</code> objects from Helm chart defaults were still routing traffic outside the intended Gateway API path.',
    issue_7_discarded: 'We first assumed a Helm values change had been silently reverted — reviewed release history, values were consistent across upgrades. Then suspected the dashboards-as-code sidecar (the same <code>grafana_dashboard: "1"</code> ConfigMap pattern used for Tamagotchi and Loki) was overwriting manually-created dashboards — but the provisioned ones always survived restarts fine; only the hand-made ones vanished, which pointed at storage, not provisioning.',
    issue_7_cause: 'Grafana\'s chart defaults to an ephemeral <code>emptyDir</code> volume: every pod restart started from a blank <code>data.db</code>, wiping anything not defined as versioned config.',
    issue_7_fix: 'We deployed a dedicated <code>hostPath</code> PersistentVolume and PVC for Grafana and pointed the Helm release at it (<code>helm upgrade --reuse-values</code>), then separately deleted the ghost <code>Ingress</code> objects to fully hand routing to <code>HTTPRoute</code>.',
    issue_7_lesson: 'Dashboards-as-code never needed this fix at all — it doesn\'t depend on Grafana\'s own storage. This was the first of what turned out to be a recurring pattern on this cluster: a stateful workload quietly running on ephemeral storage. The Valkey/Gitea outage of 2026-08-08 was the same bug in a different pod — see the runbook.',
    issue_8_title: 'UI Translation Race Condition (i18n Bug)',
    issue_8_symptom: 'Switching language on the site sometimes rendered raw keys like <code>issues_title</code> instead of actual text.',
    issue_8_discarded: 'The name we gave the bug shaped the first hypothesis: a load-order race between <code>setLang()</code> and the dictionaries being defined. We added a <code>DOMContentLoaded</code> guard — the affected strings still broke. Then suspected stale cached JS — hard-refreshed, same result.',
    issue_8_cause: 'There was no timing bug at all. The keys were simply never defined in one or both dictionaries for that section of the page, so <code>setLang()</code> had nothing to find and fell back to printing the raw key.',
    issue_8_fix: 'We added the missing keys to both the <code>en</code> and <code>fr</code> dictionaries in <code>app.js</code>.',
    issue_8_lesson: 'The incident\'s own name was the first, misleading hypothesis, and it stuck as the title even after the real cause turned out to be simpler than a race. Worth naming a postmortem after the root cause is known, not before.',
    issue_9_title: 'K3s ErrImageNeverPull & Local Containerd Sockets',
    issue_9_symptom: 'After rebuilding the website image locally to ship a frontend change, the deployment failed with <code>ErrImageNeverPull</code> — as if the image had never been built at all.',
    issue_9_discarded: 'We first assumed the build itself had silently failed — reran it, watched it complete, confirmed the tag existed locally. Then diffed the build tag against the Deployment\'s <code>image:</code> field — they matched exactly.',
    issue_9_cause: '<code>nerdctl build</code> had run against the default containerd socket and namespace. K3s runs its own isolated containerd, at <code>/run/k3s/containerd/containerd.sock</code> in the <code>k8s.io</code> namespace — the kubelet simply couldn\'t see an image built anywhere else.',
    issue_9_fix: 'We rebuilt the image directly into K3s\'s containerd: <code>nerdctl --address /run/k3s/containerd/containerd.sock --namespace k8s.io build ...</code>.',
    issue_9_lesson: '"The image doesn\'t exist" and "the image exists somewhere the kubelet can\'t see" produce the exact same error. Worth checking which containerd socket a build actually landed in before assuming the build is broken — this is the exact command now used for every website rebuild on this cluster.',
    issue_10_title: 'Git Commit Hanging Indefinitely (GPG Signing)',
    issue_10_symptom: 'Automated <code>git commit</code> calls from a headless terminal session hung indefinitely — no error, no visible prompt, until the surrounding task eventually timed out.',
    issue_10_discarded: 'We first suspected a network hang — a pre-commit hook reaching out somewhere. There were no hooks installed. Then checked whether the process was deadlocked or spinning — it was idle, just blocked waiting on input.',
    issue_10_cause: '<code>commit.gpgsign=true</code> was set globally. Git was waiting on a GPG passphrase prompt that had nowhere to render in that headless context.',
    issue_10_fix: 'Documented as <code>--no-gpg-sign</code> per commit, to unblock the immediate incident.',
    issue_10_lesson: 'This is a workaround, not a fix, and worth naming as such: bypassing signing per-command trades a hang for a silent gap in provenance. The durable version of this fix is a signing setup built for non-interactive contexts — an agent-cached key or SSH-based commit signing — or an explicit decision that automated commits on this repo are unsigned, made once, not re-decided on every hang.',
    issue_11_title: 'Pods Pending at 55% Real CPU: the Node Was Full on Requests',
    issue_11_symptom: 'After installing the Kafka operator, all three brokers (and five Trivy scan jobs for the new namespace) stayed <code>Pending</code> for hours: <code>0/1 nodes are available: 1 Insufficient cpu</code>. Meanwhile <code>kubectl top node</code> showed only about 55% CPU in use.',
    issue_11_discarded: 'Kafka being a heavy workload: at idle the brokers use a few millicores, memory is what bounds them. A storage problem: the PVCs were simply waiting for their first consumer (<code>WaitForFirstConsumer</code>), not failing.',
    issue_11_cause: 'The scheduler places pods on CPU <em>requests</em>, not measured usage. The 4-vCPU node already had 100% of its CPU reserved, mostly by idle components: Kyverno asked 4×100m while using 2–4m each, with no policy loaded. Memory was fine (78% requested), so nothing looked wrong until a new workload arrived.',
    issue_11_fix: 'Right-sized Kyverno\'s controllers to 25m, then hit a second trap: the rolling update deadlocked because its surge pods needed CPU the full node did not have, so the old pods never terminated. Deleting the old pods freed the room. Kafka brokers request 50m each; their memory limit and JVM heap are the real bound. Kyverno has since been removed altogether: with no policy written, it was only reserving CPU and memory.',
    issue_11_lesson: 'On a small single node, the number to watch is allocated requests, not live usage. And a rolling update needs headroom for its surge pod: on a full node, free capacity first or set <code>maxSurge: 0</code>.',
    issue_12_title: 'Gitea Compromised Through an Unauthenticated File Read (CVE-2026-59774)',
    issue_12_symptom: 'A <code>git clone</code> against the in-cluster Gitea failed with a <code>504</code> and error lines Gitea never prints. Inside the pod, the git user\'s global config contained a <code>packObjectsHook</code> pointing at a hidden script, and a process disguised as <code>kthreadd</code> was running. A cryptocurrency miner had been installed 24 days earlier.',
    issue_12_discarded: 'A flaky gateway (the 504 came from the server-side hook, not the network). A stolen account or token: the database showed a single user, no token, key or webhook added since July. A tampered deployment: the running image matched the last legitimate build and the repository history had no foreign commit.',
    issue_12_cause: 'Gitea 1.26.1 was reachable from the Internet with a public repository. CVE-2026-59774, fixed 60 days earlier, lets an anonymous request read server files through the markup endpoint, which discloses the internal token. That token opened the internal logger API, itself reachable through the public ingress, and a forged log line became a git hook executed on the next anonymous clone. The whole chain took 20 seconds, on October 1st. Nothing alerted for 24 days.',
    issue_12_fix: 'Contained first, evidence preserved, then analysed from gateway logs, Prometheus and file timestamps. Rebuilt from scratch on Gitea 28.2.0 with new volumes and secrets, sign-in required, private repositories, <code>/api/internal</code> answered 404 by the gateway, the whole namespace denied egress by NetworkPolicy, and an alert on sustained CPU. Update, December 2026: Gitea has since been retired and the code moved to GitHub, which removes this attack surface altogether.',
    issue_12_lesson: 'An internal API must never be reachable from the Internet, and a forge needs a patch cadence and an egress policy. The blast radius stayed small thanks to earlier choices — no Kubernetes permission for the pod, no secret shared across workloads — but detection was the missing layer.',
    issue_13_title: "A Database Failover the API Could Not Survive (PostgreSQL to CloudNativePG)",
    issue_13_symptom: "While moving the demo database from a single Deployment to a three-instance CloudNativePG cluster, I killed the primary under continuous writes. Writes were down for 10 to 27 seconds, and the API was not built for it: no handler on the connection pool's error event, no connection or query timeout, no health probe. A dead idle connection could crash the Node process, and a hung query could block it for minutes.",
    issue_13_discarded: "The service mesh adding the delay: with the API bypassing Linkerd for port 5432 it recovered no faster, and a plain <code>psql</code> loop outside the mesh took just as long (27 s in one run). Lost data: 439 acknowledged inserts across three primary kills, none missing. The first measurement being typical: the first run said 10 seconds, later ones were two to three times slower.",
    issue_13_cause: "Two separate things. On the database side, the operator has to notice the failure, promote a replica and, since synchronous replication is required, wait for a standby to reconnect before writes resume: 10 to 27 seconds in my runs, not a constant. On the API side, the <code>pg</code> pool emits an <code>error</code> event when an idle client's connection dies, and without a listener Node throws and exits; connections and queries had no timeout, so a half-dead socket could hang a request. A side finding of the migration: the database password in both public repositories was the literal placeholder text <code>&lt;YOUR_DB_PASSWORD&gt;</code>, which is why a secret scan never flagged it.",
    issue_13_fix: "A pool error handler, 3 s connection and 8 s query timeouts, broken clients destroyed instead of returned to the pool, a retry loop at startup, and a <code>/ready</code> endpoint (checks the database) kept apart from <code>/health</code> (does not), so a database that is failing over removes the pod from the service instead of restarting it. Tested with a canary on the new cluster: zero restarts, readiness went to 503 and came back with the database. The password was rotated into a Secret, and the cutover took about three minutes with the data fingerprints compared before and after.",
    issue_13_lesson: "Measure a failover end to end, with the real client, and more than once: one good run proved nothing. Give every database client timeouts and an error handler before testing the database, keep liveness and readiness separate, and do not blame the mesh until a test without the mesh says so. On a single node this shows pod failover, not the loss of a machine.",
    badge_symptom: 'Symptom', badge_discarded: 'Discarded Hypotheses', badge_cause: 'Root Cause', badge_fix: 'Fix', badge_lesson: 'Lesson',
    issues_connection_refused: 'Connection Refused / Network Unreachable', issues_host_network: 'Host Network Namespace',
    issues_502: '502 Bad Gateway / gRPC Connection Error', issues_disable_sidecar: 'Disable Sidecar Injection',
    issues_context_limit: 'Context Limitations', issues_oauth: 'OAuth Token Injection',
    issues_errimagepull: 'ErrImagePull / Stale Deployments', issues_external_domain: 'External Domain & Always Pull',
    issues_rejected: 'Rejected Login', issues_bcrypt: 'Bcrypt Secret Patching',
    issues_502_port: '502 Bad Gateway', issues_arch_restore: 'Architecture Restoration',
    about_hero_badge: 'Curious mind? Welcome.', about_hero_title: 'Behind the <span class="gradient-text">Architecture</span>',
    about_role: "Senior DevOps &amp; Cloud Engineer", about_desc: "13 years of experience · Linux system administration · Remote / Hybrid — Rennes, France",
    about_linkedin: '🔗 LinkedIn Profile', about_github: '🐙 GitHub Repositories',
    about_cert_cka: "Score 85/100 | CNCF / Linux Foundation",
    about_summary_title: "Profile",
    about_summary_1: "Senior DevOps &amp; Cloud Engineer with 13 years of experience. A solid base in Linux system administration (kernel, systemd, networking, firewall) built on a low-level development career, then a specialization in Cloud and Kubernetes. Full infrastructure automation with Ansible and Terraform, Docker containerization, end-to-end CI/CD and GitOps pipelines.",
    about_exp_title: "Professional experience",
    about_skills_title: "Technical skills",
    lab_infra_b: "K3s built from scratch (without Traefik) on Ubuntu 24.04 ARM64 · Envoy Gateway with the Gateway API (HTTPRoute, TLSRoute, GatewayClass) · Cert-Manager and automated TLS (Let's Encrypt) · iptables · Terraform (network and instance) and Ansible (system and cluster), rebuilding the whole platform from zero",
    lab_gitops_b: "Public GitHub repositories · ArgoCD with automated sync, selfHeal and prune · GitHub Actions on a native ARM64 runner, images published on GHCR · public read-only access to the repository and its pipeline runs",
    lab_sec_b: "Trivy Operator with a daily scan (vulnerabilities, misconfigurations, exposed secrets) and a Grafana dashboard · Linkerd (mTLS, sidecar, Viz) · read-only RBAC for visitors · Kube-Prometheus-Stack with custom metrics · Grafana · Loki / Promtail · Alertmanager to Telegram · Uptime Kuma public status page",
    lab_app_b: "Tamagotchi as a Service: 3-tier architecture (static HTML/JS frontend served by nginx, Node.js/Express API exposing Prometheus metrics, PostgreSQL), images built by GitHub Actions on an ARM64 runner and published on GHCR, real-time Kubernetes dashboard on a read-only API",
    lab_kafka_b: "Kafka 4.3.1 in KRaft mode (no ZooKeeper), 3 broker/controller nodes operated by Strimzi · Kafka / KafkaTopic / KafkaUser CRDs synchronized by ArgoCD · replicated topic (replication x3, min.insync.replicas=2) · idempotent producer (acks=all, partition keyed by entity so ordering is guaranteed) · consumer relayed over SSE",
    lab_res_b: "Broker metrics through Prometheus/Grafana and alert rules (offline partitions, no leader, unclean election, production errors) notified through Telegram · broker kill test through the site's own Chaos Button, with an n8n workflow doing the remediation · node CPU requests brought down from 97% to about 53%",
    lab_db: "PostgreSQL high availability",
    lab_db_b: "CloudNativePG operator running a PostgreSQL 17 cluster of three instances: one primary and two replicas with synchronous replication, declared as a Cluster resource in Git and synced by ArgoCD. Migrated from a single Deployment by a logical import (data fingerprints compared), with the API cut over in about three minutes. Failover tested by killing the primary under continuous writes: writes back after 10 to 27 seconds, none of the 439 acknowledged writes lost. A single node, so this proves pod failover, not the loss of a machine. Backups: a nightly pg_dump sent to OCI Object Storage.",
    ab_certs: "Certifications",
    ab_cert_aws: "SAA-C03 — Cloud Architect training in progress (Jedha), exam planned",
    ab_edu_title: "Education &amp; languages",
    ab_edu: "Master 2 — Complex Systems Engineering, Université de Lorraine, 2012",
    ab_langs: "French: native · English: fluent",
    ab_profile_2: "I run in production a hybrid fleet of 17 Kubernetes clusters spread across public cloud, private OpenStack cloud and bare metal. CKA certified, AWS Solutions Architect Associate in progress. I can diagnose an incident from the firmware up to the Kubernetes pod.",
    ab_exfo_role: "Senior DevOps &amp; Cloud Engineer",
    ab_exfo_meta: "EXFO — telecom equipment vendor (clients: SFR, Zain, AT&amp;T, Ericsson) | May 2021 – today | Saint-Jacques-de-la-Lande | Agile / Scrum",
    ab_exfo_1: "<strong>System administration &amp; Ansible automation:</strong> provisioning and operation of Linux servers on bare metal, OpenStack VMs and public cloud. Reusable roles (OS hardening, package management, users and SSH keys, sshd from Jinja2 templates, sysctl, filtering rules, Kubernetes node bootstrap), per-site variables, secrets encrypted with Ansible Vault. Quality enforced in CI with ansible-lint on every merge request and a <code>--check --diff</code> run before production.",
    ab_exfo_2: "<strong>Docker containerization &amp; image industrialization:</strong> multi-stage Dockerfiles separating build and runtime, Alpine base, non-root execution with reduced capabilities, layer ordering to maximize the build cache, a strict .dockerignore. Immutable tags based on the commit SHA, registry retention policy, multi-architecture builds (amd64 / arm64).",
    ab_exfo_3: "<strong>Docker Compose to Helm &amp; Kubernetes migration:</strong> complete migration of the telecom applications. Reusable Helm charts, per-environment values overlays, sub-charts versioned in an OCI registry, JSON-schema validation, ResourceQuota and LimitRange built in.",
    ab_exfo_4: "<strong>Operators &amp; CRDs — Kafka (Strimzi) platform:</strong> Kafka is the backbone that ingests network supervision data: probes publish measurements to dedicated topics, consumed by an Elasticsearch indexer for search and dashboards. The producer/consumer decoupling absorbs traffic peaks: a slow or unavailable indexer has no impact on the probes. Declarative management through the Strimzi operator (Kafka, KafkaTopic, KafkaUser), topics and user rights versioned in Git and applied by ArgoCD. Partition and retention sizing per client, rolling updates with no flow interruption, JMX metrics to Prometheus. ZooKeeper cluster in production and preparation of the move to KRaft, ZooKeeper being removed since Kafka 4.0.",
    ab_exfo_5: "<strong>A fleet of 17 Kubernetes clusters:</strong> provisioning and full life cycle on three infrastructure tiers. Terraform for AKS with Azure CNI, VNet integration, Private Endpoints, internal Load Balancer and multi-AZ node pools; Ansible and kubeadm to bootstrap the on-premise bare-metal clusters dedicated to low-latency workloads, with Ceph CSI for storage. In-place upgrades with no interruption, deprecated-API handling and manifest migration, chart validation on every major version. 30+ microservices in production for 25+ developers.",
    ab_exfo_6: "<strong>The complete CI/CD chain:</strong> end-to-end ownership of the pipeline. Upstream infrastructure validation (terraform fmt, validate and plan, helm lint, ansible-lint), then Docker image analysis (Trivy / SBOM), security scan (SonarQube SAST), registry publication, Kubernetes deployment through ArgoCD, automated smoke tests and delivery to production. Self-hosted GitLab CI administered in-house (runners, registry, high availability, updates). 50+ deployments per week, zero configuration drift in 3 years.",
    ab_exfo_7: "<strong>Network &amp; service exposure:</strong> Calico as the CNI across the fleet, with NetworkPolicies isolating workloads between namespaces. MetalLB in L2 mode with NGINX Ingress on bare metal, then migration to Istio and the Gateway API: Ingress replaced by HTTPRoutes, native mTLS, certificates automated with Cert-Manager, configuration standardized across the whole fleet.",
    ab_exfo_8: "<strong>Distributed storage:</strong> Ceph on OpenStack and bare metal for Kubernetes persistent volumes through CSI. S3 buckets for CI/CD artifacts and backups, tested restore procedures.",
    ab_exfo_9: "<strong>Observability &amp; SRE:</strong> Prometheus / Grafana / Loki / Alertmanager stack. SLO/SLI definition and tracking with an error budget, on-call rotation, blameless post-mortems, 99.9% SLA maintained. Alerting built on network-node metrics, notably packet-drop detection: a leading signal of interface saturation or hardware failure in a telecom context.",
    ab_exfo_10: "<strong>Security &amp; secrets management:</strong> Vault as the central secrets store with dynamic injection into pods, fine-grained RBAC, multi-tenant isolation per namespace. Shift-left security: Trivy and Kyverno image scanning, Renovate, zero critical vulnerabilities in production.",
    ab_exfo_11: "<strong>Ownership &amp; communication:</strong> the only DevOps engineer in a product team of 11 developers and 2 QA, collaborating across teams with the Ops teams of the other products. Autonomous on critical full-stack incidents, including nights and weekends: network, Kubernetes, probe firmware, pipelines, with diagnosis and resolution on my own. Runbooks and architecture guides adopted as references. Daily technical communication in English (Spain, India, USA, Canada).",
    ab_delta_role: "DevOps &amp; Cloud Development Engineer — Tech Lead",
    ab_delta_meta: "Delta Dore — home automation, IoT, smart home (European leader) | Sept 2016 – Jan 2021 | Bonnemain, Brittany | Agile / Scrum",
    ab_delta_1: "<strong>Azure infrastructure &amp; containerization:</strong> complete Azure network topology (VNets, Private Endpoints, Application Gateway), AKS clusters with per-namespace RBAC multi-tenancy, Terraform provisioning with remote state and a GitOps workflow, full environment rebuild in a single command. Containerization of the IoT services and REST APIs, rolling updates, probes and HPA.",
    ab_delta_2: "<strong>CI/CD &amp; software quality:</strong> self-hosted GitLab CI with SonarQube quality gates (SAST, dependency scan, code coverage) for 5 teams and 30+ developers, zero critical vulnerabilities in production. Observability with Prometheus, Azure Monitor and Log Analytics.",
    ab_delta_3: "<strong>Low-level embedded development (C/C++ · Python):</strong> low-level software components for ARM microcontrollers and microprocessors (Cortex-M/A) under embedded Linux: UART/SPI/I2C drivers, interrupt handling, timer-based schedulers, ROM/RAM footprint optimization. Embedded Linux gateway on X3D/UART and SigFox with AES-CTR encryption, event-driven multi-thread scheduler. Python for regression testing and protocol validation.",
    ab_rd_role: "Low-Level Development / Embedded Systems Engineer — R&amp;D",
    ab_rd_meta: "Consulting (ESN) missions: Hill-Rom · NXP Semiconductors · Ekinops · Itron · Arago Systems | Mar 2013 – Aug 2016",
    ab_rd_desc: "C/C++ firmware on ARM Cortex-M (FreeRTOS) and ARM9 under embedded Linux. Low-level CAN/SPI/I2C/UART/EEPROM drivers, JTAG debugging, ROM/RAM optimization, telecom signal processing, multi-threaded applications with automated tests, Zigbee integration and WSN gateways. This expertise in the lower layers (kernel, network, hardware) remains the foundation of my approach to operations.",
    sk_linux: "System &amp; Linux",
    sk_containers: "Containers &amp; Docker",
    sk_iac: "Automation &amp; IaC",
    sk_aws: "Cloud — AWS",
    sk_azure: "Cloud — Azure &amp; OpenStack",
    sk_k8s: "Kubernetes",
    sk_cicd: "CI/CD &amp; GitOps",
    sk_net: "Storage &amp; networking",
    sk_obs: "Observability &amp; SRE",
    sk_sec: "Security &amp; DevSecOps",
    sk_method: "Methodology",
    ab_lab_title: "DevOps lab — a personal production platform",
    ab_lab_intro: "Design, deployment and operation of a complete DevOps platform on Oracle Cloud (ARM Ampere A1), running right now behind this site and open in read-only mode.",
    lab_infra: "Infrastructure",
    lab_gitops: "GitOps &amp; CI/CD",
    lab_sec: "DevSecOps &amp; observability",
    lab_app: "Demo application",
    lab_kafka: "Kafka event streaming",
    lab_res: "Proven resilience",
    ab_proj_title: "Personal &amp; training projects",
    ab_signalo_role: "Signalo — prototype of an AWS migration of a public service",
    ab_signalo_meta: "End-of-training project (Jedha, Systems Administrator DevOps title) — foundation for the AWS Cloud Architect certification",
    ab_sig_1: "<strong>Context &amp; Infrastructure as Code:</strong> prototype migrating to AWS (Paris region) the reporting service of a 140,000-inhabitant urban area (1,500 reports a month, peaks of 900 in 48 h) on a single VM. Multi-AZ VPC with public and private subnets, NAT and Internet Gateway, EKS cluster, RDS PostgreSQL Multi-AZ, ElastiCache Redis, S3 for photos with a 3-year life cycle, ECR. All described in Terraform, node configuration through Ansible, complete destruction and rebuild without a single manual step.",
    ab_sig_2: "<strong>Continuous delivery:</strong> Dockerfile for each application (web, worker, migration), build, scan and publication of immutable images to ECR. Pipeline → iso-production tests → automated tests → human approval → production, with a one-operation rollback. Operating scenario over four successive releases (1.0.0 to 1.2.1).",
    ab_sig_3: "<strong>Security &amp; compliance:</strong> no administration port exposed, no secret in Git (Secrets Manager), HTTPS, administration interface restricted to town-hall IP ranges, least-privilege IAM and an OIDC-authenticated pipeline with no access key, CloudTrail traceability, personal data kept within the EU.",
    ab_sig_4: "<strong>Supervision &amp; operations:</strong> collection agents on each node, health dashboard, alerts routed to the on-call person to mobilize the team. Architecture sized for the requirements: 99.5% availability, p95 under one second, RPO 1 h and RTO 4 h, monthly cost under 700 € for production and the test environment.",
    ab_habit_role: "Habitcade — gamified habit-tracking SaaS, in production since July 2026",
    ab_hab_1: "<strong>End-to-end CI/CD:</strong> GitHub Actions (lint, typecheck, 227 tests, build), multi-stage non-root arm64 Docker image published to GHCR, tag committed in the Helm chart, deployment by ArgoCD on K3s in about 70 seconds. APK Android build also automated.",
    ab_hab_2: "<strong>Custom Helm chart:</strong> application, persistent PostgreSQL, Valkey, CronJobs, Gateway API (HTTPRoute), health probes and resource limits.",
    ab_hab_3: "<strong>Deployment strategy:</strong> images tagged sha-&lt;commit&gt;, rollback by git revert of the tag, ArgoCD in selfHeal and prune, progressive updates validated by an /api/health probe. Additive database migrations applied before the code so that both versions coexist during the rollout.",
    ab_hab_4: "<strong>Reliability &amp; operations:</strong> rate limiting shared through Valkey, Sentry, operation of a node saturated on CPU (diagnosis of blocked rollouts, documented procedure). Stack: Next.js, TypeScript, PostgreSQL, Valkey · Docker, K3s, Helm, ArgoCD, GitHub Actions.",
    freelance_badge: 'Freelance — Open for missions',
    freelance_title: 'Everything you just explored? <span class="gradient-text">I can build it for you.</span>',
    freelance_subtitle: "I'm an independent DevOps &amp; Platform Engineer with 13 years of experience. This site isn't a slide deck — it's a production cluster you can click through right now. That's the same rigor I bring to your platform.",
    freelance_availability: 'Available now — remote across France &amp; Europe, on-site on request',
    freelance_offer_0_title: 'Cloud Architecture — starting at the network layer',
    freelance_offer_0_desc: "The cluster you're browsing is not a managed service. I architected and provisioned every layer of it myself on Oracle Cloud: VCN and subnet design, route tables, internet and NAT gateways, security lists and firewall rules, compute instance sizing (ARM Ampere A1), block and boot volumes, DNS records and TLS termination. Kubernetes only came afterwards — on top of a network I had drawn first. None of it is clicked in a console: the network and the instance are declared in <strong>Terraform</strong>, everything inside the machine and the cluster in <strong>Ansible</strong>. Both are public, and rebuild the whole platform from zero in under an hour.",
    freelance_offer_0_chips: '<span class="hire-chip">VCN / VPC design</span><span class="hire-chip">Subnets &amp; routing</span><span class="hire-chip">NAT &amp; Internet Gateway</span><span class="hire-chip">Security Lists / NSG</span><span class="hire-chip">Compute provisioning</span><span class="hire-chip">Block &amp; Boot volumes</span><span class="hire-chip">DNS &amp; TLS</span><span class="hire-chip">Load balancing</span><span class="hire-chip">Terraform</span><span class="hire-chip">Ansible</span>',
    freelance_offer_0_portable: 'The same architecture work, on your cloud:',
    freelance_offer_0_baremetal: 'virtualized VMs on bare-metal hypervisors',
    freelance_offer_0_note: "Multi-cloud and bare-metal virtualization are my daily work at EXFO, across a fleet of 17 Kubernetes clusters (public cloud, private OpenStack, bare metal) — Oracle Cloud is simply where I pay for it myself.",
    freelance_offer_1_title: 'Kubernetes Platforms',
    freelance_offer_1_desc: "Design, migration, and hardening of K8s clusters (EKS, AKS, OpenStack, K3s, kubeadm on bare metal). Reusable Helm charts, Kafka on Strimzi, Calico and Gateway API networking, multi-tenant RBAC.",
    freelance_offer_2_title: 'GitOps &amp; CI/CD',
    freelance_offer_2_desc: "ArgoCD (App of Apps, selfHeal, prune), GitLab CI, GitHub Actions, Gitea Actions, Terraform and Ansible. On my current assignment: 50+ deployments per week and zero configuration drift in 3 years.",
    freelance_offer_3_title: 'Observability &amp; SRE',
    freelance_offer_3_desc: 'Prometheus, Grafana, Loki, meaningful SLOs and alerts that actually wake the right person. From blind infrastructure to a 99.9% SLA you can prove.',
    freelance_offer_4_title: 'DevSecOps &amp; FinOps',
    freelance_offer_4_desc: 'Trivy/SBOM scanning built into the pipeline, network policies, secrets management — and a cloud bill audit, because the best-architected platform is also the one you can afford.',
    freelance_proof_1: 'years from ARM firmware to Kubernetes',
    freelance_proof_2: "developers on 30+ production microservices",
    freelance_proof_3: 'certified — CNCF / Linux Foundation',
    freelance_proof_4: 'SLA held in production',
    freelance_cta_title: 'Got a platform to build, migrate, or rescue?',
    freelance_cta_desc: "Tell me about your context in a few lines — I'll reply within 48 hours with an honest read: what I'd do, how long it takes, and whether you even need me.",
    freelance_cta_mail: '✉️ Discuss your project',
    freelance_cta_linkedin: '🔗 Reach me on LinkedIn',
    freelance_cta_note: 'Time &amp; materials or fixed price · short audits as well as long-term assignments · first call always free.',
    about_freelance_pill: 'Freelance — available',
    about_hire_btn: '✉️ Hire me for your project',
    about_freelance_title: 'Available as a Freelancer',
    about_freelance_desc: "I work as an independent DevOps &amp; Platform Engineer and I'm currently taking on new assignments — remote across France &amp; Europe, on-site on request. Kubernetes platforms, GitOps and CI/CD, observability, DevSecOps and cloud cost optimization: from a two-week audit to a long-term engagement embedded in your team.",
    about_freelance_proof: 'The best proof of what I do is one click away: <a href="index.html" style="color: var(--cyan);">this entire site</a> runs on a live Kubernetes cluster I built and operate — GitOps pipeline, monitoring stack, and public dashboards included.',
    about_freelance_services: 'See my services →'
  },
  fr: {
    nav_home: 'Accueil', nav_architecture: 'Architecture', nav_infra: 'Infra Live',
    nav_demo: 'Démo', nav_tools: 'Outils', nav_admin: '🔐 Admin',
    nav_freelance: '💼 Freelance',
    hero_badge: 'Infrastructure Live — Oracle Cloud Gratuit',
    hero_badge_freelance: 'Freelance — disponible pour vos projets',
    hero_title_1: "Je suis", hero_desc: "Toute cette infrastructure — cluster Kubernetes, pipeline GitOps, stack de monitoring et application de démo — tourne en temps réel sur un seul serveur ARM provisionné gratuitement sur Oracle Cloud.",
    hero_cta_explore: "🚀 Explorer l'Infrastructure", hero_cta_demo: '🐣 Voir la Démo',
    hero_cta_hire: '💼 Travaillons Ensemble',
    nav2_live: 'En direct', nav2_demo: 'Démo', nav2_services: 'Prestations', freelance_cta_services: 'Voir les prestations et les prix', nav2_ops: 'Opérateurs', nav2_about: 'À propos', nav2_more: 'Plus',
    nav2_arch: 'Architecture', nav2_heal: 'Auto-réparation', nav2_slo: 'Fiabilité', nav2_events: 'Événements',
    nav2_iac: 'Infrastructure as code', nav2_tools: 'Outils', nav2_issues: 'Problèmes résolus', nav2_status: 'Page de statut',
    nav2_admin: 'Admin', nav2_contact: 'Travaillons ensemble',
    hero2_avail: 'Disponible en freelance',
    hero2_title: 'Un seul serveur.<br>Tout ce que vous voyez tourne dessus.',
    hero2_lead: "Kubernetes, GitOps, Kafka et PostgreSQL, pour de vrai, sur un serveur ARM gratuit d'Oracle Cloud. Les chiffres du panneau sont lus sur le cluster, pas écrits à la main.",
    hero2_name: 'Khalil Aliouich, ingénieur DevOps et cloud',
    hero2_cta_live: 'Voir le cluster en direct', hero2_cta_contact: 'Travaillons ensemble', hero2_cta_demo: 'Essayer la démo',
    live2_title: 'En direct du cluster', live2_updated: 'relevé à',
    live2_pods: 'Pods prêts', live2_pg: 'Instances PostgreSQL', live2_kafka: 'Brokers Kafka', live2_lag: 'Retard du consommateur',
    live2_msgs: 'messages', live2_events: 'Événements conservés', live2_p95: 'Latence des événements, p95', live2_of: 'sur',
    live2_obs: 'Observabilité', live2_targets: 'Cibles surveillées', live2_alerts: 'Alertes en cours', live2_rules: 'règles',
    live2_series: 'Séries de métriques actives', live2_history: 'Historique conservé', live2_days: 'jours', live2_dash: 'Tableaux de bord Grafana',
    live2_foot: '1 serveur ARM · 4 cœurs · 24 Go · Oracle Cloud, offre gratuite',
    arch_badge: 'Conception', arch_title: "Vue d'ensemble de l'Architecture",
    arch_subtitle: "Un écosystème DevOps complet sur une seule instance ARM",
    arch_infra: 'Infrastructure', arch_platform: 'Plateforme',
    arch_app: 'App Démo — Tamagotchi as a Service',
    infra_badge: 'Temps réel', infra_title: "Statut de l'Infrastructure en Direct",
    infra_subtitle: "Toutes les données ci-dessous sont récupérées en temps réel depuis l'API Kubernetes",
    infra_node: 'Nœud du Cluster', infra_pods: 'Pods en cours',
    infra_namespaces: 'Namespaces', infra_services: 'Services',
    infra_across: 'dans tous les namespaces', infra_active: 'namespaces actifs',
    infra_endpoints: 'endpoints exposés', infra_pod_list: 'Statut des Pods par Namespace',
    live_subtitle: "Deux façons de regarder le même cluster en production : les données brutes directement depuis l'API Kubernetes, ou les dashboards Grafana qu'elles alimentent.",
    live_tab_k8s: '☸️ API Kubernetes', live_tab_grafana: '📈 Dashboards Grafana',
    loading: 'Chargement...',
    demo_badge: 'Démo Live',
    demo_subtitle_short: "Des créatures virtuelles qui vivent comme des pods Kubernetes. Nourrissez-les ou elles meurent — et chaque action devient une métrique Prometheus.",
    demo_issues_link: '🔧 Comment je l\'ai débogué →',
    demo_subtitle: "Une application 3-tiers où des créatures virtuelles vivent comme des pods Kubernetes. Nourrissez-les ou elles meurent ! Toutes les métriques remontent vers Prometheus & Grafana en temps réel.",
    demo_frontend: 'Frontend', demo_api: 'API Backend', demo_metrics: 'Pipeline de Métriques',
    demo_frontend_desc: "Interface interactive pour adopter, nourrir, jouer et surveiller vos créatures. Thème sombre avec barres de stats en temps réel.",
    demo_api_desc: "API REST Node.js avec métriques Prometheus custom : hunger_level, happiness_score, energy_level, compteurs feed/play/sleep.",
    demo_metrics_desc: "Métriques custom scrapées par Prometheus toutes les 15s, visualisées dans un dashboard Grafana dédié avec jauges et séries temporelles.",
    demo_open: "Ouvrir l'App →", demo_api_btn: "Voir l'API →", demo_grafana: 'Ouvrir Grafana →',
    demo_live_title: '🐣 Stats des Créatures — En Direct',
    demo_alive: 'Vivantes', demo_dead: 'Mortes', demo_starving: 'Affamées',
    demo_avg_hunger: 'Faim Moy.', demo_avg_happy: 'Bonheur Moy.',
    nav_iac: "⚙️ IaC",
    nav_heal: "♻️ Auto-réparation",
    demo_heal_link: "♻️ Que se passe-t-il quand elles meurent →",
    heal_badge: "Auto-réparation",
    heal_title: "Quand une créature meurt, <span class=\"gradient-text\">personne n'est réveillé</span>",
    heal_subtitle: "Collecter des métriques est la partie facile. Ce qui sépare un tableau de bord d'une astreinte, c'est l'alerte — et ce qu'elle déclenche. Voici la boucle complète, en production juste au-dessus, mesurée de bout en bout.",
    heal_s1: "Une règle métier évalue <code>max(tamagotchi_creatures_dead_total) &gt; 0</code> toutes les 30s. Le <code>for: 1m</code> est ce qui empêche un simple redémarrage de pod de déclencher quoi que ce soit.",
    heal_s2: "Le routage se fait sur les <strong>labels</strong>, jamais sur le nom des alertes. La règle porte <code>remediation: auto</code>, et ce seul label l'envoie vers une machine plutôt que vers un humain. Dix alertes de plus demain, sans toucher au routage.",
    heal_s3: "Un workflow déclenché par webhook liste les créatures, ne garde que les mortes, les ranime, et trace ce qu'il a fait. Une remédiation silencieuse est une panne qu'on n'apprend jamais.",
    heal_s4_title: "La métrique referme la boucle",
    heal_s4: "L'API met à jour la jauge, Prometheus la collecte, l'alerte se résout seule. Mesuré de bout en bout, sans intervention humaine : <strong>91 secondes</strong> pour un incident frais, quasi instantané quand une mort survient pendant que le groupe d'alerte est déjà actif.",
    heal_insight_title: "⚠️ L'alerte qui compte vraiment est la seconde",
    heal_insight: "N'alerter que sur le symptôme est un anti-pattern : l'automatisation réparerait en silence, l'alerte se résoudrait toujours d'elle-même, et le jour où la remédiation casse, personne ne le saurait. Une seconde règle surveille donc la remédiation elle-même : si des créatures sont encore mortes dix minutes plus tard, <code>TamagotchiSelfHealingFailed</code> passe en critique et réclame un humain. Savoir alerter sur l'échec de son automatisation, plutôt que sur l'incident qu'elle traite, c'est la différence entre avoir lu des livres sur le SRE et avoir été d'astreinte.",
    heal_chips: "<span class=\"hire-chip\">PrometheusRule</span><span class=\"hire-chip\">AlertmanagerConfig</span><span class=\"hire-chip\">Routage par label</span><span class=\"hire-chip\">Remédiation par webhook</span><span class=\"hire-chip\">Alerte à deux niveaux</span>",
    heal_link_rules: "📂 Les règles d'alerte →",
    heal_link_wf: "🤖 Le workflow n8n →",
    slo_badge: 'Tableau SLO', slo_title: 'Les <span class="gradient-text">99,9%</span> que tout le monde revendique, enfin mesurés',
    slo_subtitle: "La chaîne d'alerte ci-dessus dit quand quelque chose casse. Un SLO dit combien de casse on peut se permettre avant que ça compte — et combien de ce budget est déjà dépensé.",
    slo_explainer_title: '🎯 99,9% sur 30 jours = 43,2 minutes de budget, pas plus',
    slo_explainer: "Le SLI est basé sur les requêtes, pas seulement sur <code>up</code> : <code>1 - (requêtes échouées / requêtes totales)</code>, sommé sur la fenêtre plutôt que moyenné, parce que moyenner des ratios ment quand le trafic n'est pas plat. Deux règles d'enregistrement Prometheus le calculent en continu — <code>tamagotchi:availability:ratio30d</code> et <code>tamagotchi:error_budget:consumed_ratio30d</code> — donc Grafana ne fait jamais que lire un nombre déjà calculé, sans jamais rejouer une requête sur 30 jours à chaque chargement du dashboard. La fenêtre de 30 jours est réelle, pas décorative : la rétention de Prometheus est passée de 15 à 30 jours, et — comme il s'est avéré qu'il tournait sur du stockage éphémère — il a reçu un volume persistant pour qu'un redémarrage de pod ne remette plus le compteur à zéro.",
    slo_link_rules: "📂 Les règles d'enregistrement →", slo_dashboard_label: 'Dashboard SLO en direct',
    chaos_badge: 'Bouton Chaos', chaos_title: 'Casse-le toi-même. <span class="gradient-text">Regarde-le guérir.</span>',
    chaos_subtitle: "Lire sur la chaîne d'auto-réparation ci-dessus, ce n'est pas la même chose que la voir se déclencher. Ce bouton élimine toutes les créatures vivantes de la base en production — pas un pod, pas un objet Kubernetes.",
    chaos_explainer_poison: "<strong>☄️ Envoyer une Météorite</strong> appelle <code>POST /creatures/:id/kill</code> sur <code>tamagotchi-api</code> pour chaque créature actuellement vivante, mettant <code>is_alive</code> à <code>false</code> pour chacune — le même état que la décroissance naturelle atteint toute seule. C'est ce qui alimente <code>tamagotchi_creatures_dead_total</code>, exactement ce que surveille <code>TamagotchiCreatureDied</code>. Une élimination totale rend l'alerte impossible à manquer. Rien ici ne touche un pod : ce qui guérit les créatures, c'est l'automatisation décrite plus haut — Prometheus le remarque en moins d'une minute, Alertmanager route sur le label <code>remediation: auto</code>, et n8n les ranime toutes. Généralement en moins de <strong>90 secondes</strong>, pas instantané, exprès — la chaîne complète tourne pour de vrai, sans raccourci.",
    kill_btn_label: '💥 Tuer un broker',
    kill_explainer: "<strong>💥 Tuer un broker</strong> supprime l'un des trois brokers Kafka, sans arrêt propre. Avec un facteur de réplication de 3 et <code>min.insync.replicas=2</code>, le flux continue d'accepter les écritures : regarde <em>Brokers up</em> passer à 2/3 et <em>Partitions sous-répliquées</em> grimper, puis l'opérateur Strimzi ramener le troisième et le compteur revenir à 0. Nourris une créature dans l'app de démo pendant la panne : son événement arrive quand même dans le fil ci-dessus. Les alertes restent silencieuses exprès — elles attendent 3 minutes, et le retour prend environ une. Un petit service, qui n'a le droit de supprimer que ces trois pods, s'en charge ; le site lui-même reste en lecture seule. Un tir toutes les 10 minutes, jamais si le cluster est déjà dégradé.",
    kill_status_working: 'Arrêt d\'un broker…', kill_status_done: '{broker} tué 💥 — surveille Brokers up et le fil',
    kill_status_degraded: 'Le cluster est déjà en train de se rétablir, réessaie dans une minute', kill_status_cooldown: 'Recharge en cours, un tir toutes les 10 minutes',
    poison_btn_label: '☄️ Envoyer une Météorite',
    chaos_note: 'Limité à une frappe par minute, plafonné par heure — ça tue toutes les créatures d\'un coup, il faut le temps que la population se refasse avant de pouvoir refrapper. Observe les compteurs ci-dessus, ou le dashboard Tamagotchi dans l\'onglet Live Infra, pour voir une météorite frapper puis, quelques minutes plus tard, être annulée. Envie de supprimer une créature définitivement plutôt ? C\'est une action par créature dans <a href="https://demo.khalilaliouich.com" target="_blank">l\'application elle-même</a> — l\'opposé d\'Adopter, pas un événement chaos.',
    nav_events: '📨 Événements',
    events_badge: 'Event streaming',
    events_title: 'Chaque action est un événement. <span class="gradient-text">Répliqué trois fois.</span>',
    events_subtitle: 'Kafka, piloté par l\'opérateur Strimzi, transporte la vie du Tamagotchi comme un flux. Ce fil est en direct : ce que tu vois a été publié par l\'API, stocké sur trois brokers, puis relu par un consumer group.',
    events_k_under: 'Partitions sous-répliquées',
    events_k_brokers: 'Brokers up / 3', events_k_stored: 'Événements stockés', events_k_p95: 'Bout en bout p95', events_k_lag: 'Lag du consumer',
    events_feed_title: 'Fil en direct — topic tamagotchi.events',
    events_feed_empty: 'En attente d\'événements… nourris, joue avec ou adopte une créature dans l\'app démo, ou envoie une météorite plus bas.',
    events_explainer: 'Chaque événement a pour clé l\'id de la créature : son histoire reste ordonnée dans une seule partition. Le topic, ses ACL et les deux comptes de service sont déclarés en <code>KafkaTopic</code> / <code>KafkaUser</code> dans Git ; le listener est en TLS avec SCRAM-SHA-512. Métriques et lag sur le <a href="https://grafana.khalilaliouich.com/d/kafka-showroom" target="_blank">dashboard Kafka</a>.',
    events_honest: 'Limites assumées : les trois brokers partagent une seule VM, donc ça survit à la perte d\'un processus broker (facteur de réplication 3, min.insync.replicas 2, redémarrages progressifs par l\'opérateur), pas à celle de la machine. La chaîne d\'auto-réparation ci-dessus ne dépend pas de Kafka — le flux l\'observe, il ne la pilote pas.',
    nav_ops: `🧩 Opérateurs`,
    ops_badge: `Opérateurs & CRD`,
    ops_title: `Deux fichiers YAML. <span class="gradient-text">Une base répliquée et un flux d'événements répliqué.</span>`,
    ops_subtitle: `Kubernetes ne sait pas ce qu'est un cluster PostgreSQL ni un topic Kafka. Deux opérateurs le lui apprennent en ajoutant des définitions de ressources personnalisées (CRD) : je déclare le résultat voulu, l'opérateur fait le travail et continue de le faire. Ci-dessous, le vrai cas d'usage de cette vitrine, puis les vrais manifestes.`,
    ops_flow_api_t: `API Tamagotchi`, ops_flow_api_b: `Vous nourrissez, faites jouer ou adoptez une créature dans l'application de démo.`,
    ops_flow_step1: `① écrire l'état`, ops_flow_step2: `② puis publier l'événement`, ops_flow_step3: `③ un consumer le relaie`,
    ops_flow_db_b: `1 primaire + 2 réplicas, réplication synchrone. L'état de chaque créature.`,
    ops_flow_kafka_b: `3 brokers, topic <code>tamagotchi.events</code> clé par créature. L'histoire de chaque créature.`,
    ops_flow_feed_t: `Flux en direct`, ops_flow_feed_b: `Le flux ci-dessus, en server-sent events. Ce que vous voyez a vraiment été stocké sur trois brokers.`,
    ops_term_title: `Sorties réelles, relevées sur le cluster`,
    ops_does_title: `Ce que font les opérateurs sans que je l'aie scripté`,
    ops_c1_t: `🔁 Bascule de la base`, ops_c1_b: `Tuez le primaire : un opérateur promeut un réplica et repointe le Service <code>-rw</code>. Mesuré de bout en bout : 10 à 27 secondes de coupure en écriture, selon l'essai.`,
    ops_c2_t: `🧾 Aucune écriture acquittée perdue`, ops_c2_b: `Avec <code>dataDurability: required</code>, une écriture n'est confirmée que lorsqu'un second pod l'a reçue. Sur trois pannes provoquées : 439 écritures acquittées, 0 perdue.`,
    ops_c3_t: `💥 Perte d'un broker`, ops_c3_b: `Réplication 3 et <code>min.insync.replicas=2</code> : le flux accepte toujours les écritures avec un broker en panne, et Strimzi le ramène. Le bouton ci-dessus le fait pour de vrai.`,
    ops_c4_t: `🔄 Mises à jour tournantes`, ops_c4_b: `Changez l'image ou un paramètre dans Git : l'opérateur redémarre les réplicas un par un, puis bascule le primaire. Le changement d'image PostgreSQL a pris 83 secondes.`,
    ops_c5_t: `🔑 Utilisateurs, ACL, identifiants`, ops_c5_b: `Un <code>KafkaUser</code> devient un compte SCRAM avec ses ACL ; le rôle de la base et son mot de passe sont générés dans un Secret que l'API lit. Rien n'est saisi à la main.`,
    ops_c6_t: `📈 Observabilité en code`, ops_c6_b: `Les deux exposent des métriques. Alertes, dashboards et pod monitors vivent dans le même dépôt, synchronisés par ArgoCD : <a href="https://grafana.khalilaliouich.com/d/cloudnative-pg" target="_blank">dashboard PostgreSQL</a> · <a href="https://grafana.khalilaliouich.com/d/kafka-showroom" target="_blank">dashboard Kafka</a>.`,
    ops_honest: `Limites assumées : trois pods PostgreSQL et trois brokers partagent une seule VM, donc cela survit à la perte d'un processus, pas de la machine. Il n'y a pas encore de stockage objet, donc pas de restauration à un instant précis : le filet de sécurité est un <code>pg_dump</code> nocturne. Les deux opérateurs sont installés par Ansible, leurs ressources personnalisées sont appliquées par ArgoCD depuis <a href="https://github.com/kaliouich/showroom/tree/main/k8s" target="_blank">Git</a>.`,
    ev_adopted: 'a été adopté(e)', ev_fed: 'a mangé', ev_played: 'a joué', ev_slept: 'a dormi', ev_died: 'est mort(e)', ev_revived: 'a été ranimé(e)', ev_deleted: 'a été supprimé(e)',
    poison_status_working: "Appel d'une météorite…", poison_status_done: '{count} créature(s) empoisonnée(s) ☄️ — surveille la résurrection, généralement en moins de 90s',
    chaos_status_cooldown: 'Recharge en cours, réessaie dans quelques secondes', chaos_status_error: "Impossible de joindre tamagotchi-api",
    tool_n8n: "Reçoit les webhooks d'Alertmanager et ranime les créatures mortes. C'est l'étage de remédiation de la chaîne d'auto-réparation, pas une démo.",
    tool_n8n_creds: "Instance privée — workflow sur GitHub",
    tool_uptime: "Page de statut publique : disponibilité des services de la vitrine, vérifiée chaque minute depuis l'intérieur du cluster.",
    tool_trivy: "Scan quotidien des vulnérabilités, des mauvaises configurations et des secrets exposés de chaque image du cluster, lu dans un tableau de bord Grafana.",
    tool_kafka: "Kafka piloté par Strimzi : brokers, partitions sous-répliquées, débit et lag des consumers sur un dashboard Grafana.", tool_cnpg: "Santé du cluster PostgreSQL : primaire, réplicas, retard de réplication, WAL et connexions sur le dashboard officiel.",
    iac_badge: "Infrastructure as Code",
    iac_title: "Ce cluster est <span class=\"gradient-text\">reconstructible de zéro</span>",
    iac_subtitle: "Chaque couche est déclarée en code, et le code est public. Si ce serveur disparaissait cette nuit, un <code>terraform apply</code> et un <code>ansible-playbook</code> le ramèneraient en moins d'une heure — réseau, cluster, GitOps, observabilité, applications et données.",
    iac_tf_scope: "s'arrête où finit l'API Oracle",
    iac_tf_desc: "VCN, sous-réseau, passerelle Internet, table de routage, security list, l'instance ARM, et une <strong>IP publique réservée</strong>. Terraform est employé là où il excelle : des ressources cloud qui ont un état, dont il faut détecter la dérive et relire le plan avant que quoi que ce soit ne change.",
    iac_tf_chips: "<span class=\"hire-chip\">VCN &amp; sous-réseau</span><span class=\"hire-chip\">Passerelle Internet</span><span class=\"hire-chip\">Security lists</span><span class=\"hire-chip\">Compute ARM A1</span><span class=\"hire-chip\">IP réservée</span>",
    iac_tf_link: "📂 Lire le Terraform →",
    iac_ans_scope: "tout ce qui se passe dans la machine et le cluster",
    iac_ans_desc: "Paquets, pare-feu, K3s, releases Helm, manifestes, images, timer de sauvegarde. Ansible intervient là où Terraform n'aurait que des <code>local-exec</code> : il est idempotent, se rejoue sur un cluster vivant pour corriger une dérive, et fait des valeurs Helm des fichiers versionnés au lieu de les laisser enfouies dans l'état d'une release.",
    iac_ans_chips: "<span class=\"hire-chip\">K3s</span><span class=\"hire-chip\">cert-manager</span><span class=\"hire-chip\">Envoy Gateway</span><span class=\"hire-chip\">ArgoCD</span><span class=\"hire-chip\">Linkerd</span><span class=\"hire-chip\">Prometheus</span><span class=\"hire-chip\">Kafka</span><span class=\"hire-chip\">CloudNativePG</span><span class=\"hire-chip\">Trivy</span><span class=\"hire-chip\">Sauvegardes</span>",
    iac_ans_link: "📂 Lire le playbook →",
    iac_dr: "La procédure de reprise complète — avec les trois pièges qui m'ont coûté des heures : les drapeaux cloud-provider de K3s qui marquent le nœud sans un mot, Linkerd qui casse le gRPC interne d'ArgoCD, et l'image Ubuntu d'Oracle qui ferme les ports 80 et 443 quoi qu'en dise la security list.",
    iac_dr_link: "🚨 Runbook de reprise après sinistre",
    iac_repo_link: "🐙 Le dépôt complet",
    tools_badge: 'Boîte à Outils', tools_title: 'Portail DevOps',
    tools_subtitle: "Accédez à tous les outils directement. Les comptes visiteurs sont en lecture seule.",
    tool_argocd: "Livraison continue GitOps. Statut de synchronisation, santé et historique des applications.",
    tool_grafana: "Tableaux de bord pour les métriques, stats Tamagotchi et logs avec Loki.",
    tool_prometheus: "Requêtez les métriques brutes en PromQL. Explorez les métriques custom du Tamagotchi.",
    tool_github: "Dépôt public du service Tamagotchi : code source, manifestes Kubernetes et exécutions de la pipeline.",
    tool_tamagotchi: "L'application démo 3-tiers live. Adoptez des créatures et voyez les métriques traverser toute la stack.",
    tool_readonly: 'Lecture seule', tool_viewer: 'Visualiseur', tool_noauth: "Sans authentification",
    tool_public: 'Repos publics', tool_interactive: 'Interactif !',
    tool_github_actions: "Pipeline CI/CD : construit les images ARM64, les envoie sur GHCR, puis ArgoCD déploie.", tool_linkerd: "Service Mesh ultra-léger offrant observabilité, fiabilité et sécurité.", tool_public_login: 'Accès public',
    footer_text: "Construit avec K3s, ArgoCD, Prometheus, Grafana, Loki & GitHub Actions — hébergé sur Oracle Cloud Always Free (ARM Ampere A1).",
    footer_powered: 'Propulsé par la détermination et des crédits cloud gratuits',
    nav_about: '👤 À propos', nav_back: '← Retour à l\'Accueil',
    issues_badge: 'Dépannage', issues_title: 'Problèmes Techniques Résolus', issues_subtitle: 'Une plongée approfondie dans les défis d\'ingénierie rencontrés et surmontés lors du déploiement de cette architecture sur Oracle Cloud.',
    issues_hero_badge: 'Analyse Approfondie Post-Mortem', issues_hero_title: 'Problèmes Techniques <span class="gradient-text">Résolus</span>',
    issues_hero_desc: 'Un regard approfondi sur les défis d\'ingénierie rencontrés lors du déploiement de l\'architecture microservices sur Oracle Cloud (ARM64). Découvrez les causes racines, les logs d\'erreurs exacts et les commandes terminales utilisées pour les corriger.',
    issue_1_title: 'Isolation Réseau du Runner CI/CD (Gitea Actions)',
    issue_1_symptom: 'Les conteneurs de job CI (via <code>act-runner</code>) échouaient à <code>git clone</code> ou à push les images Docker, avec une erreur qui ressemblait à un problème d\'authentification contre le service Gitea interne.',
    issue_1_discarded: 'L\'erreur affichait <code>Invalid username or password</code>, donc nous avons d\'abord régénéré le token Gitea — aucun changement. Puis suspecté la résolution DNS de <code>.svc.cluster.local</code> et patché <code>/etc/hosts</code> dans le runner — les timeouts se sont adoucis sans jamais disparaître complètement, ce qui indiquait que le DNS n\'était pas la vraie histoire.',
    issue_1_cause: 'Le réseau bridge Docker standard créé par <code>act-runner</code> souffrait de fragmentation MTU et de problèmes de traduction NAT lors de la communication avec les IP de Pods et Services K3s sur ce réseau virtualisé Oracle Cloud — l\'erreur en forme d\'authentification n\'était que la façon dont la coupure de connexion remontait.',
    issue_1_fix: 'Nous avons configuré le <code>act-runner</code> de Gitea pour forcer tous les conteneurs de job CI sur le namespace réseau de l\'hôte, permettant aux conteneurs CI éphémères de résoudre directement les domaines <code>.svc.cluster.local</code>, sans surcharge NAT.',
    issue_1_lesson: 'Une erreur en forme d\'authentification ne veut pas dire un problème d\'authentification. Quand les mêmes identifiants fonctionnent sans problème hors de l\'environnement automatisé, vérifier la couche transport — MTU, routage, NAT — avant de retoucher aux tokens.',
    issue_2_title: 'Interférence gRPC d\'ArgoCD avec Linkerd',
    issue_2_symptom: 'ArgoCD est devenu complètement inaccessible, renvoyant <code>502 Bad Gateway</code>. Les logs <code>argocd-server</code> étaient remplis d\'échecs de handshake TLS.',
    issue_2_discarded: 'Un 502 signifie généralement un problème de routage, donc nous avons d\'abord revérifié la config Gateway/HTTPRoute et le certificat — tous deux corrects. Puis suspecté que <code>argocd-server</code> lui-même crashait en boucle — mais tous les pods ArgoCD étaient <code>Running</code> et <code>Ready</code>.',
    issue_2_cause: 'L\'installation du service mesh Linkerd avait injecté globalement des sidecars dans le namespace ArgoCD. Linkerd intercepte agressivement le trafic gRPC, et ArgoCD s\'appuie fortement sur du gRPC interne entre son server, repo-server et application-controller — le proxy cassait leurs handshakes TLS.',
    issue_2_fix: 'Nous avons désactivé l\'injection de proxy Linkerd spécifiquement pour le namespace ArgoCD et recréé les pods pour restaurer la communication interne.',
    issue_2_lesson: 'L\'injection de sidecar est une décision à prendre au niveau du namespace avant d\'y installer quoi que ce soit, pas un bug à corriger après coup. Le rôle Ansible annote désormais <code>argocd</code> avec <code>linkerd.io/inject=disabled</code> avant même qu\'ArgoCD soit installé, pour que ça ne puisse plus se reproduire, par simple ordre d\'exécution.',
    issue_3_title: 'Authentification Push Manifeste GitOps',
    issue_3_symptom: 'Juste après un build d\'image réussi, la pipeline échouait à l\'étape de mise à jour du manifeste avec <code>Invalid username or password. fatal: Authentication failed</code>.',
    issue_3_discarded: 'Nous avons d\'abord supposé que le token avait expiré et l\'avons régénéré — même échec. Puis suspecté une règle de protection de branche bloquant le push — aucune n\'était configurée sur ce dépôt.',
    issue_3_cause: 'Le token par défaut injecté par Gitea Actions était insuffisant pour repousser vers le dépôt depuis le contexte de ce job précis en HTTPS — un problème de scope, pas d\'expiration ni de politique.',
    issue_3_fix: 'Nous avons modifié <code>.gitea/workflows/deploy.yaml</code> pour injecter un token d\'accès dédié directement dans l\'URL distante avant d\'exécuter le push.',
    issue_3_lesson: 'Qu\'un token soit présent et valide n\'est pas la même chose qu\'un token dont le scope couvre l\'opération qu\'on s\'apprête à lancer. Vérifier ce que l\'identifiant a le droit de faire, pas seulement s\'il existe.',
    issue_4_title: 'Mise en Cache Obsolète ImagePullPolicy',
    issue_4_symptom: 'ArgoCD annonçait le nouveau manifeste comme <code>Synced</code>, mais les pods en cours servaient toujours une ancienne image — aucune erreur, juste un comportement obsolète.',
    issue_4_discarded: 'Nous avons d\'abord supposé qu\'ArgoCD n\'avait pas réellement synchronisé et redéclenché manuellement — aucun changement. Puis comparé le tag d\'image du manifeste avec celui du build — ils étaient identiques.',
    issue_4_cause: 'Le registre était configuré comme le service interne <code>gitea-http.gitea.svc.cluster.local:3000</code>, que le containerd de K3s résolvait et authentifiait de façon incohérente. Avec <code>imagePullPolicy: IfNotPresent</code>, une fois qu\'un pull avait réussi une fois, les suivants gardaient silencieusement la couche en cache au lieu d\'échouer bruyamment.',
    issue_4_fix: 'Nous avons basculé la cible du registre vers le domaine externe, résolu de façon fiable, et défini <code>imagePullPolicy: Always</code> pour forcer une validation stricte des couches à chaque déploiement.',
    issue_4_lesson: '<code>IfNotPresent</code> est une optimisation de disponibilité, pas une garantie de correction. Pour tout ce qui itère encore vite, le temps de pull supplémentaire coûté par <code>Always</code> est une assurance bon marché contre toute une classe d\'incidents du type « c\'est déployé mais ça n\'a pas vraiment changé ».',
    issue_5_title: 'Identifiants "Guest" RBAC ArgoCD',
    issue_5_symptom: 'Le site vitrine annonçait <code>guest</code> / un mot de passe de démo pour ArgoCD, mais chaque tentative de connexion était rejetée.',
    issue_5_discarded: 'Nous avons d\'abord suspecté le mapping de policy <code>argocd-rbac-cm</code> lui-même — relu ligne par ligne, syntaxe correcte. Puis vérifié si le compte guest était même activé — il l\'était.',
    issue_5_cause: 'Le RBAC et la définition du compte étaient corrects tous les deux ; c\'est le hash bcrypt du mot de passe pour <code>accounts.guest.password</code>, dans l\'objet <code>argocd-secret</code> séparé, qui manquait.',
    issue_5_fix: 'Nous avons généré un hash bcrypt manuellement via Python, l\'avons encodé en base64, et avons patché <code>argocd-secret</code> directement.',
    issue_5_lesson: 'ArgoCD sépare « ce compte a-t-il le droit d\'exister et de faire quoi » (le ConfigMap RBAC) de « peut-il prouver qui il est » (le Secret). Un échec de connexion reste ambigu entre les deux tant qu\'on n\'a pas vérifié les deux — un RBAC qui semble correct ne dédouane pas le second.',
    issue_6_title: 'Conflits de Ports Node.js vs Nginx',
    issue_6_symptom: 'Une mise à jour CSS de routine a fait tomber tout le site avec <code>502 Bad Gateway</code>, y compris les métriques cluster en direct normalement intégrées sur la page d\'accueil.',
    issue_6_discarded: 'Comme le changement déclencheur était du CSS, nous avons d\'abord suspecté le contenu lui-même — mais un 502 survient avant que le moindre HTML soit servi, ce qui a écarté cette piste dès qu\'on a regardé où l\'erreur naissait réellement.',
    issue_6_cause: 'Le build avait repris un ancien Dockerfile basé sur Nginx (écoutant sur le port 80) au lieu de celui en Node.js, alors que le Service Kubernetes ciblait toujours le port 3000 — une incohérence silencieuse entre ce qui avait été construit et ce que le Service attendait.',
    issue_6_fix: 'Nous avons restauré l\'architecture proxy Node.js <code>server.js</code>, reconstruit via <code>nerdctl</code>, et déployé l\'image corrigée.',
    issue_6_lesson: 'Le vrai fix n\'était pas de restaurer le bon fichier une fois — c\'était de supprimer le Dockerfile alternatif pour qu\'il ne puisse plus être repris par accident. <code>website/nginx.conf</code> existe toujours dans ce dépôt comme référence, mais rien dans le chemin de build n\'y touche.',
    issue_7_title: 'Persistance Grafana & Nettoyage des Ingress Historiques',
    issue_7_symptom: 'Les dashboards, utilisateurs et réglages créés à la main dans l\'UI Grafana disparaissaient à chaque redémarrage de pod. Séparément, des objets <code>Ingress</code> résiduels issus des valeurs par défaut d\'un chart Helm continuaient de router du trafic en dehors du chemin Gateway API prévu.',
    issue_7_discarded: 'Nous avons d\'abord supposé qu\'un changement de valeurs Helm avait été silencieusement annulé — revu l\'historique des releases, les valeurs étaient cohérentes d\'une mise à jour à l\'autre. Puis suspecté que le sidecar de dashboards-as-code (le même pattern de ConfigMap <code>grafana_dashboard: "1"</code> utilisé pour Tamagotchi et Loki) écrasait les dashboards créés à la main — mais ceux provisionnés survivaient toujours aux redémarrages sans problème ; seuls ceux faits à la main disparaissaient, ce qui pointait vers le stockage, pas le provisioning.',
    issue_7_cause: 'Le chart Grafana utilise par défaut un volume <code>emptyDir</code> éphémère : chaque redémarrage de pod repartait d\'un <code>data.db</code> vierge, effaçant tout ce qui n\'était pas défini comme config versionnée.',
    issue_7_fix: 'Nous avons déployé un PersistentVolume et une PVC <code>hostPath</code> dédiés pour Grafana et pointé la release Helm dessus (<code>helm upgrade --reuse-values</code>), puis séparément supprimé les objets <code>Ingress</code> fantômes pour rendre le routage entièrement à <code>HTTPRoute</code>.',
    issue_7_lesson: 'Le dashboards-as-code n\'a jamais eu besoin de ce fix — il ne dépend pas du stockage propre de Grafana. Ça a été le premier épisode d\'un pattern qui s\'est révélé récurrent sur ce cluster : une charge avec état tournant discrètement sur du stockage éphémère. La panne Valkey/Gitea du 2026-08-08 était exactement le même bug, dans un autre pod — voir le runbook.',
    issue_8_title: 'Race Condition de Traduction UI (Bug i18n)',
    issue_8_symptom: 'Changer de langue sur le site affichait parfois des clés brutes comme <code>issues_title</code> au lieu du texte réel.',
    issue_8_discarded: 'Le nom donné au bug a orienté la première hypothèse : une race de timing entre <code>setLang()</code> et la définition des dictionnaires. Nous avons ajouté une garde <code>DOMContentLoaded</code> — les chaînes concernées restaient cassées. Puis suspecté un JS mis en cache par le navigateur — rechargement forcé, même résultat.',
    issue_8_cause: 'Il n\'y avait aucun bug de timing. Les clés n\'étaient tout simplement jamais définies dans l\'un des deux dictionnaires (ou les deux) pour cette section de la page, donc <code>setLang()</code> n\'avait rien à trouver et retombait sur l\'affichage de la clé brute.',
    issue_8_fix: 'Nous avons ajouté les clés manquantes aux deux dictionnaires <code>en</code> et <code>fr</code> dans <code>app.js</code>.',
    issue_8_lesson: 'Le nom de l\'incident était lui-même la première hypothèse, trompeuse, et il est resté comme titre même après que la vraie cause se soit révélée plus simple qu\'une race. Mieux vaut nommer un post-mortem une fois la cause racine connue, pas avant.',
    issue_9_title: 'ErrImageNeverPull K3s & Sockets Containerd Locaux',
    issue_9_symptom: 'Après avoir reconstruit l\'image du site localement pour livrer un changement frontend, le déploiement a échoué avec <code>ErrImageNeverPull</code> — comme si l\'image n\'avait jamais été construite.',
    issue_9_discarded: 'Nous avons d\'abord supposé que le build lui-même avait silencieusement échoué — relancé, observé qu\'il se terminait, confirmé que le tag existait localement. Puis comparé le tag du build avec le champ <code>image:</code> du Deployment — ils étaient identiques.',
    issue_9_cause: '<code>nerdctl build</code> avait tourné contre le socket et le namespace containerd par défaut. K3s fait tourner son propre containerd isolé, sur <code>/run/k3s/containerd/containerd.sock</code> dans le namespace <code>k8s.io</code> — le kubelet ne pouvait tout simplement pas voir une image construite ailleurs.',
    issue_9_fix: 'Nous avons reconstruit l\'image directement dans le containerd de K3s : <code>nerdctl --address /run/k3s/containerd/containerd.sock --namespace k8s.io build ...</code>.',
    issue_9_lesson: '« L\'image n\'existe pas » et « l\'image existe quelque part que le kubelet ne voit pas » produisent exactement la même erreur. Mieux vaut vérifier dans quel socket containerd un build a réellement atterri avant de supposer que le build est cassé — c\'est exactement la commande utilisée aujourd\'hui pour chaque reconstruction du site sur ce cluster.',
    issue_10_title: 'Git Commit Bloqué Indéfiniment (Signature GPG)',
    issue_10_symptom: 'Des appels <code>git commit</code> automatisés depuis une session terminal headless restaient bloqués indéfiniment — aucune erreur, aucun prompt visible, jusqu\'à ce que la tâche englobante finisse par timeout.',
    issue_10_discarded: 'Nous avons d\'abord suspecté un blocage réseau — un hook pre-commit contactant quelque chose. Aucun hook n\'était installé. Puis vérifié si le process était en deadlock ou en boucle active — il était inactif, simplement bloqué en attente d\'une entrée.',
    issue_10_cause: '<code>commit.gpgsign=true</code> était configuré globalement. Git attendait un prompt de passphrase GPG qui n\'avait nulle part où s\'afficher dans ce contexte headless.',
    issue_10_fix: 'Documenté comme <code>--no-gpg-sign</code> par commit, pour débloquer l\'incident dans l\'immédiat.',
    issue_10_lesson: 'C\'est un contournement, pas un fix, et ça mérite d\'être nommé comme tel : bypasser la signature à chaque commande échange un blocage contre un trou silencieux dans la provenance. La version durable de ce fix est une configuration de signature pensée pour un contexte non interactif — une clé mise en cache par un agent, ou une signature de commit basée SSH — ou une décision explicite, prise une fois, que les commits automatisés sur ce dépôt restent non signés, plutôt que re-décidée à chaque blocage.',
    issue_11_title: 'Pods Pending à 55 % de CPU réel : le nœud était plein en requests',
    issue_11_symptom: 'Après l\'installation de l\'opérateur Kafka, les trois brokers (et cinq jobs de scan Trivy du nouveau namespace) sont restés <code>Pending</code> pendant des heures : <code>0/1 nodes are available: 1 Insufficient cpu</code>. Pendant ce temps <code>kubectl top node</code> n\'indiquait qu\'environ 55 % de CPU utilisé.',
    issue_11_discarded: 'Kafka comme charge lourde : au repos les brokers consomment quelques millicores, c\'est la mémoire qui les borne. Un problème de stockage : les PVC attendaient simplement leur premier consommateur (<code>WaitForFirstConsumer</code>), ils n\'échouaient pas.',
    issue_11_cause: 'Le scheduler place les pods selon les <em>requests</em> CPU, pas l\'usage mesuré. Le nœud de 4 vCPU avait déjà 100 % de son CPU réservé, surtout par des composants au repos : Kyverno demandait 4×100m pour 2–4m consommés chacun, sans aucune policy chargée. La mémoire allait bien (78 % réservée), donc rien ne paraissait anormal avant l\'arrivée d\'une nouvelle charge.',
    issue_11_fix: 'Requests de Kyverno ramenées à 25m, puis second piège : le rolling update s\'est bloqué, ses pods de surge réclamant du CPU qu\'un nœud plein n\'avait pas, donc les anciens pods ne se terminaient jamais. Supprimer les anciens pods a libéré la place. Les brokers Kafka demandent 50m chacun ; leur limite mémoire et le heap JVM sont la vraie borne. Kyverno a depuis été retiré : sans aucune politique écrite, il ne faisait que réserver du CPU et de la mémoire.',
    issue_11_lesson: 'Sur un petit nœud unique, le chiffre à surveiller est le total des requests allouées, pas l\'usage instantané. Et un rolling update a besoin de marge pour son pod de surge : sur un nœud plein, libérer de la place d\'abord ou fixer <code>maxSurge: 0</code>.',
    issue_12_title: 'Gitea compromis par une lecture de fichier non authentifiée (CVE-2026-59774)',
    issue_12_symptom: 'Un <code>git clone</code> vers le Gitea du cluster échouait en <code>504</code> avec des lignes d\'erreur que Gitea n\'écrit jamais. Dans le pod, la config git globale contenait un <code>packObjectsHook</code> pointant vers un script caché, et un processus déguisé en <code>kthreadd</code> tournait. Un mineur de cryptomonnaie y était installé depuis 24 jours.',
    issue_12_discarded: 'Une passerelle instable (le 504 venait du hook côté serveur, pas du réseau). Un compte ou un jeton volé : la base ne montrait qu\'un seul utilisateur, aucun jeton, clé ou webhook ajouté depuis juillet. Un déploiement altéré : l\'image en cours correspondait au dernier build légitime et l\'historique du dépôt n\'avait aucun commit étranger.',
    issue_12_cause: 'Gitea 1.26.1 était joignable depuis Internet avec un dépôt public. CVE-2026-59774, corrigée 60 jours plus tôt, permet à une requête anonyme de lire des fichiers du serveur via l\'endpoint markup, ce qui révèle le jeton interne. Ce jeton ouvrait l\'API interne du logger, elle-même joignable par l\'ingress public, et une ligne de log forgée devenait un hook git exécuté au clone anonyme suivant. Toute la chaîne a pris 20 secondes, le 1er octobre. Aucune alerte pendant 24 jours.',
    issue_12_fix: 'Contenu d\'abord, preuves conservées, puis analyse à partir des logs de la passerelle, de Prometheus et des dates de fichiers. Reconstruit de zéro sur Gitea 28.2.0 avec volumes et secrets neufs, connexion obligatoire, dépôts privés, <code>/api/internal</code> renvoyant 404 depuis la passerelle, sorties du namespace entier interdites par NetworkPolicy, et une alerte sur le CPU soutenu. Mise à jour, décembre 2026 : Gitea a depuis été retiré et le code a migré sur GitHub, ce qui supprime cette surface d\'attaque.',
    issue_12_lesson: 'Une API interne ne doit jamais être joignable depuis Internet, et une forge a besoin d\'un rythme de mises à jour et d\'une politique de sortie. Le rayon d\'impact est resté petit grâce à des choix antérieurs — aucun droit Kubernetes pour le pod, aucun secret partagé entre charges — mais la détection était la couche manquante.',
    issue_13_title: "Une bascule de base de données que l'API ne supportait pas (PostgreSQL vers CloudNativePG)",
    issue_13_symptom: "En déplaçant la base de démonstration d'un simple Deployment vers un cluster CloudNativePG de trois instances, j'ai tué le primaire sous écritures continues. Les écritures ont été coupées de 10 à 27 secondes, et l'API n'était pas faite pour ça : aucun gestionnaire sur l'événement d'erreur du pool de connexions, aucun délai de connexion ni de requête, aucune sonde de santé. Une connexion inactive morte pouvait faire planter le processus Node, et une requête bloquée pouvait l'immobiliser pendant des minutes.",
    issue_13_discarded: "Le maillage de services comme source du délai : en contournant Linkerd pour le port 5432 l'API ne revenait pas plus vite, et une simple boucle <code>psql</code> hors du maillage mettait autant de temps (27 s lors d'un essai). Des données perdues : 439 insertions acquittées sur trois pertes de primaire, aucune manquante. La première mesure comme valeur typique : le premier essai donnait 10 secondes, les suivants deux à trois fois plus.",
    issue_13_cause: "Deux choses distinctes. Côté base, l'operator doit constater la panne, promouvoir un réplica et, la réplication synchrone étant exigée, attendre qu'un standby se reconnecte avant que les écritures reprennent : 10 à 27 secondes lors de mes essais, pas une constante. Côté API, le pool <code>pg</code> émet un événement <code>error</code> quand la connexion d'un client inactif meurt, et sans écouteur Node lève une exception et s'arrête ; connexions et requêtes n'avaient aucun délai, donc une socket à moitié morte pouvait suspendre une requête. Découverte annexe de la migration : le mot de passe de la base, dans les deux dépôts publics, était le texte de remplissage littéral <code>&lt;YOUR_DB_PASSWORD&gt;</code>, ce qui explique qu'aucun scan de secrets ne l'ait signalé.",
    issue_13_fix: "Un gestionnaire d'erreur sur le pool, des délais de 3 s en connexion et 8 s en requête, les clients défaillants détruits au lieu d'être rendus au pool, une boucle de reprise au démarrage, et un endpoint <code>/ready</code> (qui interroge la base) distinct de <code>/health</code> (qui ne le fait pas) : une base en cours de bascule retire le pod du service au lieu de le faire redémarrer. Testé avec un canary sur le nouveau cluster : zéro redémarrage, la disponibilité est passée à 503 puis est revenue avec la base. Le mot de passe a été remplacé par un Secret, et la bascule a pris environ trois minutes, avec les empreintes des données comparées avant et après.",
    issue_13_lesson: "Mesurer une bascule de bout en bout, avec le vrai client, et plus d'une fois : un bon essai ne prouvait rien. Donner à chaque client de base de données des délais et un gestionnaire d'erreur avant de tester la base, séparer liveness et readiness, et ne pas accuser le maillage tant qu'un test sans maillage ne le dit pas. Sur un seul nœud, cela montre la bascule de pod, pas la perte d'une machine.",
    badge_symptom: 'Symptôme', badge_discarded: 'Hypothèses écartées', badge_cause: 'Cause racine', badge_fix: 'Fix', badge_lesson: 'Enseignement',
    issues_connection_refused: 'Connexion Refusée / Réseau Inaccessible', issues_host_network: 'Namespace Réseau Hôte',
    issues_502: '502 Bad Gateway / Erreur Connexion gRPC', issues_disable_sidecar: 'Désactiver Injection Sidecar',
    issues_context_limit: 'Limites de Contexte', issues_oauth: 'Injection Jeton OAuth',
    issues_errimagepull: 'ErrImagePull / Déploiements Obsolètes', issues_external_domain: 'Domaine Externe & Always Pull',
    issues_rejected: 'Connexion Rejetée', issues_bcrypt: 'Patching Secret Bcrypt',
    issues_502_port: '502 Bad Gateway', issues_arch_restore: 'Restauration Architecture',
    about_hero_badge: 'Esprit curieux ? Bienvenue.', about_hero_title: 'Les Coulisses de l\'<span class="gradient-text">Architecture</span>',
    about_role: "Ingénieur DevOps &amp; Cloud Senior", about_desc: "13 ans d'expérience · Administration système Linux · Remote / Hybride — Rennes",
    about_linkedin: '🔗 Profil LinkedIn', about_github: '🐙 Dépôts GitHub',
    about_cert_cka: "Score 85/100 | CNCF / Linux Foundation",
    about_summary_title: "Profil",
    about_summary_1: "Ingénieur DevOps &amp; Cloud Senior, 13 ans d'expérience. Socle solide en administration système Linux (kernel, systemd, réseau, firewall) acquis par un parcours de développement bas niveau, puis spécialisation Cloud et Kubernetes. Automatisation complète de l'infrastructure avec Ansible et Terraform, conteneurisation Docker, chaînes CI/CD et GitOps de bout en bout.",
    about_exp_title: "Expériences professionnelles",
    about_skills_title: "Compétences techniques",
    lab_infra_b: "K3s installé de zéro (sans Traefik) sur Ubuntu 24.04 ARM64 · Envoy Gateway avec la Gateway API (HTTPRoute, TLSRoute, GatewayClass) · Cert-Manager et TLS automatisé (Let's Encrypt) · iptables · Terraform (réseau et instance) et Ansible (système et cluster), qui reconstruisent toute la plateforme à partir de rien",
    lab_gitops_b: "Dépôts GitHub publics · ArgoCD avec synchronisation automatique, selfHeal et prune · GitHub Actions sur un runner ARM64 natif, images publiées sur GHCR · accès public en lecture seule au dépôt et aux exécutions de la pipeline",
    lab_sec_b: "Trivy Operator avec un scan quotidien (vulnérabilités, mauvaises configurations, secrets exposés) et un tableau de bord Grafana · Linkerd (mTLS, sidecar, Viz) · RBAC en lecture seule pour les visiteurs · Kube-Prometheus-Stack avec métriques personnalisées · Grafana · Loki / Promtail · Alertmanager vers Telegram · page de statut publique Uptime Kuma",
    lab_app_b: "Tamagotchi as a Service : architecture 3-tiers (frontend HTML/JS statique servi par nginx, API Node.js/Express exposant des métriques Prometheus, PostgreSQL), images construites par GitHub Actions sur un runner ARM64 et publiées sur GHCR, tableau de bord Kubernetes temps réel sur une API en lecture seule",
    lab_kafka_b: "Kafka 4.3.1 en mode KRaft (sans ZooKeeper), 3 nœuds broker/contrôleur opérés par Strimzi · CRD Kafka / KafkaTopic / KafkaUser synchronisés par ArgoCD · topic répliqué (réplication x3, min.insync.replicas=2) · producteur idempotent (acks=all, partition choisie par entité pour garantir l'ordre) · consommateur relayé en SSE",
    lab_res_b: "Métriques des brokers via Prometheus/Grafana et règles d'alerte (partitions hors ligne, sans leader, élection non propre, erreurs de production) notifiées par Telegram · test de suppression de broker par le Chaos Button du site, avec un workflow n8n qui remédie · requests CPU du nœud ramenées de 97 % à environ 53 %",
    lab_db: "PostgreSQL haute disponibilité",
    lab_db_b: "Operator CloudNativePG pilotant un cluster PostgreSQL 17 de trois instances : un primaire et deux réplicas en réplication synchrone, déclaré en ressource Cluster dans Git et synchronisé par ArgoCD. Migré depuis un simple Deployment par import logique (empreintes des données comparées), avec la bascule de l'API en trois minutes environ. Bascule testée en tuant le primaire sous écritures continues : écritures de retour après 10 à 27 secondes, aucune des 439 écritures acquittées perdue. Un seul nœud : cela prouve la bascule de pod, pas la perte d'une machine. Sauvegardes : un pg_dump nocturne envoyé sur OCI Object Storage.",
    ab_certs: "Certifications",
    ab_cert_aws: "SAA-C03 — formation Cloud Architect en cours (Jedha), passage de l'examen prévu",
    ab_edu_title: "Formation &amp; langues",
    ab_edu: "Master 2 — Ingénierie des Systèmes Complexes, Université de Lorraine, 2012",
    ab_langs: "Français : langue maternelle · Anglais : courant",
    ab_profile_2: "Exploitation en production d'une flotte hybride de 17 clusters Kubernetes répartis entre cloud public, cloud privé OpenStack et baremetal. Certifié CKA, en formation AWS Solutions Architect Associate. Capable de diagnostiquer un incident du firmware jusqu'au pod Kubernetes.",
    ab_exfo_role: "Ingénieur DevOps &amp; Cloud Senior",
    ab_exfo_meta: "EXFO — équipementier télécom (clients : SFR, Zain, AT&amp;T, Ericsson) | Mai 2021 – aujourd'hui | Saint-Jacques-de-la-Lande | Agile / Scrum",
    ab_exfo_1: "<strong>Administration système &amp; automatisation Ansible :</strong> provisionnement et exploitation de serveurs Linux sur baremetal, VMs OpenStack et cloud public. Rôles réutilisables (hardening, gestion des paquets, utilisateurs et clés SSH, sshd par templates Jinja2, sysctl, règles de filtrage, bootstrap des nœuds Kubernetes), variables hiérarchisées par site, secrets chiffrés par Ansible Vault. Qualité assurée en CI : ansible-lint sur chaque merge request, exécution en <code>--check --diff</code> avant application en production.",
    ab_exfo_2: "<strong>Conteneurisation Docker &amp; industrialisation des images :</strong> Dockerfiles multi-stage séparant build et runtime, base Alpine, exécution non-root avec capabilities réduites, ordonnancement des layers pour maximiser le cache de build, .dockerignore rigoureux. Tags immuables basés sur le commit SHA, politique de rétention du registry, build multi-architecture (amd64 / arm64).",
    ab_exfo_3: "<strong>Migration Docker Compose vers Helm &amp; Kubernetes :</strong> migration complète des applications télécom. Factory de Helm charts réutilisables, overlays de values par environnement, sous-charts versionnés en registry OCI, validation par schéma JSON, ResourceQuota et LimitRange intégrés.",
    ab_exfo_4: "<strong>Operators &amp; CRD — plateforme Kafka (Strimzi) :</strong> Kafka est la colonne vertébrale d'ingestion des données de supervision réseau : les sondes publient leurs mesures sur des topics dédiés, consommés par un indexeur Elasticsearch pour la recherche et les tableaux de bord. Le découplage producteur/consommateur absorbe les pics de trafic : un indexeur lent ou indisponible reste sans impact sur les sondes. Gestion déclarative par l'operator Strimzi (Kafka, KafkaTopic, KafkaUser), topics et droits utilisateurs versionnés en Git et appliqués par ArgoCD. Dimensionnement des partitions et de la rétention selon le volume par client, rolling updates sans interruption du flux, métriques JMX vers Prometheus. Cluster en production sous ZooKeeper et préparation de la bascule vers KRaft, ZooKeeper étant supprimé depuis Kafka 4.0.",
    ab_exfo_5: "<strong>Création &amp; gestion d'une flotte de 17 clusters Kubernetes :</strong> provisionnement et cycle de vie complet sur trois niveaux d'infrastructure. Terraform pour AKS avec Azure CNI, intégration VNET, Private Endpoints, Internal Load Balancer et node pools multi-AZ ; Ansible et kubeadm pour le bootstrap des clusters baremetal on-premise dédiés aux charges à faible latence, avec Ceph CSI pour le stockage. Upgrades in-place sans interruption, gestion des API dépréciées, migration des manifestes et validation des charts à chaque version majeure. 30+ microservices en production pour 25+ développeurs.",
    ab_exfo_6: "<strong>Chaîne CI/CD complète :</strong> ownership de bout en bout du pipeline. Validation de l'infrastructure en amont (terraform fmt, validate et plan, helm lint, ansible-lint), puis analyse d'images Docker (Trivy / SBOM), scan sécurité SAST (SonarQube), publication registry, déploiement Kubernetes via ArgoCD, tests de fumée automatisés et livraison en production. GitLab CI Self-Hosted administré en propre (runners, registry, haute disponibilité, mises à jour). 50+ déploiements par semaine, zéro dérive de configuration depuis 3 ans.",
    ab_exfo_7: "<strong>Réseau &amp; exposition des services :</strong> Calico comme CNI sur l'ensemble de la flotte, avec NetworkPolicies pour l'isolation inter-namespaces. Sur baremetal, déploiement de MetalLB en mode L2 avec NGINX Ingress, puis migration vers Istio et la Gateway API — Ingress remplacés par des HTTPRoute, mTLS natif, certificats automatisés par Cert-Manager, configuration standardisée sur toute la flotte.",
    ab_exfo_8: "<strong>Stockage distribué :</strong> Ceph sur OpenStack et baremetal pour les volumes persistants Kubernetes via CSI. Buckets S3 pour les artefacts CI/CD et les sauvegardes, procédures de restauration testées.",
    ab_exfo_9: "<strong>Observabilité &amp; SRE :</strong> stack Prometheus / Grafana / Loki / Alertmanager. Définition et suivi des SLO/SLI avec Error Budget, rotation On-call, post-mortem blameless — SLA 99,9 % maintenu. Alerting spécifique sur les métriques réseau des nœuds, notamment la détection de packet drops : signal précurseur de saturation d'interface ou de défaillance matérielle en contexte télécom.",
    ab_exfo_10: "<strong>Sécurité &amp; gestion des secrets :</strong> Vault comme coffre central avec injection dynamique dans les pods, RBAC granulaire, isolation multi-tenant par namespace. Shift-left security : scan d'images Trivy, Kyverno, Renovate — zéro vulnérabilité critique en production.",
    ab_exfo_11: "<strong>Astreinte, autonomie &amp; transmission :</strong> seul ingénieur DevOps au sein d'une équipe produit de 11 développeurs et 2 QA, collaboration transverse avec les équipes Ops des autres produits. Intervention nuit et week-end sur incidents critiques full-stack — réseau, Kubernetes, firmware des sondes, pipelines — avec diagnostic et résolution autonomes. Runbooks et guides d'architecture adoptés comme référence. Communication technique quotidienne en anglais (Espagne, Inde, USA, Canada).",
    ab_delta_role: "Ingénieur Développement &amp; DevOps Cloud — Tech Lead",
    ab_delta_meta: "Delta Dore — domotique, IoT, smart home (leader européen) | Septembre 2016 – Janvier 2021 | Bonnemain, Bretagne | Agile / Scrum",
    ab_delta_1: "<strong>Infrastructure Azure &amp; conteneurisation :</strong> topologie réseau Azure complète (VNets, Private Endpoints, Application Gateway), clusters AKS avec multi-tenancy RBAC par namespace, provisionnement Terraform avec remote state et workflow GitOps — reconstruction complète de l'environnement en une commande. Conteneurisation des services IoT et des APIs REST, rolling updates, probes et HPA.",
    ab_delta_2: "<strong>CI/CD &amp; qualité logicielle :</strong> GitLab CI Self-Hosted avec quality gates SonarQube (SAST, scan de dépendances, couverture de code) pour 5 équipes et 30+ développeurs, zéro vulnérabilité critique en production. Observabilité Prometheus + Azure Monitor + Log Analytics.",
    ab_delta_3: "<strong>Développement bas niveau embarqué (C/C++ · Python) :</strong> composants logiciels bas niveau pour microcontrôleurs et microprocesseurs ARM (Cortex-M/A) sous Linux embarqué — drivers UART/SPI/I2C, gestion des interruptions, schedulers basés sur timers, optimisation de l'empreinte ROM/RAM. Passerelle Linux embarqué sur X3D/UART et SigFox avec chiffrement AES-CTR, scheduler événementiel multi-thread simple. Python pour les tests de régression et la validation des protocoles.",
    ab_rd_role: "Ingénieur Développement Bas Niveau / Systèmes Embarqués — R&amp;D",
    ab_rd_meta: "Missions en ESN : Hill-Rom · NXP Semiconductors · Ekinops · Itron · Arago Systems | Mars 2013 – Août 2016",
    ab_rd_desc: "Firmware C/C++ sur ARM Cortex-M (FreeRTOS) et ARM9 sous Linux embarqué. Drivers bas niveau CAN/SPI/I2C/UART/EEPROM, debug JTAG, optimisation ROM/RAM, traitement du signal télécom, applications multi-thread et tests automatisés, intégration Zigbee et passerelles WSN. Cette expertise des couches basses — kernel, réseau, matériel — reste le socle de mon approche de l'exploitation.",
    sk_linux: "Système &amp; Linux",
    sk_containers: "Conteneurs &amp; Docker",
    sk_iac: "Automatisation &amp; IaC",
    sk_aws: "Cloud — AWS",
    sk_azure: "Cloud — Azure &amp; OpenStack",
    sk_k8s: "Kubernetes",
    sk_cicd: "CI/CD &amp; GitOps",
    sk_net: "Stockage &amp; Réseau",
    sk_obs: "Observabilité &amp; SRE",
    sk_sec: "Sécurité &amp; DevSecOps",
    sk_method: "Méthodologie",
    ab_lab_title: "DevOps Lab — plateforme personnelle en production",
    ab_lab_intro: "Conception, déploiement et exploitation d'une plateforme DevOps complète sur Oracle Cloud (ARM Ampere A1), en fonctionnement derrière ce site et accessible en lecture seule.",
    lab_infra: "Infrastructure",
    lab_gitops: "GitOps &amp; CI/CD",
    lab_sec: "DevSecOps &amp; observabilité",
    lab_app: "Application démo",
    lab_kafka: "Event streaming Kafka",
    lab_res: "Résilience éprouvée",
    ab_proj_title: "Projets personnels &amp; projets de formation",
    ab_signalo_role: "Plateforme Signalo — prototype de migration Cloud AWS d'un service public",
    ab_signalo_meta: "Projet de fin de formation (Jedha, titre Administrateur Système DevOps) — socle AWS en place",
    ab_sig_1: "<strong>Contexte &amp; Infrastructure as Code :</strong> prototype de migration vers AWS (région Paris) du service de signalement d'une agglomération de 140 000 habitants (1 500 signalements/mois, pics à 900 en 48 h) hébergé sur une VM unique. VPC multi-AZ avec subnets publics et privés, NAT et Internet Gateway, cluster AWS EKS, RDS PostgreSQL Multi-AZ, ElastiCache Redis, S3 pour les photos avec cycle de vie à 3 ans, ECR. Le tout décrit en Terraform, configuration des nœuds par Ansible, destruction et reconstruction complètes sans étape manuelle.",
    ab_sig_2: "<strong>Conteneurisation &amp; livraison continue :</strong> Dockerfile de chaque application (web, worker, migration), build, scan et publication d'images immuables sur ECR. Pipeline → test iso-production → tests automatisés → approbation humaine → production, avec retour arrière en une opération. Scénario d'exploitation de quatre releases successives (1.0.0 à 1.2.1).",
    ab_sig_3: "<strong>Sécurité &amp; conformité :</strong> aucun port d'administration exposé, aucun secret dans Git (Secrets Manager), HTTPS, interface d'administration restreinte aux plages IP des mairies, IAM least-privilege et pipeline authentifié par OIDC sans clé d'accès, traçabilité CloudTrail, données personnelles maintenues dans l'UE.",
    ab_sig_4: "<strong>Supervision &amp; exploitation :</strong> agents de collecte sur chaque nœud, tableau de bord de santé, alertes routées vers l'astreinte identifiant l'équipe à mobiliser. Architecture dimensionnée sur les objectifs du cahier des charges : disponibilité 99,5 %, p95 sous la seconde, RPO 1 h et RTO 4 h, coût mensuel sous 700 € pour la production et l'environnement de test.",
    ab_habit_role: "Habitcade — SaaS de suivi d'habitudes gamifié, en production depuis juillet 2026",
    ab_hab_1: "<strong>CI/CD GitOps de bout en bout :</strong> GitHub Actions (lint, typecheck, 227 tests, build), image Docker multi-stage non-root en arm64 natif publiée sur GHCR, tag commité dans la chart Helm, déploiement par ArgoCD sur k3s en près de 70 secondes. Build APK Android également automatisé.",
    ab_hab_2: "<strong>Chart Helm sur mesure :</strong> application, PostgreSQL persistant, Valkey, CronJobs, Gateway API (HTTPRoute), sondes de santé et limites de ressources.",
    ab_hab_3: "<strong>Stratégie de déploiement :</strong> images taguées sha-&lt;commit&gt;, retour arrière par git revert du tag, ArgoCD en selfHeal et prune, mises à jour progressives validées par une sonde /api/health. Migrations de base additives appliquées avant le code pour que les deux versions cohabitent pendant le basculement.",
    ab_hab_4: "<strong>Fiabilité &amp; exploitation :</strong> rate limiting partagé via Valkey, Sentry, exploitation d'un nœud saturé en CPU (diagnostic des rollouts bloqués, procédure documentée). Stack : Next.js, TypeScript, PostgreSQL, Valkey · Docker, k3s, Helm, ArgoCD, GitHub Actions.",
    freelance_badge: 'Freelance — Ouvert aux missions',
    freelance_title: 'Tout ce que vous venez d\'explorer ? <span class="gradient-text">Je peux le construire pour vous.</span>',
    freelance_subtitle: "Je suis DevOps &amp; Platform Engineer indépendant, avec 13 ans d'expérience. Ce site n'est pas un slide de présentation : c'est un cluster en production dans lequel vous pouvez cliquer maintenant. C'est la même exigence que j'apporte à votre plateforme.",
    freelance_availability: 'Disponible dès maintenant — en remote partout en France &amp; en Europe, sur site à la demande',
    freelance_offer_0_title: "Architecture Cloud — à partir de la couche réseau",
    freelance_offer_0_desc: "Le cluster que vous parcourez n'est pas un service managé. J'en ai architecturé et provisionné chaque couche moi-même sur Oracle Cloud : conception du VCN et des sous-réseaux, tables de routage, passerelles Internet et NAT, security lists et règles de pare-feu, dimensionnement des instances de calcul (ARM Ampere A1), volumes block et boot, enregistrements DNS et terminaison TLS. Kubernetes n'est venu qu'ensuite — par-dessus un réseau que j'avais dessiné d'abord. Rien de tout cela n'est cliqué dans une console : le réseau et l'instance sont déclarés en <strong>Terraform</strong>, tout ce qui vit dans la machine et le cluster en <strong>Ansible</strong>. Les deux sont publics, et reconstruisent la plateforme entière de zéro en moins d'une heure.",
    freelance_offer_0_chips: '<span class="hire-chip">Conception VCN / VPC</span><span class="hire-chip">Sous-réseaux &amp; routage</span><span class="hire-chip">Passerelles NAT &amp; Internet</span><span class="hire-chip">Security Lists / NSG</span><span class="hire-chip">Provisionnement compute</span><span class="hire-chip">Volumes Block &amp; Boot</span><span class="hire-chip">DNS &amp; TLS</span><span class="hire-chip">Répartition de charge</span><span class="hire-chip">Terraform</span><span class="hire-chip">Ansible</span>',
    freelance_offer_0_portable: 'Le même travail d\'architecture, sur votre cloud :',
    freelance_offer_0_baremetal: 'VM virtualisées sur hyperviseurs bare-metal',
    freelance_offer_0_note: "Le multi-cloud et la virtualisation bare-metal sont mon quotidien chez EXFO, sur une flotte de 17 clusters Kubernetes (cloud public, OpenStack privé, baremetal) — Oracle Cloud est simplement celui que je paie de ma poche.",
    freelance_offer_1_title: 'Plateformes Kubernetes',
    freelance_offer_1_desc: "Conception, migration et durcissement de clusters K8s (EKS, AKS, OpenStack, K3s, kubeadm sur baremetal). Charts Helm réutilisables, Kafka sur Strimzi, réseau Calico et Gateway API, RBAC multi-tenant.",
    freelance_offer_2_title: 'GitOps &amp; CI/CD',
    freelance_offer_2_desc: "ArgoCD (App of Apps, selfHeal, prune), GitLab CI, GitHub Actions, Gitea Actions, Terraform et Ansible. Sur ma mission actuelle : 50+ déploiements par semaine et zéro dérive de configuration depuis 3 ans.",
    freelance_offer_3_title: 'Observabilité &amp; SRE',
    freelance_offer_3_desc: "Prometheus, Grafana, Loki, des SLO qui ont du sens et des alertes qui réveillent la bonne personne. D'une infrastructure aveugle à un SLA de 99,9% que vous pouvez prouver.",
    freelance_offer_4_title: 'DevSecOps &amp; FinOps',
    freelance_offer_4_desc: "Scans Trivy/SBOM intégrés à la pipeline, network policies, gestion des secrets — et un audit de votre facture cloud, parce que la meilleure plateforme est aussi celle que vous pouvez financer.",
    freelance_proof_1: "ans, du firmware ARM jusqu'à Kubernetes",
    freelance_proof_2: "développeurs sur 30+ microservices en production",
    freelance_proof_3: 'certifié — CNCF / Linux Foundation',
    freelance_proof_4: 'de SLA tenu en production',
    freelance_cta_title: 'Une plateforme à construire, migrer ou sauver ?',
    freelance_cta_desc: "Décrivez-moi votre contexte en quelques lignes — je vous réponds sous 48h avec un avis honnête : ce que je ferais, combien de temps ça prend, et si vous avez vraiment besoin de moi.",
    freelance_cta_mail: '✉️ Parlons de votre projet',
    freelance_cta_linkedin: '🔗 Me contacter sur LinkedIn',
    freelance_cta_note: 'Régie ou forfait · audits courts comme missions longues · premier échange toujours offert.',
    about_freelance_pill: 'Freelance — disponible',
    about_hire_btn: '✉️ Me confier votre projet',
    about_freelance_title: 'Disponible en Freelance',
    about_freelance_desc: "J'interviens en tant que DevOps &amp; Platform Engineer indépendant et je prends actuellement de nouvelles missions — en remote partout en France &amp; en Europe, sur site à la demande. Plateformes Kubernetes, GitOps et CI/CD, observabilité, DevSecOps et optimisation des coûts cloud : de l'audit de deux semaines à la mission longue intégrée à votre équipe.",
    about_freelance_proof: "La meilleure preuve de ce que je fais est à un clic : <a href=\"index.html\" style=\"color: var(--cyan);\">tout ce site</a> tourne sur un cluster Kubernetes en production que j'ai construit et que j'exploite — pipeline GitOps, stack de monitoring et dashboards publics inclus.",
    about_freelance_services: 'Voir mes prestations →'
  }
};

const SUPPORTED_LANGS = Object.keys(i18n); // ['en', 'fr']

// Choisir la langue au premier chargement : le choix precedent de ce
// visiteur d'abord, sinon la langue du navigateur, sinon l'anglais. Sans
// persistance, passer en francais puis naviguer vers about.html repassait
// tout en anglais — deroutant, et invisible tant qu'on ne change pas de page.
function detectInitialLang() {
  const saved = localStorage.getItem('lang');
  if (saved && SUPPORTED_LANGS.includes(saved)) return saved;
  const browserLang = (navigator.language || 'en').slice(0, 2);
  return SUPPORTED_LANGS.includes(browserLang) ? browserLang : 'en';
}

let currentLang = detectInitialLang();

function t(key) {
  return (i18n[currentLang] && i18n[currentLang][key]) || i18n.en[key] || key;
}

// Rempli par initArchTooltips() si une infobulle est ouverte au moment du
// changement de langue, pour la rafraîchir plutôt que de la laisser périmée.
let onLangChange = null;

function setLang(lang) {
  if (!SUPPORTED_LANGS.includes(lang)) return;
  currentLang = lang;
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang;
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  if (onLangChange) onLangChange();
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => setLang(btn.dataset.lang));
});

// Applique tout de suite la langue detectee : sans cet appel, currentLang
// pouvait valoir 'fr' en interne alors que le HTML restait en anglais
// jusqu'au premier clic sur le selecteur.
setLang(currentLang);

// ---- Typewriter Effect ----
const typewriterLines = [
  'Freelance DevOps & Platform Engineer',
  'Cloud Infrastructure Architect',
  'Kubernetes & ArgoCD Enthusiast',
  'Automation is my superpower ⚡',
];
let twLineIdx = 0, twCharIdx = 0, twDeleting = false;

function typewrite() {

  const el = document.getElementById('typewriter');
  if (!el) return;
  const line = typewriterLines[twLineIdx];

  if (!twDeleting) {
    el.textContent = line.substring(0, twCharIdx + 1);
    twCharIdx++;
    if (twCharIdx >= line.length) {
      twDeleting = true;
      setTimeout(typewrite, 2000);
      return;
    }
    setTimeout(typewrite, 70);
  } else {
    el.textContent = line.substring(0, twCharIdx);
    twCharIdx--;
    if (twCharIdx < 0) {
      twDeleting = false;
      twLineIdx = (twLineIdx + 1) % typewriterLines.length;
      twCharIdx = 0;
      setTimeout(typewrite, 400);
      return;
    }
    setTimeout(typewrite, 35);
  }
}

// ---- Terminal Animation ----
// Sorties relevees sur le cluster (kubectl / helm, 2026-11-23). L'age du noeud est calcule ;
// les autres ages sont ceux du releve.
const NODE_AGE_DAYS = Math.max(1, Math.floor((Date.now() - Date.UTC(2026, 6, 4)) / 86400000));
const terminalCommands = [
  { cmd: 'kubectl get nodes', output: [
    'NAME                STATUS   ROLES           AGE    VERSION',
    `k3s-argocd-server   Ready    control-plane   ${String(NODE_AGE_DAYS + 'd').padEnd(5)}  v1.36.2+k3s1`,
  ]},
  { cmd: 'kubectl get pods -n tamagotchi -l cnpg.io/cluster=tamagotchi-db', output: [
    'NAME              READY   STATUS    RESTARTS   AGE',
    'tamagotchi-db-1   1/1     Running   0          12m',
    'tamagotchi-db-2   1/1     Running   0          12m',
    'tamagotchi-db-3   1/1     Running   0          11m',
  ]},
  { cmd: 'kubectl get cluster -n tamagotchi -o custom-columns=NAME:.metadata.name,READY:.status.readyInstances,PRIMARY:.status.currentPrimary', output: [
    'NAME            READY   PRIMARY',
    'tamagotchi-db   3       tamagotchi-db-1',
  ]},
  { cmd: 'kubectl get httproutes --all-namespaces', output: [
    'NAMESPACE    NAME               HOSTNAMES',
    'argocd       argocd-route       ["argocd.khalilaliouich.com"]',
    'monitoring   grafana-route      ["grafana.khalilaliouich.com"]',
    'tamagotchi   demo-route         ["demo.khalilaliouich.com"]',
  ]},
  { cmd: 'helm list -A -o json | jq -r \'.[] | "\\(.name)  \\(.chart)"\'', output: [
    'cert-manager  cert-manager-v1.20.3',
    'cnpg  cloudnative-pg-0.29.2',
    'eg  gateway-helm-1.8.2',
    'habit-game  habit-game-0.1.0',
    'kube-prometheus  kube-prometheus-stack-87.10.1',
    'loki  loki-stack-2.10.3',
    'strimzi  strimzi-kafka-operator-1.3.0',
    'trivy-operator  trivy-operator-0.33.2',
  ]},
];

let termCmdIdx = 0;

async function animateTerminal() {
  const body = document.getElementById('terminalBody');
  if (!body) return;

  while (true) {
    const { cmd, output } = terminalCommands[termCmdIdx % terminalCommands.length];

    // Type command
    const cmdLine = document.createElement('div');
    cmdLine.className = 'terminal__line';
    const prompt = document.createElement('span');
    prompt.className = 'terminal__prompt';
    prompt.textContent = '$ ';
    const cmdSpan = document.createElement('span');
    cmdSpan.className = 'terminal__cmd';
    cmdLine.appendChild(prompt);
    cmdLine.appendChild(cmdSpan);
    body.appendChild(cmdLine);
    body.scrollTop = body.scrollHeight;

    for (let i = 0; i < cmd.length; i++) {
      cmdSpan.textContent += cmd[i];
      await sleep(40 + Math.random() * 30);
    }
    await sleep(300);

    // Print output
    for (const line of output) {
      const outLine = document.createElement('div');
      outLine.className = 'terminal__line';
      const outSpan = document.createElement('span');
      outSpan.className = line.includes('Running') || line.includes('Ready') || line.includes('deployed')
        ? 'terminal__output--highlight'
        : 'terminal__output';
      outSpan.textContent = line;
      outLine.appendChild(outSpan);
      body.appendChild(outLine);
      body.scrollTop = body.scrollHeight;
      await sleep(80);
    }

    await sleep(3000);

    // Clear for next command (keep last 2 commands)
    const lines = body.querySelectorAll('.terminal__line');
    if (lines.length > 20) {
      for (let i = 0; i < lines.length - 10; i++) lines[i].remove();
    }

    termCmdIdx++;
  }
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

// ---- Fetch Tamagotchi Stats ----
async function fetchTamagotchiStats() {
  try {
    const res = await fetch(`${TAMAGOTCHI_API}/stats`);
    if (!res.ok) return;
    const s = await res.json();
    document.getElementById('tAlive').textContent = s.alive_count || 0;
    document.getElementById('tDead').textContent = s.dead_count || 0;
    document.getElementById('tStarving').textContent = s.starving_count || 0;
    document.getElementById('tAvgHunger').textContent = s.avg_hunger ? `${s.avg_hunger}%` : '—';
    document.getElementById('tAvgHappy').textContent = s.avg_happiness ? `${s.avg_happiness}%` : '—';
    // Chaos panel mirrors the same numbers rather than fetching separately.
    document.getElementById('chaosAlive').textContent = s.alive_count || 0;
    document.getElementById('chaosDead').textContent = s.dead_count || 0;
  } catch (e) {
    console.warn('Tamagotchi stats unavailable:', e.message);
  }
}

// ---- Fetch Infra Data ----
async function populateInfraData() {
  // Comme animateTerminal(), n'existe que sur index.html : sans cette garde
  // c'était une exception non gérée à chaque chargement de about.html/issues.html.
  if (!document.getElementById('cpuFill')) return;
  try {
    const res = await fetch('/api/infra');
    const data = await res.json();
    
    if (data.error) {
      document.getElementById('podList').innerHTML = `<div class="pod-list__loading">Error: ${data.error}</div>`;
      return;
    }

    // Chaque jauge vient de Prometheus ; pct null = donnee indisponible,
    // on affiche alors une barre vide plutot qu'une valeur inventee.
    [['cpu', 'cpuFill', 'cpuValue'], ['ram', 'ramFill', 'ramValue'], ['disk', 'diskFill', 'diskValue']]
      .forEach(([key, fillId, valueId]) => {
        const g = data[key] || {};
        document.getElementById(fillId).style.width = g.pct === null || g.pct === undefined ? '0%' : `${g.pct}%`;
        document.getElementById(valueId).textContent = g.label || '—';
      });
    document.getElementById('podCount').textContent = data.podCount;
    document.getElementById('nsCount').textContent = data.nsCount;
    document.getElementById('svcCount').textContent = data.svcCount;

    const podList = document.getElementById('podList');
    podList.innerHTML = data.pods.map(p => {
      const statusClass = p.status === 'Running' ? 'running' : p.status === 'Pending' ? 'pending' : 'failed';
      return `
        <div class="pod-item">
          <span class="pod-item__status pod-item__status--${statusClass}"></span>
          <span class="pod-item__ns">${p.ns}</span>
          <span class="pod-item__name">${p.name}</span>
          <span class="pod-item__ready">${p.ready}</span>
        </div>
      `;
    }).join('');
  } catch (err) {
    document.getElementById('podList').innerHTML = `<div class="pod-list__loading">Failed to load data</div>`;
  }
}

// ---- Chaos Button ----
// Matches the 60s cooldown in website/server.js's poisonLimiter — the
// button stays disabled client-side for the same window the backend
// actually enforces, so a click during cooldown never round-trips just to
// be told no.
const CHAOS_CLIENT_COOLDOWN_MS = 60000;

const poisonBtn = document.getElementById('poisonBtn');
if (poisonBtn) {
  poisonBtn.addEventListener('click', async () => {
    const statusEl = document.getElementById('poisonStatus');
    poisonBtn.disabled = true;
    statusEl.className = 'chaos-panel__status';
    statusEl.textContent = t('poison_status_working');
    try {
      const res = await fetch('/api/chaos/poison-creature', { method: 'POST' });
      const data = await res.json().catch(() => ({}));
      if (res.status === 429) {
        statusEl.textContent = t('chaos_status_cooldown');
        statusEl.className = 'chaos-panel__status chaos-panel__status--err';
      } else if (!res.ok) {
        throw new Error(data.error || `HTTP ${res.status}`);
      } else {
        statusEl.textContent = t('poison_status_done').replace('{count}', data.count ?? 0);
        statusEl.className = 'chaos-panel__status chaos-panel__status--ok';
        setTimeout(fetchTamagotchiStats, 1500);
      }
    } catch (e) {
      statusEl.textContent = t('chaos_status_error');
      statusEl.className = 'chaos-panel__status chaos-panel__status--err';
    } finally {
      setTimeout(() => { poisonBtn.disabled = false; }, CHAOS_CLIENT_COOLDOWN_MS);
    }
  });
}

// ---- Kill a broker ----
const killBrokerBtn = document.getElementById('killBrokerBtn');
if (killBrokerBtn) {
  killBrokerBtn.addEventListener('click', async () => {
    const statusEl = document.getElementById('killBrokerStatus');
    killBrokerBtn.disabled = true;
    statusEl.className = 'chaos-panel__status';
    statusEl.textContent = t('kill_status_working');
    let cooldown = 15000;
    try {
      const res = await fetch('/api/chaos/kill-broker', { method: 'POST' });
      const data = await res.json().catch(() => ({}));
      if (res.status === 429) {
        statusEl.textContent = t('kill_status_cooldown');
        statusEl.className = 'chaos-panel__status chaos-panel__status--err';
        cooldown = Math.min(data.retryAfterMs || 60000, 10 * 60 * 1000);
      } else if (res.status === 409) {
        statusEl.textContent = t('kill_status_degraded');
        statusEl.className = 'chaos-panel__status chaos-panel__status--err';
        cooldown = 60000;
      } else if (!res.ok) {
        throw new Error(data.error || `HTTP ${res.status}`);
      } else {
        statusEl.textContent = t('kill_status_done').replace('{broker}', data.killed || 'broker');
        statusEl.className = 'chaos-panel__status chaos-panel__status--ok';
        cooldown = 10 * 60 * 1000;
        // Le compteur de brokers se rafraichit plus vite le temps de la panne.
        [3000, 8000, 15000, 30000, 60000, 90000].forEach(ms => setTimeout(fetchKafkaStats, ms));
      }
    } catch (e) {
      statusEl.textContent = t('chaos_status_error');
      statusEl.className = 'chaos-panel__status chaos-panel__status--err';
    } finally {
      setTimeout(() => { killBrokerBtn.disabled = false; }, cooldown);
    }
  });
}

// ---- Scroll Animations ----
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.arch-layer, .infra-card, .demo-card, .tool-card, .demo-live').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });
}

// ---- Tabs (section Live) ----
function initTabs() {
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const pane = document.getElementById('tab-' + btn.dataset.tab);
      if (pane) pane.classList.add('active');
    });
  });
}

// ---- Active Nav Link ----
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) current = section.getAttribute('id');
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  });
}

// ---- Admin Modal ----
// adminBtn/adminModal/adminForm n'existent que sur index.html. Y accéder sans
// garde levait une TypeError sur about.html/issues.html qui coupait le script
// à cette ligne : tout le code plus bas (scroll, nav active, onglets, menu
// hamburger) ne s'exécutait jamais sur ces deux pages.
const adminBtn = document.getElementById('adminBtn');
const adminModal = document.getElementById('adminModal');
const adminForm = document.getElementById('adminForm');
let isAdmin = false;

if (adminBtn && adminModal && adminForm) {
  adminBtn.addEventListener('click', () => {
    if (isAdmin) {
      isAdmin = false;
      adminBtn.textContent = '🔐 Admin';
      return;
    }
    adminModal.classList.add('active');
  });

  document.getElementById('cancelAdmin')?.addEventListener('click', () => {
    adminModal.classList.remove('active');
  });

  adminModal.addEventListener('click', (e) => {
    if (e.target === adminModal) adminModal.classList.remove('active');
  });

  adminForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const secretInput = document.getElementById('adminSecret');
    if (secretInput.value === DEMO_SECRET) {
      isAdmin = true;
      adminModal.classList.remove('active');
      adminBtn.textContent = '🔓 Admin (ON)';
      adminBtn.style.color = '#0B7A45';
      adminBtn.style.borderColor = '#0B7A45';
    } else {
      secretInput.style.borderColor = '#ff6b5e';
      setTimeout(() => { secretInput.style.borderColor = ''; }, 1500);
    }
  });
}

// ---- Refresh Button ----
// Meme raisonnement : n'existe que sur index.html.
document.getElementById('refreshPods')?.addEventListener('click', () => {
  populateInfraData();
});

// ---- Infobulles du diagramme d'architecture ----
// Le role de chaque brique DANS CETTE architecture precise, pas une
// description marketing generique (ex. Prometheus : "c'est ce que /api/infra
// interroge en PromQL pour les chiffres CPU/RAM/disk affiches plus bas").
const ARCH_TOOLTIP_DATA = {
  oci: {
    icon: '🖥️', accent: 'cyan',
    title: { en: 'Oracle Cloud ARM VM', fr: 'VM ARM Oracle Cloud' },
    badge: { en: 'Infrastructure', fr: 'Infrastructure' },
    def: {
      en: 'A single Ampere A1 (ARM64) virtual machine — 4 OCPUs, 24GB RAM — provisioned entirely within Oracle Cloud\'s Always Free tier.',
      fr: "Une unique VM Ampere A1 (ARM64) — 4 OCPUs, 24 Go de RAM — provisionnée intégralement dans le Free Tier d'Oracle Cloud."
    },
    role: {
      en: 'It is the <b>only</b> physical resource this entire stack runs on — no other server, no managed service. Every component in this diagram shares this same CPU, RAM and disk.',
      fr: "C'est la <b>seule</b> ressource physique sur laquelle tourne toute cette stack — aucun autre serveur, aucun service managé. Chaque brique de ce schéma partage ce même CPU, cette même RAM et ce même disque."
    }
  },
  k3s: {
    icon: '☸️', accent: 'cyan',
    title: { en: 'K3s', fr: 'K3s' },
    badge: { en: 'Infrastructure', fr: 'Infrastructure' },
    def: {
      en: 'A lightweight, CNCF-certified Kubernetes distribution shipped as a single ~70MB binary.',
      fr: 'Une distribution Kubernetes légère et certifiée CNCF, livrée sous la forme d\'un seul binaire d\'environ 70 Mo.'
    },
    role: {
      en: 'It is the <b>orchestrator</b> that schedules every pod on this page — from ArgoCD to the Tamagotchi demo — onto the VM above. Traefik was removed at install time in favor of Envoy Gateway.',
      fr: "C'est l'<b>orchestrateur</b> qui planifie chaque pod visible sur cette page — d'ArgoCD à la démo Tamagotchi — sur la VM ci-dessus. Traefik a été retiré à l'installation au profit d'Envoy Gateway."
    }
  },
  gateway: {
    icon: '🌐', accent: 'cyan',
    title: { en: 'Envoy Gateway', fr: 'Envoy Gateway' },
    badge: { en: 'Infrastructure', fr: 'Infrastructure' },
    def: {
      en: 'The Kubernetes Gateway API implementation, powered by the Envoy proxy, replacing a traditional Ingress controller.',
      fr: "L'implémentation de la Gateway API de Kubernetes, propulsée par le proxy Envoy, en remplacement d'un contrôleur Ingress classique."
    },
    role: {
      en: 'Every hostname on khalilaliouich.com — this site, ArgoCD, Grafana, Linkerd… — is routed through <b>one single Gateway</b> and its HTTPRoutes, terminating TLS with certificates issued by cert-manager.',
      fr: 'Chaque sous-domaine de khalilaliouich.com — ce site, ArgoCD, Grafana, Linkerd… — passe par une <b>Gateway unique</b> et ses HTTPRoutes, avec un TLS terminé par des certificats émis par cert-manager.'
    }
  },
  argocd: {
    icon: '🔄', accent: 'purple',
    title: { en: 'ArgoCD', fr: 'ArgoCD' },
    badge: { en: 'Platform · GitOps', fr: 'Platform · GitOps' },
    def: {
      en: 'A GitOps continuous delivery tool: it continuously reconciles the live cluster state against manifests stored in Git.',
      fr: "Un outil de livraison continue GitOps : il réconcilie en continu l'état réel du cluster avec les manifestes stockés dans Git."
    },
    role: {
      en: 'It runs <b>four Applications</b>: the Tamagotchi manifests, Kafka, the PostgreSQL cluster and the habit game, all read from GitHub. <b>selfHeal</b> and <b>prune</b> are enabled, so a manual kubectl edit is reverted to what is committed. The database itself is protected by <b>Prune=false</b>.',
      fr: 'Il gère <b>quatre Applications</b> : les manifestes du Tamagotchi, Kafka, le cluster PostgreSQL et le jeu d\'habitudes, tous lus depuis GitHub. <b>selfHeal</b> et <b>prune</b> sont activés : une modification kubectl manuelle est annulée pour revenir à ce qui est commité. La base elle-même est protégée par <b>Prune=false</b>.'
    }
  },
  github: {
    icon: '🐙', accent: 'purple',
    title: { en: 'GitHub', fr: 'GitHub' },
    badge: { en: 'Platform · Git + CI', fr: 'Platform · Git + CI' },
    def: {
      en: 'The code host of the whole showroom: public repositories, and GitHub Actions for the pipeline.',
      fr: 'L\'hébergeur de code de tout le showroom : dépôts publics, et GitHub Actions pour la pipeline.'
    },
    role: {
      en: 'It hosts the source code of the Tamagotchi app and of this showroom. A push to the Tamagotchi repository starts a <b>GitHub Actions</b> pipeline on a native ARM64 runner: check, build, push the images to GHCR, then commit the new tag that ArgoCD deploys. Read access is public; no secret is stored in the repositories.',
      fr: "Il héberge le code source de l'app Tamagotchi et de ce showroom. Un push sur le dépôt Tamagotchi lance une pipeline <b>GitHub Actions</b> sur un runner ARM64 natif : vérification, build, envoi des images sur GHCR, puis commit du nouveau tag que ArgoCD déploie. La lecture est publique ; aucun secret n'est stocké dans les dépôts."
    }
  },
  prometheus: {
    icon: '📊', accent: 'purple',
    title: { en: 'Prometheus', fr: 'Prometheus' },
    badge: { en: 'Platform · Metrics', fr: 'Platform · Métriques' },
    def: {
      en: 'A time-series database and monitoring system that scrapes metrics from targets on a fixed schedule.',
      fr: 'Une base de données de séries temporelles et un système de supervision qui interroge ses cibles à intervalle régulier.'
    },
    role: {
      en: 'It pulls the real CPU / RAM / disk numbers shown live in the section below, plus custom Tamagotchi metrics like hunger and happiness — this page\'s backend queries it directly via PromQL.',
      fr: 'Il collecte les vrais chiffres CPU / RAM / disque affichés en direct dans la section ci-dessous, ainsi que les métriques Tamagotchi (faim, bonheur) — le backend de ce site l\'interroge directement en PromQL.'
    }
  },
  grafana: {
    icon: '📈', accent: 'purple',
    title: { en: 'Grafana', fr: 'Grafana' },
    badge: { en: 'Platform · Dashboards', fr: 'Platform · Dashboards' },
    def: {
      en: 'A visualization layer that turns raw Prometheus and Loki data into dashboards.',
      fr: 'Une couche de visualisation qui transforme les données brutes de Prometheus et Loki en dashboards.'
    },
    role: {
      en: 'The public account linked in the Tools section is intentionally locked to <b>viewer permissions</b> — visitors can explore real dashboards without being able to modify anything.',
      fr: 'Le compte public accessible depuis la section Outils est volontairement limité aux <b>permissions de lecture</b> — les visiteurs explorent de vrais dashboards sans pouvoir rien modifier.'
    }
  },
  loki: {
    icon: '📝', accent: 'purple',
    title: { en: 'Loki', fr: 'Loki' },
    badge: { en: 'Platform · Logs', fr: 'Platform · Logs' },
    def: {
      en: 'A log aggregation system built like Prometheus, but for logs instead of metrics.',
      fr: 'Un système d\'agrégation de logs conçu comme Prometheus, mais pour les logs plutôt que les métriques.'
    },
    role: {
      en: 'Promtail ships every pod\'s stdout/stderr here. The <b>Live Dashboard</b> section further down embeds a Grafana panel querying Loki directly, so you can watch cluster logs stream in your browser.',
      fr: "Promtail y envoie les logs stdout/stderr de chaque pod. La section <b>Live Dashboard</b> plus bas embarque un panneau Grafana qui interroge Loki directement, pour suivre les logs du cluster en direct dans le navigateur."
    }
  },
  certmanager: {
    icon: '🔐', accent: 'cyan',
    title: { en: 'cert-manager', fr: 'cert-manager' },
    badge: { en: 'Infrastructure', fr: 'Infrastructure' },
    def: {
      en: 'A Kubernetes operator that requests, stores and renews TLS certificates automatically through the ACME protocol.',
      fr: "Un operator Kubernetes qui demande, stocke et renouvelle automatiquement les certificats TLS via le protocole ACME."
    },
    role: {
      en: 'It issues the certificate the <b>Gateway</b> presents for every hostname on this domain, so HTTPS needs no manual step and a certificate never silently expires.',
      fr: "Il émet le certificat que la <b>Gateway</b> présente pour chaque sous-domaine, donc le HTTPS ne demande aucune étape manuelle et un certificat n'expire jamais en silence."
    }
  },
  linkerd: {
    icon: '🕸️', accent: 'purple',
    title: { en: 'Linkerd', fr: 'Linkerd' },
    badge: { en: 'Platform · Service mesh', fr: 'Platform · Service mesh' },
    def: {
      en: 'An ultralight service mesh: a small proxy next to each meshed pod encrypts service-to-service traffic (mTLS) and measures it.',
      fr: "Un service mesh ultra léger : un petit proxy à côté de chaque pod maillé chiffre le trafic entre services (mTLS) et le mesure."
    },
    role: {
      en: 'The API and the frontend are meshed (2/2 containers per pod), which gives encrypted calls and golden metrics for free. It is kept <b>out of</b> ArgoCD and out of the PostgreSQL pods on purpose: it broke ArgoCD\'s internal gRPC and disturbed replication connections.',
      fr: "L'API et le frontend sont maillés (2/2 conteneurs par pod), ce qui donne des appels chiffrés et des métriques d'or sans effort. Il est volontairement <b>tenu à l'écart</b> d'ArgoCD et des pods PostgreSQL : il cassait le gRPC interne d'ArgoCD et perturbait les connexions de réplication."
    }
  },
  operators: {
    icon: '🧩', accent: 'purple',
    title: { en: 'Operators (CloudNativePG, Strimzi)', fr: 'Operators (CloudNativePG, Strimzi)' },
    badge: { en: 'Platform · Operators', fr: 'Platform · Operators' },
    def: {
      en: 'Controllers that add new resource types (CRDs) to Kubernetes and run a complex application for you: they watch what you declare and keep reality equal to it.',
      fr: "Des contrôleurs qui ajoutent de nouveaux types de ressources (CRD) à Kubernetes et exploitent à votre place une application complexe : ils observent ce que vous déclarez et maintiennent la réalité identique."
    },
    role: {
      en: 'CloudNativePG runs the PostgreSQL cluster and Strimzi runs Kafka: <b>21 CRDs</b> in total. Ansible installs the operators, ArgoCD applies the custom resources from Git. See the <b>Operators</b> section for the real manifests.',
      fr: "CloudNativePG exploite le cluster PostgreSQL et Strimzi exploite Kafka : <b>21 CRD</b> au total. Ansible installe les operators, ArgoCD applique les ressources personnalisées depuis Git. Voir la section <b>Opérateurs</b> pour les vrais manifestes."
    }
  },
  trivy: {
    icon: '🛡️', accent: 'purple',
    title: { en: 'Trivy Operator', fr: 'Trivy Operator' },
    badge: { en: 'Platform · Security', fr: 'Platform · Sécurité' },
    def: {
      en: 'A scanner that looks for known vulnerabilities, misconfigurations and exposed secrets in container images and Kubernetes resources.',
      fr: "Un scanner qui cherche les vulnérabilités connues, les mauvaises configurations et les secrets exposés dans les images et les ressources Kubernetes."
    },
    role: {
      en: 'It rescans every workload once a day, one scan at a time (a burst of parallel scans once starved Kafka). Results are read in a Grafana dashboard and feed alerts. A scanner gives leads, not verdicts: it flags a public Debian test key in the PostgreSQL image, a false positive.',
      fr: "Il rescanne chaque charge une fois par jour, un scan à la fois (une rafale de scans en parallèle a un jour étouffé Kafka). Les résultats se lisent dans un dashboard Grafana et alimentent des alertes. Un scanner donne des pistes, pas des verdicts : il signale une clé de test publique de Debian dans l'image PostgreSQL, un faux positif."
    }
  },
  n8n: {
    icon: '🤖', accent: 'purple',
    title: { en: 'n8n', fr: 'n8n' },
    badge: { en: 'Platform · Remediation', fr: 'Platform · Remédiation' },
    def: {
      en: 'A workflow automation tool: a workflow starts on a trigger (here a webhook) and chains actions.',
      fr: "Un outil d'automatisation de workflows : un workflow démarre sur un déclencheur (ici un webhook) et enchaîne des actions."
    },
    role: {
      en: 'It is the remediation step of the self-healing chain: Alertmanager sends a webhook when creatures die and an n8n workflow revives them. The workflow is in Git.',
      fr: "C'est l'étape de remédiation de la chaîne d'auto-réparation : Alertmanager envoie un webhook quand des créatures meurent et un workflow n8n les ressuscite. Le workflow est dans Git."
    }
  },
  kafka: {
    icon: '📨', accent: 'green',
    title: { en: 'Kafka (Strimzi)', fr: 'Kafka (Strimzi)' },
    badge: { en: 'Demo App · Event stream', fr: 'Demo App · Flux d\'événements' },
    def: {
      en: 'Kafka 4.3.1 in KRaft mode: three brokers keeping a replicated, ordered log of events, run by the Strimzi operator.',
      fr: "Kafka 4.3.1 en mode KRaft : trois brokers qui gardent un journal d'événements ordonné et répliqué, pilotés par l'operator Strimzi."
    },
    role: {
      en: 'After each write to PostgreSQL the API publishes an event to the topic <b>tamagotchi.events</b> (replication 3, min.insync.replicas 2, keyed by creature). A consumer relays it to the live feed above. Publishing is best effort: the database stays the source of truth.',
      fr: "Après chaque écriture dans PostgreSQL, l'API publie un événement dans le topic <b>tamagotchi.events</b> (réplication 3, min.insync.replicas 2, clé par créature). Un consumer le relaie vers le flux en direct plus haut. La publication est au mieux : la base reste la source de vérité."
    }
  },
  frontend: {
    icon: '📱', accent: 'green',
    title: { en: 'Frontend', fr: 'Frontend' },
    badge: { en: 'Demo App · UI', fr: 'Demo App · UI' },
    def: {
      en: 'The demo app\'s user interface — plain HTML/JS served as static files.',
      fr: "L'interface utilisateur de l'app démo — du HTML/JS pur servi en fichiers statiques."
    },
    role: {
      en: 'This is the part of Tamagotchi as a Service you actually click around in: adopting creatures, feeding them, watching them react near real-time.',
      fr: "C'est la partie de Tamagotchi as a Service que l'on manipule réellement : adopter des créatures, les nourrir, observer leurs réactions quasi en temps réel."
    }
  },
  api: {
    icon: '⚙️', accent: 'green',
    title: { en: 'API', fr: 'API' },
    badge: { en: 'Demo App · Backend', fr: 'Demo App · Backend' },
    def: {
      en: 'A Node.js / Express backend exposing REST endpoints and a /metrics endpoint in Prometheus format.',
      fr: 'Un backend Node.js / Express exposant des endpoints REST et un endpoint /metrics au format Prometheus.'
    },
    role: {
      en: 'Every action in the frontend hits this API, which updates PostgreSQL and simultaneously exposes gauges like <b>tamagotchi_hunger_level</b> for Prometheus to scrape.',
      fr: 'Chaque action du frontend passe par cette API, qui met à jour PostgreSQL et expose simultanément des jauges comme <b>tamagotchi_hunger_level</b> que Prometheus vient collecter.'
    }
  },
  postgres: {
    icon: '🗄️', accent: 'green',
    title: { en: 'PostgreSQL (CloudNativePG)', fr: 'PostgreSQL (CloudNativePG)' },
    badge: { en: 'Demo App · Database', fr: 'Demo App · Base de données' },
    def: {
      en: 'A PostgreSQL 17 cluster of three instances (one primary, two replicas) run by the CloudNativePG operator.',
      fr: "Un cluster PostgreSQL 17 de trois instances (un primaire, deux réplicas) piloté par l'operator CloudNativePG."
    },
    role: {
      en: 'It stores every creature\'s state (hunger, happiness, alive/dead) so the app <b>survives pod restarts</b>. If the primary dies, the operator promotes a replica on its own: in my tests writes came back after 10 to 27 seconds with no acknowledged write lost. One node only: this proves pod failover, not the loss of a machine.',
      fr: "Il stocke l'état de chaque créature (faim, bonheur, vivant/mort) pour que l'app <b>survive aux redémarrages de pods</b>. Si le primaire meurt, l'operator promeut un réplica seul : lors de mes tests les écritures sont revenues après 10 à 27 secondes, sans aucune écriture acquittée perdue. Un seul nœud : cela prouve la bascule de pod, pas la perte d'une machine."
    }
  }
};

function initArchTooltips() {
  const nodes = document.querySelectorAll('.arch-node[data-node]');
  if (!nodes.length) return;

  const tip = document.createElement('div');
  tip.className = 'arch-tooltip';
  tip.setAttribute('role', 'tooltip');
  tip.innerHTML = `
    <div class="arch-tooltip__arrow"></div>
    <div class="arch-tooltip__head">
      <span class="arch-tooltip__icon"></span>
      <div>
        <div class="arch-tooltip__title"></div>
        <span class="arch-tooltip__badge"></span>
      </div>
    </div>
    <p class="arch-tooltip__def"></p>
    <div class="arch-tooltip__role">
      <span class="arch-tooltip__role-icon">📍</span>
      <span class="arch-tooltip__role-text"></span>
    </div>
  `;
  document.body.appendChild(tip);

  const els = {
    icon: tip.querySelector('.arch-tooltip__icon'),
    title: tip.querySelector('.arch-tooltip__title'),
    badge: tip.querySelector('.arch-tooltip__badge'),
    def: tip.querySelector('.arch-tooltip__def'),
    role: tip.querySelector('.arch-tooltip__role-text')
  };

  const ACCENT_VARS = { cyan: 'var(--cyan)', purple: 'var(--purple)', green: 'var(--green)' };
  let activeNode = null;
  let hideTimer = null;

  function position(node) {
    const r = node.getBoundingClientRect();
    tip.style.left = '0px';
    tip.style.top = '0px';
    // Mesure hors-écran d'abord pour connaître ses dimensions réelles.
    const tw = tip.offsetWidth;
    const th = tip.offsetHeight;
    const margin = 14;

    let placeAbove = r.top - th - margin > 8;
    let top = placeAbove ? r.top - th - margin : r.bottom + margin;
    let left = r.left + r.width / 2 - tw / 2;

    const maxLeft = window.innerWidth - tw - 10;
    left = Math.max(10, Math.min(left, maxLeft));

    tip.classList.toggle('arch-tooltip--arrow-bottom', placeAbove);
    tip.classList.toggle('arch-tooltip--arrow-top', !placeAbove);

    const arrowLeft = Math.max(16, Math.min(r.left + r.width / 2 - left - 7, tw - 30));
    tip.querySelector('.arch-tooltip__arrow').style.left = `${arrowLeft}px`;
    tip.style.setProperty('--tt-origin-x', `${((r.left + r.width / 2 - left) / tw) * 100}%`);
    tip.style.setProperty('--tt-origin-y', placeAbove ? '100%' : '0%');

    tip.style.left = `${left}px`;
    tip.style.top = `${top}px`;
  }

  function show(node) {
    const data = ARCH_TOOLTIP_DATA[node.dataset.node];
    if (!data) return;
    clearTimeout(hideTimer);
    activeNode = node;

    tip.style.setProperty('--tt-accent', ACCENT_VARS[data.accent] || ACCENT_VARS.cyan);
    els.icon.textContent = data.icon;
    els.title.textContent = data.title[currentLang] || data.title.en;
    els.badge.textContent = data.badge[currentLang] || data.badge.en;
    els.def.textContent = data.def[currentLang] || data.def.en;
    els.role.innerHTML = data.role[currentLang] || data.role.en;

    tip.classList.add('arch-tooltip--visible');
    position(node);
  }

  function hide() {
    activeNode = null;
    tip.classList.remove('arch-tooltip--visible');
  }

  nodes.forEach(node => {
    node.addEventListener('mouseenter', () => show(node));
    node.addEventListener('mouseleave', () => { hideTimer = setTimeout(hide, 60); });
    node.addEventListener('focus', () => show(node));
    node.addEventListener('blur', hide);
    // Tactile : bascule au tap, se referme au tap suivant ailleurs.
    node.addEventListener('click', (e) => {
      if (activeNode === node) { hide(); return; }
      e.stopPropagation();
      show(node);
    });
  });

  document.addEventListener('click', () => hide());
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
  window.addEventListener('scroll', () => { if (activeNode) hide(); }, { passive: true });
  window.addEventListener('resize', () => { if (activeNode) position(activeNode); });

  // Rafraîchit le contenu affiché plutôt que de le laisser dans une langue périmée.
  onLangChange = () => { if (activeNode) show(activeNode); };
}

// ---- Init ----
typewrite();
animateTerminal();
populateInfraData();
fetchTamagotchiStats();
setInterval(fetchTamagotchiStats, 10000);
initScrollAnimations();
initActiveNav();
initTabs();
initArchTooltips();

// ---- Hamburger Menu ----
function initHamburgerMenu() {
  const nav = document.getElementById('nav');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navLinks = document.querySelectorAll('.nav__link');

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
      nav.classList.toggle('mobile-open');
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (nav.classList.contains('mobile-open')) {
        nav.classList.remove('mobile-open');
      }
    });
  });
}
initHamburgerMenu();

// ---- Menu « Plus » et état du burger (accueil) ----
function initMoreMenu() {
  const btn = document.getElementById('moreBtn');
  const panel = document.getElementById('morePanel');
  const burger = document.getElementById('hamburgerBtn');
  const nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', () => burger.setAttribute('aria-expanded', String(nav.classList.contains('mobile-open'))));
  }
  if (!btn || !panel) return;
  const close = () => { panel.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); };
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = panel.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
  panel.querySelectorAll('a, button').forEach(el => el.addEventListener('click', close));
  document.addEventListener('click', (e) => { if (!panel.contains(e.target)) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { close(); btn.focus(); } });
}
initMoreMenu();

// ---- Panneau « en direct » du premier ecran ----
// Chaque valeur vient du cluster (/api/infra, /api/kafka/stats). Donnee absente :
// on affiche un tiret et un voyant gris, jamais un chiffre invente.
function initLivePanel() {
  const panel = document.getElementById('livePanel');
  if (!panel) return;
  const $ = (id) => document.getElementById(id);
  const setVal = (id, text) => {
    const el = $(id);
    if (!el || el.textContent === text) return;
    const first = el.textContent === '—';
    el.textContent = text;
    if (!first) { el.classList.remove('is-changed'); void el.offsetWidth; el.classList.add('is-changed'); }
  };
  const led = (id, state) => { const el = $(id); if (el) el.dataset.state = state; };
  const podReady = (p) => { const [a, b] = String(p.ready || '0/0').split('/'); return p.status === 'Running' && a === b; };

  async function refresh() {
    let infra = null, kafka = null, obs = null;
    try { const r = await fetch('/api/infra'); if (r.ok) infra = await r.json(); } catch (e) { /* tirets */ }
    try { const r = await fetch('/api/kafka/stats'); if (r.ok) kafka = await r.json(); } catch (e) { /* tirets */ }
    try { const r = await fetch('/api/observability/stats'); if (r.ok) obs = await r.json(); } catch (e) { /* tirets */ }
    const states = [];

    if (infra && Array.isArray(infra.pods) && !infra.error) {
      // Les analyses de securite (trivy-system/scan-*) sont des pods de courte duree, parfois en erreur : hors comptage.
      const live = infra.pods.filter(p => p.status !== 'Succeeded' && p.status !== 'Completed' && !(p.ns === 'trivy-system' && /^scan-/.test(p.name)));
      const ready = live.filter(podReady).length;
      setVal('lvPods', String(ready)); setVal('lvPodsTotal', String(live.length));
      const s = ready === live.length ? 'ok' : 'warn'; led('ledPods', s); states.push(s);
      const pg = live.filter(p => /-db-\d+$/.test(p.name) && (p.ns === 'tamagotchi' || p.ns === 'default'));
      const pgReady = pg.filter(podReady).length;
      setVal('lvPg', String(pgReady)); setVal('lvPgTotal', String(pg.length));
      const sp = pg.length && pgReady === pg.length ? 'ok' : 'warn'; led('ledPg', sp); states.push(sp);
    } else { led('ledPods', 'off'); led('ledPg', 'off'); states.push('warn'); }

    const num = (v) => (v === null || v === undefined || Number.isNaN(v)) ? null : v;
    if (kafka && num(kafka.brokers) !== null) {
      setVal('lvKafka', String(Math.round(kafka.brokers)));
      const sk = kafka.brokers >= 3 && !kafka.underReplicated ? 'ok' : 'warn'; led('ledKafka', sk); states.push(sk);
      if (num(kafka.consumerLag) !== null) {
        setVal('lvLag', String(Math.round(kafka.consumerLag)));
        const sl = kafka.consumerLag < 100 ? 'ok' : 'warn'; led('ledLag', sl); states.push(sl);
      }
      if (num(kafka.eventsStored) !== null) setVal('lvEvents', Math.round(kafka.eventsStored).toLocaleString(currentLang === 'fr' ? 'fr-FR' : 'en-GB'));
      if (num(kafka.p95Seconds) !== null) setVal('lvP95', kafka.p95Seconds < 1 ? `${Math.round(kafka.p95Seconds * 1000)} ms` : `${kafka.p95Seconds.toFixed(1)} s`);
    } else { led('ledKafka', 'off'); led('ledLag', 'off'); states.push('warn'); }

    // Observabilite : les voyants disent l'etat de la surveillance elle-meme. Ils ne pesent pas
    // sur l'etat global du panneau (un job en echec ne rend pas la vitrine indisponible).
    const nf = (v, d = 0) => Number(v).toLocaleString(currentLang === 'fr' ? 'fr-FR' : 'en-GB', { maximumFractionDigits: d });
    if (obs && num(obs.targets) !== null && num(obs.targetsUp) !== null) {
      setVal('lvTargets', nf(obs.targetsUp)); setVal('lvTargetsTotal', nf(obs.targets));
      led('ledTargets', obs.targetsUp === obs.targets ? 'ok' : 'warn');
    } else { led('ledTargets', 'off'); }
    if (obs && num(obs.alertsFiring) !== null) {
      setVal('lvAlerts', nf(obs.alertsFiring));
      if (num(obs.alertRules) !== null) setVal('lvRules', nf(obs.alertRules));
      led('ledAlerts', obs.alertsFiring === 0 ? 'ok' : 'warn');
    } else { led('ledAlerts', 'off'); }
    if (obs && num(obs.series) !== null) setVal('lvSeries', nf(obs.series));
    if (obs && num(obs.historyDays) !== null) setVal('lvHistory', nf(obs.historyDays));
    if (obs && num(obs.dashboards) !== null) setVal('lvDash', nf(obs.dashboards));

    panel.dataset.state = states.every(s => s === 'ok') ? 'ok' : 'warn';
    const tm = $('liveTime');
    if (tm) tm.textContent = `${t('live2_updated')} ${new Date().toLocaleTimeString(currentLang === 'fr' ? 'fr-FR' : 'en-GB')}`;
  }
  refresh();
  setInterval(() => { if (document.visibilityState === 'visible') refresh(); }, 30000);
}
initLivePanel();

// ---- Accueil : theme Matrix (le seul) ----
const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)');

// ---- Matrix : titre qui se decode (environ 1 s, a chaque passage en Matrix) ----
// Duree mesuree avec l'horloge, pas avec un nombre d'images : meme sur une machine chargee le
// titre est lisible apres 1 s. Un second appel pendant l'animation la remet d'abord a l'etat
// d'origine (sinon on figerait du texte brouille).
const mxDec = { timer: 0, parts: null };
function matrixDecode(el) {
  if (!el || REDUCED_MOTION.matches || document.hidden) return;
  if (mxDec.timer) {
    clearTimeout(mxDec.timer);
    mxDec.parts.forEach(([node, original]) => { node.textContent = original; });
    mxDec.timer = 0;
  }
  const parts = [];
  el.childNodes.forEach(n => { if (n.nodeType === 3 && n.textContent.trim()) parts.push([n, n.textContent]); });
  const total = parts.reduce((a, [, s]) => a + s.length, 0);
  if (!total) return;
  mxDec.parts = parts;
  el.setAttribute('aria-label', el.textContent);   // les lecteurs d'ecran lisent le vrai titre
  const glyphs = 'abcdef0123456789<>/=+*#%&$';
  const DURATION = 1000;
  const start = performance.now();
  const tick = () => {
    const progress = Math.min(1, (performance.now() - start) / DURATION);
    const shown = Math.floor(total * progress);
    let seen = 0;
    parts.forEach(([node, original]) => {
      node.textContent = progress >= 1 ? original : Array.from(original).map(ch => {
        const i = seen++;
        if (/\s/.test(ch) || i < shown) return ch;
        return glyphs[Math.floor(Math.random() * glyphs.length)];
      }).join('');
    });
    if (progress < 1) mxDec.timer = setTimeout(tick, 38);
    else { mxDec.timer = 0; el.removeAttribute('aria-label'); }
  };
  tick();
}

// ---- Matrix : pluie de caracteres sur toute la page ----
// Un <canvas> fixe derriere le contenu, aussi grand que la fenetre : la pluie reste visible en
// bas de page comme en haut. Dessinee dans le navigateur (aucune charge cote serveur), limitee a
// ~20 images/s, en pause quand l'onglet est cache, figee si l'utilisateur reduit les animations.
const MX_CHARS = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉ0123456789ABCDEFZ:=*+-<>|';
const mx = { canvas: null, ctx: null, w: 0, h: 0, fs: 16, drops: [], raf: 0, last: 0, running: false };

function mxDraw(trail) {
  const { ctx, fs } = mx;
  ctx.fillStyle = `rgba(4, 8, 5, ${trail})`;
  ctx.fillRect(0, 0, mx.w, mx.h);
  ctx.font = `${fs}px "JetBrains Mono", monospace`;
  for (let i = 0; i < mx.drops.length; i++) {
    const y = mx.drops[i];
    if (y >= 0) {
      ctx.fillStyle = Math.random() < 0.06 ? '#d7ffe3' : '#2dff6e';
      ctx.fillText(MX_CHARS[Math.floor(Math.random() * MX_CHARS.length)], i * fs, y * fs);
    }
    mx.drops[i] = (y * fs > mx.h && Math.random() > 0.972) ? -Math.random() * 12 : y + 1;
  }
}

function mxResize() {
  if (!mx.canvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  mx.fs = window.innerWidth < 700 ? 15 : 16;
  mx.w = window.innerWidth; mx.h = window.innerHeight;
  mx.canvas.width = Math.round(mx.w * dpr); mx.canvas.height = Math.round(mx.h * dpr);
  mx.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  mx.ctx.fillStyle = '#040805'; mx.ctx.fillRect(0, 0, mx.w, mx.h);
  const rows = Math.ceil(mx.h / mx.fs);
  mx.drops = Array.from({ length: Math.ceil(mx.w / mx.fs) }, () => Math.floor(Math.random() * rows) - 6);
  for (let i = 0; i < 90; i++) mxDraw(0.07);   // l'ecran est deja plein de pluie a l'ouverture
}

function mxStep(ts) {
  if (!mx.running) return;
  mx.raf = requestAnimationFrame(mxStep);
  if (ts - mx.last < 50) return;          // ~20 images par seconde
  mx.last = ts;
  mxDraw(0.09);
}

function mxSync() {
  if (!mx.canvas) return;
  const want = !document.hidden && !REDUCED_MOTION.matches;
  if (want && !mx.running) { mx.running = true; mx.raf = requestAnimationFrame(mxStep); }
  if (!want && mx.running) { mx.running = false; cancelAnimationFrame(mx.raf); }
}

function initMatrix() {
  if (!document.body.classList.contains('home')) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'matrix-rain';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);
  mx.canvas = canvas; mx.ctx = canvas.getContext('2d');
  mxResize();
  let t = 0;
  window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(mxResize, 150); });
  document.addEventListener('visibilitychange', mxSync);
  mxSync();
  matrixDecode(document.querySelector('.hero__title'));
}
initMatrix();

// ---- Event streaming (Kafka) ----
// Les noms de creatures viennent des visiteurs : tout passe par textContent,
// jamais par innerHTML.
const EVENT_ICONS = {
  'creature.adopted': '🐣', 'creature.fed': '🍖', 'creature.played': '🎮', 'creature.slept': '💤',
  'creature.died': '💀', 'creature.revived': '✨', 'creature.deleted': '🗑️'
};
const EVENT_KEYS = {
  'creature.adopted': 'ev_adopted', 'creature.fed': 'ev_fed', 'creature.played': 'ev_played',
  'creature.slept': 'ev_slept', 'creature.died': 'ev_died', 'creature.revived': 'ev_revived',
  'creature.deleted': 'ev_deleted'
};
const EVENT_LIST_MAX = 30;

function renderEvent(evt) {
  const li = document.createElement('li');
  li.className = `event-feed__item event-feed__item--${(evt.type || '').split('.')[1] || 'other'}`;
  const time = document.createElement('span');
  time.className = 'event-feed__time';
  time.textContent = new Date(evt.ts || Date.now()).toLocaleTimeString();
  const text = document.createElement('span');
  text.className = 'event-feed__text';
  const name = evt.creature && evt.creature.name ? evt.creature.name : '?';
  text.textContent = `${EVENT_ICONS[evt.type] || '•'} ${name} ${t(EVENT_KEYS[evt.type] || 'ev_fed')}`;
  const meta = document.createElement('span');
  meta.className = 'event-feed__meta';
  meta.textContent = `p${evt.partition ?? '?'}·#${evt.offset ?? '?'}${evt.source && evt.source !== 'api' ? ' · ' + evt.source : ''}`;
  li.append(time, text, meta);
  return li;
}

function pushEvent(list, evt) {
  const empty = list.querySelector('.event-feed__empty');
  if (empty) empty.remove();
  list.prepend(renderEvent(evt));
  while (list.children.length > EVENT_LIST_MAX) list.lastChild.remove();
}

// Flux en direct. Un EventSource se reconnecte seul apres une coupure reseau, mais pas
// apres une reponse HTTP autre que 200 (502 pendant un redemarrage de la passerelle ou du
// site, 503 si le plafond de connexions est atteint) : il passe alors a CLOSED pour de bon
// et le fil reste fige jusqu'au rechargement de la page. D'ou la reconnexion explicite, un
// chien de garde sur les battements du serveur, et un rattrapage de ce qui a ete manque.
const FEED_STALE_MS = 70000; // trois battements de 25 s manques
let feedSource = null;
let feedRetry = 0;
let feedLastSeen = 0;
let feedPingSeen = false; // le chien de garde n'agit que si le serveur envoie des battements
let feedTimer = null;
const feedSeen = new Set();

function feedPush(list, evt) {
  if (evt.id) {
    if (feedSeen.has(evt.id)) return;
    feedSeen.add(evt.id);
    if (feedSeen.size > 500) feedSeen.delete(feedSeen.values().next().value);
  }
  pushEvent(list, evt);
}

async function feedBackfill(list) {
  try {
    const res = await fetch('/api/events/recent');
    if (res.ok) (await res.json()).reverse().forEach(e => feedPush(list, e));
  } catch (e) { /* le flux live prendra le relais */ }
}

function feedReconnect(list, dot, delayMs) {
  clearTimeout(feedTimer);
  feedTimer = setTimeout(() => feedConnect(list, dot), delayMs);
}

function feedConnect(list, dot) {
  if (feedSource) feedSource.close();
  const es = new EventSource('/api/events/stream');
  feedSource = es;
  // Le delai de peremption repart a chaque tentative : sinon le chien de garde relancerait la
  // connexion en boucle tant que le serveur n'a pas encore repondu.
  feedLastSeen = Date.now();
  es.onopen = () => {
    dot.classList.add('event-feed__dot--on');
    feedRetry = 0;
    feedLastSeen = Date.now();
    feedBackfill(list); // ce qui s'est passe pendant la coupure
  };
  es.onerror = () => {
    dot.classList.remove('event-feed__dot--on');
    // CLOSED : le navigateur ne retentera pas. Les autres erreurs, il les retente seul.
    if (es.readyState === EventSource.CLOSED) {
      feedReconnect(list, dot, Math.min(30000, 1000 * 2 ** feedRetry++));
    }
  };
  es.addEventListener('ping', () => { feedPingSeen = true; feedLastSeen = Date.now(); });
  es.onmessage = (m) => {
    feedLastSeen = Date.now();
    try { feedPush(list, JSON.parse(m.data)); } catch (e) { /* ignore */ }
  };
}

function feedStale() {
  return feedPingSeen && Date.now() - feedLastSeen > FEED_STALE_MS;
}

async function initEventFeed() {
  const list = document.getElementById('eventList');
  if (!list) return;
  const dot = document.getElementById('eventDot');
  await feedBackfill(list);
  feedConnect(list, dot);
  setInterval(() => { if (feedStale()) feedConnect(list, dot); }, 15000);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && (feedStale() || (feedSource && feedSource.readyState === EventSource.CLOSED))) {
      feedConnect(list, dot);
    }
  });
}

async function fetchKafkaStats() {
  try {
    const d = await (await fetch('/api/kafka/stats')).json();
    const num = (v, f) => (v === null || v === undefined || Number.isNaN(v)) ? '—' : f(v);
    document.getElementById('kBrokers').textContent = num(d.brokers, v => `${v}/3`);
    document.getElementById('kUnder').textContent = num(d.underReplicated, v => Math.round(v));
    document.getElementById('kStored').textContent = num(d.eventsStored, v => Math.round(v).toLocaleString());
    document.getElementById('kP95').textContent = num(d.p95Seconds, v => v < 1 ? `${Math.round(v * 1000)} ms` : `${v.toFixed(1)} s`);
    document.getElementById('kLag').textContent = num(d.consumerLag, v => Math.round(v));
  } catch (e) { /* tuiles laissees a "—" */ }
}

initEventFeed();
fetchKafkaStats();
setInterval(fetchKafkaStats, 15000);
