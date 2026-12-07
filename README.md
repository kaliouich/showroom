# Showroom DevOps — khalilaliouich.com

Plateforme Kubernetes complète — GitOps, observabilité, service mesh, auto-réparation,
DevSecOps — autohébergée sur **une seule VM Oracle Cloud Always Free** (ARM Ampere A1,
4 OCPU, 24 Go). Coût d'exploitation : **0 €/mois**.

**→ [khalilaliouich.com](https://khalilaliouich.com)** · [statut](https://status.khalilaliouich.com) · [démo](https://demo.khalilaliouich.com) · [ArgoCD (invité)](https://argocd.khalilaliouich.com)

---

## Architecture

```mermaid
graph TB
    subgraph Internet
        U[Visiteur]
    end

    subgraph "VM Oracle Cloud Always Free — ARM64, K3s"
        EG["Envoy Gateway<br/>(Gateway API)"]

        subgraph "Plateforme"
            AC[ArgoCD]
        end

        subgraph "Observabilité"
            PR[Prometheus]
            GF[Grafana]
            LK[Loki]
            AM[Alertmanager]
            UK[Uptime Kuma]
        end

        subgraph "Applications"
            WS["Site vitrine<br/>Node.js"]
            TG["Tamagotchi<br/>API + PostgreSQL"]
            N8[n8n]
        end

        subgraph "Event streaming"
            SZ["Strimzi<br/>operator"]
            KF["Kafka KRaft<br/>3 brokers, TLS+SCRAM"]
            EF["event-feed<br/>consumer"]
        end

        subgraph "Sécurité"
            CM[cert-manager]
            LD["Linkerd<br/>(mTLS)"]
            TV[Trivy]
        end
    end

    U -->|HTTPS| EG
    EG --> WS & TG & AC & GF & UK & N8
    GH["GitHub<br/>+ Actions + GHCR"] -->|dépôts| AC
    AC -->|sync| TG
    TG -->|métriques custom| PR
    PR --> GF
    PR -->|alerte| AM -->|webhook| N8 -->|ranime| TG
    SZ -->|reconcilie| KF
    TG -->|événements| KF -->|consumer group| EF -->|SSE| WS
    PR -.->|lag, ISR| KF
    LO[Promtail] --> LK --> GF
    WS -->|"API K8s (RO) + PromQL"| PR
    CM -->|"ACME HTTP-01"| EG
```

## Ce qui rend cette vitrine vérifiable, pas juste affirmée

- **Tout est reconstructible depuis zéro.** [Terraform](infra/terraform/) pour
  l'infrastructure Oracle Cloud, [Ansible](infra/ansible/) pour tout ce qui vit
  dans la machine et le cluster. Procédure complète et chronométrée dans
  [`infra/DISASTER-RECOVERY.md`](infra/DISASTER-RECOVERY.md).
- **La chaîne d'auto-réparation est réelle, pas une démo scénarisée.** Une
  créature du Tamagotchi meurt → Prometheus détecte → Alertmanager route sur un
  label → n8n ranime. Et une seconde alerte critique surveille l'échec de
  cette remédiation elle-même — voir la section *Self-healing* du site.
- **Un flux d'événements Kafka réel, pas une capture d'écran.** Le Tamagotchi
  publie chaque action (adoption, repas, mort, résurrection…) sur un topic
  répliqué 3 fois, opéré par [Strimzi](k8s/kafka/) (KRaft, TLS + SCRAM, topic et
  utilisateurs déclarés en CR). Un consumer le relaie en direct sur le site ;
  lag et partitions sous-répliquées ont leur dashboard Grafana et leurs
  alertes. Un bouton « tuer un broker » supprime l'un des trois pods sans arrêt
  propre : le flux continue (réplication 3, `min.insync.replicas=2`) et
  l'opérateur remet le broker en place. Le site reste en lecture seule ; un
  petit service ([`broker-chaos`](kafka-apps/broker-chaos/)), seul autorisé à
  supprimer ces trois pods, refuse d'agir si le cluster est déjà dégradé.
  Limite assumée : les 3 brokers partagent la même VM.
- **Les pannes rencontrées sont documentées**, causes racines et commandes de
  résolution incluses : [`docs/TECHNICAL_ISSUES_RESOLVED.md`](docs/TECHNICAL_ISSUES_RESOLVED.md)
  et la page [Issues](https://khalilaliouich.com/issues.html) du site.
- **La CI publique** ([`.github/workflows/ci.yml`](.github/workflows/ci.yml))
  scanne les secrets (gitleaks), construit et scanne l'image (Trivy), valide
  tous les manifestes Kubernetes (kubeconform) à chaque push.

## Structure du dépôt

```
website/          le site vitrine (Node.js, i18n FR/EN)
kafka-apps/       les deux services Kafka de la démo (event-feed, broker-chaos)
docs/             contexte du projet, incidents résolus, guides
k8s/              manifestes : RBAC, LimitRange, applications, n8n, routes, runbooks
infra/terraform/  couche Oracle Cloud (réseau, instance, IP réservée)
infra/ansible/    couche Kubernetes, 5 rôles
infra/bootstrap/  cloud-init, installation shell de secours, restauration
scripts/          sauvegarde quotidienne, détection de secrets
```

Contexte complet, versions exactes des composants et pièges connus :
[`docs/PROJECT_CONTEXT.md`](docs/PROJECT_CONTEXT.md).

## Freelance

Disponible pour des missions DevOps / Platform Engineering — voir la section
[Hire Me](https://khalilaliouich.com/#freelance) du site.
