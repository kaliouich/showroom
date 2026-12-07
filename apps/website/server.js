const express = require('express');
const cors = require('cors');
const fs = require('fs');
const https = require('https');
const path = require('path');

const app = express();
const port = 3000;

app.use(cors());

// Serve static frontend files
app.use(express.static(path.join(__dirname, 'public')));

// K8s API config
const TOKEN_PATH = '/var/run/secrets/kubernetes.io/serviceaccount/token';
const CA_PATH = '/var/run/secrets/kubernetes.io/serviceaccount/ca.crt';

// Projected ServiceAccount tokens expire (1h by default) and kubelet refreshes
// the file on disk in place. Caching the token once at startup meant every
// request after the first hour of pod uptime failed with a silent 401. The
// fix is simply to read the file fresh on every call — it's a local tmpfs
// read, not worth caching.
function readToken() {
  try {
    return fs.readFileSync(TOKEN_PATH, 'utf8');
  } catch (e) {
    return null;
  }
}

// The CA rotates far less often than the token, and a stale CA fails closed
// (connection error) rather than silently — safe to read once at startup.
let caCert = null;
try {
  caCert = fs.readFileSync(CA_PATH);
} catch (e) {
  console.log('Not running inside K8s: no ServiceAccount CA, API calls will fail');
}

function k8sRequest(apiPath) {
  return new Promise((resolve, reject) => {
    const token = readToken();
    if (!token) return resolve(null);
    const options = {
      hostname: 'kubernetes.default.svc',
      port: 443,
      path: apiPath,
      method: 'GET',
      headers: { 'Authorization': `Bearer ${token}` },
      ca: caCert, // validates the in-cluster API server's cert instead of skipping TLS verification
    };
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(data)); }
        catch (e) { reject(e); }
      });
    });
    req.on('error', reject);
    req.end();
  });
}

// tamagotchi-api is a plain in-cluster HTTP service — no ServiceAccount
// token involved, unlike k8sRequest. Used by the Chaos Button to act on
// creatures directly rather than on Kubernetes objects.
const TAMAGOTCHI_API_INTERNAL = process.env.TAMAGOTCHI_API_URL
  || 'http://tamagotchi-api.tamagotchi.svc.cluster.local:8080';

function tamagotchiRequest(apiPath, method = 'GET') {
  return new Promise((resolve, reject) => {
    const target = new URL(apiPath, TAMAGOTCHI_API_INTERNAL);
    const options = { hostname: target.hostname, port: target.port || 80, path: target.pathname + target.search, method };
    const req = require('http').request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        let body = null;
        try { body = JSON.parse(data); } catch (e) { /* empty body on some responses */ }
        if (res.statusCode >= 200 && res.statusCode < 300) resolve(body);
        else reject(new Error(`tamagotchi-api ${method} ${apiPath} -> ${res.statusCode}${body && body.error ? ': ' + body.error : ''}`));
      });
    });
    req.on('error', reject);
    req.setTimeout(5000, () => req.destroy(new Error('tamagotchi-api request timed out')));
    req.end();
  });
}

// Prometheus (node-exporter) is the only honest source for node metrics here:
// the node reports ephemeral-storage as 44Gi while the root filesystem is 183Gi,
// so kubelet capacity cannot be used for the disk gauge.
const PROM = process.env.PROM_URL
  || 'http://kube-prometheus-kube-prome-prometheus.monitoring.svc.cluster.local:9090';

function promQuery(query) {
  return new Promise((resolve) => {
    const url = `${PROM}/api/v1/query?query=${encodeURIComponent(query)}`;
    const req = require('http').get(url, { timeout: 4000 }, (r) => {
      let data = '';
      r.on('data', chunk => data += chunk);
      r.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          const result = parsed.data && parsed.data.result;
          resolve(result && result.length ? parseFloat(result[0].value[1]) : null);
        } catch (e) { resolve(null); }
      });
    });
    req.on('error', () => resolve(null));
    req.on('timeout', () => { req.destroy(); resolve(null); });
  });
}

const GB = 1024 ** 3;
const gauge = (pct, label) =>
  pct === null ? { pct: null, label: '—' } : { pct: Math.round(pct * 10) / 10, label };

async function nodeMetrics() {
  const [cpu, memTotal, memAvail, fsTotal, fsAvail] = await Promise.all([
    promQuery('100 - (avg(rate(node_cpu_seconds_total{mode="idle"}[5m])) * 100)'),
    promQuery('node_memory_MemTotal_bytes'),
    promQuery('node_memory_MemAvailable_bytes'),
    promQuery('node_filesystem_size_bytes{mountpoint="/"}'),
    promQuery('node_filesystem_avail_bytes{mountpoint="/"}')
  ]);

  const ramOk = memTotal !== null && memAvail !== null;
  const ramUsed = ramOk ? memTotal - memAvail : null;
  const diskOk = fsTotal !== null && fsAvail !== null;
  const diskUsed = diskOk ? fsTotal - fsAvail : null;

  return {
    cpu: gauge(cpu, cpu === null ? null : `${Math.round(cpu)}%`),
    ram: gauge(ramOk ? (ramUsed / memTotal) * 100 : null,
      ramOk ? `${(ramUsed / GB).toFixed(1)} / ${(memTotal / GB).toFixed(1)} GB` : null),
    disk: gauge(diskOk ? (diskUsed / fsTotal) * 100 : null,
      diskOk ? `${Math.round(diskUsed / GB)} / ${Math.round(fsTotal / GB)} GB` : null)
  };
}

app.get('/api/infra', async (req, res) => {
  try {
    const [podsRes, nodesRes, nsRes, svcRes] = await Promise.all([
      k8sRequest('/api/v1/pods'),
      k8sRequest('/api/v1/nodes'),
      k8sRequest('/api/v1/namespaces'),
      k8sRequest('/api/v1/services')
    ]);

    if (!podsRes || !podsRes.items) {
      return res.json({ error: 'No data (mock mode)' });
    }

    const pods = podsRes.items.map(p => {
      const containerStatuses = p.status.containerStatuses || [];
      const readyContainers = containerStatuses.filter(c => c.ready).length;
      const totalContainers = p.spec.containers ? p.spec.containers.length : 0;
      return {
        name: p.metadata.name,
        ns: p.metadata.namespace,
        status: p.status.phase,
        ready: `${readyContainers}/${totalContainers}`
      };
    }).sort((a, b) => a.ns.localeCompare(b.ns) || a.name.localeCompare(b.name));

    const metrics = await nodeMetrics();

    res.json({
      cpu: metrics.cpu,
      ram: metrics.ram,
      disk: metrics.disk,
      podCount: pods.length,
      nsCount: nsRes.items.length,
      svcCount: svcRes.items.length,
      pods: pods
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Chaos Button (website/index.html#chaos). Public and unauthenticated by
// design, acting on tamagotchi-api's own HTTP endpoints rather than the
// Kubernetes API — no ServiceAccount permissions needed at all for this
// feature. Rate limiting is the actual safety mechanism, not RBAC. A longer
// cooldown than a single-creature action would need: this wipes the whole
// population, so it needs room to actually recover before it can fire again.
// In-memory state is fine only because showcase-website runs a single
// replica — this would need a shared store the moment that changes.
function makeChaosLimiter(cooldownMs, hourlyCap) {
  let lastAt = 0;
  let timestamps = [];
  return function checkAndClaim() {
    const now = Date.now();
    if (now - lastAt < cooldownMs) {
      return { blocked: true, error: 'cooldown', retryAfterMs: cooldownMs - (now - lastAt) };
    }
    timestamps = timestamps.filter(t => now - t < 60 * 60 * 1000);
    if (timestamps.length >= hourlyCap) {
      return { blocked: true, error: 'hourly_cap_reached' };
    }
    // Claimed synchronously, before any await: two clicks arriving back to
    // back must not both read the pre-claim state and both slip through.
    lastAt = now;
    timestamps.push(now);
    return { blocked: false, countThisHour: timestamps.length };
  };
}
const poisonLimiter = makeChaosLimiter(60 * 1000, 15);

// Poisons every currently living creature: is_alive -> false for each, the
// same state natural decay reaches on its own. That's what tamagotchi-api's
// decay loop counts into tamagotchi_creatures_dead_total, which is what
// TamagotchiCreatureDied actually watches — a full population wipe feeds
// the real alert chain (Prometheus -> Alertmanager -> n8n) hard enough to
// be unmistakable, not a Kubernetes-level action. Revival is not
// synchronous: it follows the same ~1-10 minute path documented in the
// self-healing section, on its own schedule. Sequential, not
// Promise.all — tamagotchi-api's decay loop holds one DB connection from
// its own pool, no need to hammer it with a burst of concurrent writes.
app.post('/api/chaos/poison-creature', async (req, res) => {
  const claim = poisonLimiter();
  if (claim.blocked) return res.status(429).json(claim);

  try {
    const creatures = await tamagotchiRequest('/api/creatures');
    const alive = (creatures || []).filter(c => c.is_alive);
    if (alive.length === 0) return res.status(503).json({ error: 'no_target_creature' });

    const poisoned = [];
    for (const c of alive) {
      try {
        await tamagotchiRequest(`/api/creatures/${c.id}/kill`, 'POST');
        poisoned.push(c.name);
      } catch (e) {
        console.error(`[chaos] failed to poison ${c.name}:`, e.message);
      }
    }

    console.log(`[chaos] meteor strike: poisoned ${poisoned.length}/${alive.length} creatures (${claim.countThisHour}/15 this hour)`);
    res.json({ poisoned, count: poisoned.length, timestamp: Date.now() });
  } catch (err) {
    console.error('[chaos] poison-creature failed:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ---------------------------------------------------------------------------
// Event streaming (website/index.html#events). Le consumer Kafka vit dans
// son propre service (kafka/event-feed) ; le site ne parle jamais a Kafka, il
// relaie seulement son flux HTTP. Si Kafka ou event-feed tombe, ces routes
// repondent proprement et le reste du site continue de fonctionner.
// ---------------------------------------------------------------------------
const EVENT_FEED = new URL(process.env.EVENT_FEED_URL
  || 'http://event-feed.kafka.svc.cluster.local:8080');
const http = require('http');
const MAX_STREAMS = 40; // meme plafond cote site : un visiteur = une connexion ouverte
let openStreams = 0;

app.get('/api/events/recent', (req, res) => {
  const r = http.get({ host: EVENT_FEED.hostname, port: EVENT_FEED.port, path: '/recent', timeout: 4000 }, (up) => {
    res.set('Content-Type', 'application/json');
    up.pipe(res);
  });
  r.on('error', () => res.status(502).json({ error: 'event-feed unreachable' }));
  r.on('timeout', () => r.destroy());
});

// Une reponse d'erreur HTTP fige un EventSource pour de bon (il ne se reconnecte pas apres un
// statut autre que 200). Quand le flux ne peut pas etre servi, on repond donc 200, on indique
// au navigateur quand retenter (retry:) et on ferme : il revient tout seul.
function retryLater(res, ms) {
  res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' });
  res.end(`retry: ${ms}\n\n`);
}

app.get('/api/events/stream', (req, res) => {
  if (openStreams >= MAX_STREAMS) return retryLater(res, 15000);
  const up = http.get({ host: EVENT_FEED.hostname, port: EVENT_FEED.port, path: '/stream' }, (r) => {
    // Le visiteur est parti avant la reponse : 'close' est deja passe, personne ne decrementerait.
    if (res.destroyed) { r.destroy(); return; }
    openStreams++;
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no'
    });
    r.pipe(res);
    const done = () => { openStreams--; };
    res.on('close', () => { done(); up.destroy(); });
    r.on('end', () => res.end());
  });
  up.on('error', () => { if (!res.headersSent) retryLater(res, 5000); else res.end(); });
});

// Bouton « tuer un broker ». Le site n'a aucun droit d'ecriture sur Kubernetes :
// il relaie vers kafka/broker-chaos, qui verifie que le cluster est sain, limite
// la cadence (10 min) et n'a le droit de supprimer que les trois brokers.
const BROKER_CHAOS = new URL(process.env.BROKER_CHAOS_URL
  || 'http://broker-chaos.kafka.svc.cluster.local:8080');
const brokerLimiter = makeChaosLimiter(10 * 60 * 1000, 6);

app.post('/api/chaos/kill-broker', (req, res) => {
  const claim = brokerLimiter();
  if (claim.blocked) return res.status(429).json(claim);
  const r = http.request({ host: BROKER_CHAOS.hostname, port: BROKER_CHAOS.port, path: '/kill', method: 'POST', timeout: 8000 }, (up) => {
    let data = '';
    up.on('data', c => { data += c; });
    up.on('end', () => {
      let body = {};
      try { body = JSON.parse(data); } catch (e) { /* reponse vide */ }
      res.status(up.statusCode).json(body);
    });
  });
  r.on('error', () => res.status(502).json({ error: 'unavailable' }));
  r.on('timeout', () => r.destroy());
  r.end();
});

app.get('/api/kafka/stats', async (req, res) => {
  const [brokers, underRep, stored, p95, lag, rate] = await Promise.all([
    promQuery('sum(kube_pod_status_ready{namespace="kafka",pod=~"showroom-dual-role-.*",condition="true"})'),
    promQuery('sum(kafka_server_replicamanager_underreplicatedpartitions)'),
    promQuery('sum(kafka_topic_partition_current_offset{topic="tamagotchi.events"})'),
    promQuery('histogram_quantile(0.95, sum(rate(event_feed_end_to_end_seconds_bucket[15m])) by (le))'),
    promQuery('sum(clamp_min(kafka_consumergroup_lag{consumergroup="event-feed"}, 0))'),
    promQuery('sum(rate(event_feed_messages_total[5m]))')
  ]);
  res.json({ brokers, underReplicated: underRep, eventsStored: stored, p95Seconds: p95, consumerLag: lag, eventsPerSecond: rate });
});

// Observability figures for the home-page live panel. Every value is read from Prometheus;
// a missing one stays null and the page shows a dash instead of a made-up number.
// Alerts: k3s runs the scheduler, controller-manager and kube-proxy inside one process, so
// nothing listens on the ports the stock rules scrape and their "...Down" alerts fire
// permanently without meaning anything. They are left out of the count.
app.get('/api/observability/stats', async (req, res) => {
  const [up, targets, alerts, rules, series, historySeconds, dashboards] = await Promise.all([
    promQuery('sum(up)'),
    promQuery('count(up)'),
    promQuery('count(ALERTS{alertstate="firing",severity=~"warning|critical",alertname!~"KubeProxyDown|KubeControllerManagerDown|KubeSchedulerDown"}) or vector(0)'),
    promQuery('sum(prometheus_rule_group_rules)'),
    promQuery('sum(prometheus_tsdb_head_series)'),
    promQuery('time() - min(prometheus_tsdb_lowest_timestamp_seconds)'),
    promQuery('max(grafana_stat_totals_dashboard)')
  ]);
  res.json({
    targetsUp: up, targets, alertsFiring: alerts, alertRules: rules, series,
    historyDays: historySeconds === null ? null : historySeconds / 86400,
    dashboards
  });
});

// Deliberately dependency-free: a liveness check must answer even if
// Prometheus or the K8s API are unreachable, otherwise a monitoring outage
// would also take down the probe that's supposed to report it.
app.get('/healthz', (req, res) => {
  res.json({ status: 'ok', uptimeSeconds: Math.round(process.uptime()) });
});

app.listen(port, () => {
  console.log(`Showcase backend listening on port ${port}`);
});
