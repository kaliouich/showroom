# Reservations de ressources — audit du 2026-10-26

Le scheduler place les pods d'apres les **requests**, pas l'usage. Le 25 octobre le noeud
etait a 97 % de CPU demande pour environ 50 % utilise : des pods Kafka sont restes Pending
des heures. Cet audit compare ce que chaque conteneur demande a ce qu'il consomme.

## Methode

Usage sur 7 jours, par conteneur (Prometheus) :

```promql
# CPU : p95 sur 7 jours
quantile_over_time(0.95, rate(container_cpu_usage_seconds_total{container!="",container!="POD"}[5m])[7d:5m])
# memoire : pic sur 7 jours
max_over_time(container_memory_working_set_bytes{container!="",container!="POD"}[7d])
```

Deux pieges rencontres :

1. **Les valeurs par defaut des LimitRange** (`k8s/limitranges/`) s'appliquent a tout conteneur sans
   `requests` explicites, y compris les proxys Linkerd et les sidecars. Dans `monitoring`, 16
   conteneurs reservaient chacun 512 Mio / 50 m (8 Gio, 800 m au total).
2. **Les init containers comptent** : le scheduler retient `max(init containers, somme des
   conteneurs)`. Les init containers du chart Gitea demandaient 100 m, ce qui annulait toute baisse
   sur le conteneur principal (`initContainers.resources` dans `k8s/gitea/values.yaml`).
   Les proxys Linkerd sont des sidecars natifs, comptes en plus par le scheduler mais ranges a part par
   kube-state-metrics (voir `k8s/monitoring/platform-alerts.yaml`).

## Corrige le 2026-10-26

| Composant | Avant | Apres | Mesure |
|---|---|---|---|
| LimitRange `monitoring` | 512 Mio / 50 m | 64 Mio / 10 m | 16 conteneurs, quelques dizaines de Mio utilises |
| LimitRange `argocd` | 256 Mio / 25 m | 96 Mio / 10 m | 20 a 120 Mio utilises |
| `argocd-application-controller` | 256 Mio / 25 m | 768 Mio / 50 m | 725 Mio au pic (sous-dimensionne) |
| `viral-worker` | 1 Gio / 500 m | 192 Mio / 10 m | 58 Mio au pic, CPU nul |
| Gitea | 256 Mio / 100 m, limite 512 Mio | 384 Mio / 25 m, limite 768 Mio | pic de 442 Mio : 14 % de marge avant OOM |
| PostgreSQL de Gitea | 100 m | 25 m | p95 de 7 m |
| init containers de Gitea | 128 Mio / 100 m | 64 Mio / 10 m | |

Noeud : 97 % -> 62 % du CPU demande, 88 % -> 62 % de la memoire demandee.

## Corrige ensuite, apres verification de la persistance

| Composant | Avant | Apres | Remarque |
|---|---|---|---|
| Prometheus | 512 Mio, limite 3 Gio | 2400 Mio / 150 m, limite 4 Gio | 2,2 Gio de pic pour ~250 000 series ; PVC de 15 Gi, WAL rejoue en 12 s, historique intact |
| config-reloader de Prometheus et d'Alertmanager | 512 Mio / 50 m | 64 Mio / 10 m | prennent le nouveau defaut du LimitRange |
| n8n | 128 Mio | 640 Mio, strategie Recreate, image figee | voir ci-dessous |

**n8n** : la strategie etait RollingUpdate sur un volume hostPath (SQLite) : pendant un
redemarrage l'ancien et le nouveau pod ecrivaient le meme fichier. Elle est passee en Recreate. L'image
etait `n8nio/n8n:latest` avec `imagePullPolicy: Always` : le redemarrage a installe 2.44.7 a la place
de 2.39.8 et execute des migrations de base sans qu'on l'ait decide. L'image est maintenant figee sur
`2.44.7` (`IfNotPresent`) ; la chaine d'auto-reparation a ete rejouee de bout en bout (meteorite ->
creature ranimee en environ 2 minutes). Le manifeste `n8n.yaml` du depot est une ancienne copie, le
deploiement en place a evolue sans lui.

## Corrige ensuite : Loki et la passerelle

**Loki** : ses donnees etaient dans un `emptyDir` (recreer le pod effacait tout, et rien ne bornait leur
taille : 1,7 Gio). Valeurs maintenant dans `k8s/monitoring/loki-values.yaml` : volume persistant de
10 Gi (`local-path`), retention de 14 jours par le compactor (local-path n'applique pas la taille du
volume), requests 25 m / 256 Mio. Le StatefulSet a ete supprime puis recree par `helm upgrade`
(`volumeClaimTemplates` est immuable). Les anciens journaux ont ete archives avant la bascule dans
`/var/backups/loki/` (1 Gio, root). Verifie : le nombre de lignes d'une fenetre de 10 minutes est
identique avant et apres suppression du pod.

**Passerelle Envoy** : defauts d'Envoy Gateway (100 m, 512 Mio) pour 46 Mio et 2 m utilises. Une
ressource `EnvoyProxy` (`infra/bootstrap/manifests/gateway.yaml`) donne 25 m / 128 Mio, limite 512 Mio,
referencee depuis le Gateway (`spec.infrastructure.parametersRef`). Le pod a ete remplace en
mise a jour progressive : 100 requetes sur 100 ont reussi pendant le changement.

Noeud : 97 % -> 53 % du CPU demande, 88 % -> 61 % de la memoire demandee.

## Reste a faire

Alertmanager n'a pas de stockage : un redemarrage perd les silences et l'historique de notifications
(au pire un message en double).

100 m de CPU pour moins de 10 m : CoreDNS et metrics-server (geres par k3s, revenus a chaque mise
a jour), PostgreSQL du Tamagotchi, `habit-game` et `habit-postgres` (autre depot).

Sous-dimensionne (aucune pression memoire aujourd'hui) : Grafana (256 Mio pour 505), trivy-operator
(128 pour 374), prometheus de linkerd-viz (128 pour 361), strimzi-cluster-operator (256 pour 311),
user-operator et topic-operator de Kafka (128 pour 218 et 188).

## Garde-fous

`NodeCPURequestsHigh` / `NodeMemoryRequestsHigh` (85 %) et `PodUnschedulable` previennent avant le
blocage (voir `k8s/monitoring/platform-alerts.yaml`).

> Mise a jour 2026-12-06 : Gitea, son PostgreSQL et son runner ont ete retires du cluster ; les lignes
> correspondantes ci-dessus sont historiques.
