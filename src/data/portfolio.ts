export type Language = "en" | "fr";

export interface LocalizedText {
  en: string;
  fr: string;
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  coreTags: string[];
  secondaryTags: string[];
}

export interface DiagramBranch {
  id: string;
  label: LocalizedText;
  topPill: LocalizedText;
  leftNode: { title: string; subtitle: LocalizedText };
  rightNode: { title: string; subtitle: LocalizedText };
  activeBranch: "left" | "right";
  caption: LocalizedText;
}

export interface ProjectItem {
  id: string;
  coverVariant: "monitoring" | "kubeops" | "warehouse" | "collab";
  folderPreviewLines: [string, string];
  title: LocalizedText;
  stackSummary: string;
  ctaLabel: LocalizedText;
  repoUrl?: string;
  roleOrContext: LocalizedText;
  shortDescription: LocalizedText;
  caseStudy?: {
    summary: LocalizedText;
    metadata: Array<{ label: LocalizedText; value: LocalizedText }>;
    challengeTitle: LocalizedText;
    challengeBody: LocalizedText;
    designTitle: LocalizedText;
    designSteps: Array<{ title: LocalizedText; body: LocalizedText }>;
    componentsTitle: LocalizedText;
    componentsMetric: LocalizedText;
  };
  detailsToggleLabel: LocalizedText;
  highlights: LocalizedText[];
  diagram?: {
    title: LocalizedText;
    branches: [DiagramBranch, DiagramBranch];
  };
}

export interface TimelineStop {
  id: string;
  badgeText: LocalizedText;
  isHighlighted: boolean;
  organization: string;
  role: LocalizedText;
  location: LocalizedText;
  description: LocalizedText;
  stack: string[];
}

export const CANDIDATE = {
  shortName: "Youssef",
  fullName: "Youssef FATIMI",
  watermark: "YOUSSEF.",
  email: "youssef.ftaymi@gmail.com",
  phone: "+212 628960788",
  github: "https://github.com/Yussf101",
  linkedin: "https://www.linkedin.com/in/youssef-fatimi",
  location: {
    en: "Rabat, Morocco",
    fr: "Rabat, Maroc",
  },
  cvFiles: {
    en: "/cv/CV_Youssef-FATIMI_INSEA_eng.pdf",
    fr: "/cv/CV_Youssef_FATIMI.pdf",
  },
  cvDownloadNames: {
    en: "CV_Youssef_FATIMI_EN.pdf",
    fr: "CV_Youssef_FATIMI_FR.pdf",
  },
} as const;

export const UI_COPY = {
  intro: {
    command: "youssef@insea:~$ deploy --env production --portfolio",
    stages: ["BUILD", "TEST", "DEPLOY", "RELEASE"] as const,
    statusLogs: [
      {
        en: "> Compiling static Next.js bundle...",
        fr: "> Compilation du bundle statique Next.js...",
      },
      {
        en: "> Running unit & layout checks...",
        fr: "> Exécution des tests unitaires & layout...",
      },
      {
        en: "> Rolling out to edge network...",
        fr: "> Déploiement sur le réseau edge...",
      },
      {
        en: "Deployment successful · Live",
        fr: "Déploiement réussi · En ligne",
      },
    ],
    skip: { en: "Skip", fr: "Passer" },
  },
  skipToMain: {
    en: "Skip to content",
    fr: "Aller au contenu",
  },
  nav: {
    openMenuLabel: { en: "Open navigation menu", fr: "Ouvrir le menu de navigation" },
    closeLabel: { en: "close", fr: "fermer" },
    themeLightLabel: { en: "Switch to dark mode", fr: "Passer en mode sombre" },
    themeDarkLabel: { en: "Switch to light mode", fr: "Passer en mode clair" },
    primaryLinks: [
      { href: "#projects", label: { en: "Projects", fr: "Projets" } },
      { href: "#biography", label: { en: "About", fr: "À propos" } },
      { href: "#contact", label: { en: "Contact", fr: "Contact" } },
    ],
    secondaryLinks: [
      { href: "#skills", label: { en: "Skills", fr: "Compétences" }, external: false },
      { href: "#experience", label: { en: "Experience", fr: "Parcours" }, external: false },
      { href: "#cv-download", label: { en: "Download CV", fr: "Télécharger CV" }, external: false },
      { href: CANDIDATE.linkedin, label: { en: "LinkedIn", fr: "LinkedIn" }, external: true },
      { href: CANDIDATE.github, label: { en: "GitHub", fr: "GitHub" }, external: true },
    ],
  },
  hero: {
    matrixText: "Youssef Fatimi · Cloud · DevOps · SRE · Networking · INSEA",
    line1: "< DEVOPS &",
    line2: "CLOUD />",
    yearBadge: "©2026/2027",
    terminalTag: "/DEVOPS, CLOUD, NETWORKING & SOFTWARE ENGINEERING",
    portraitAria: {
      en: "Jump to biography",
      fr: "Aller à la biographie",
    },
  },
  biography: {
    greetingLine1: { en: "Hi, I'm ", fr: "Salut, moi " },
    greetingLine2: { en: "Youssef.", fr: "c'est Youssef." },
    subtitle: {
      en: "Data & Software Engineering Student.",
      fr: "Élève-Ingénieur Data & Logiciel.",
    },
    studyingLabel: { en: "Studying at", fr: "Formation à" },
    institution: "INSEA",
    major: {
      en: "Software & Data Engineering (IDL)",
      fr: "Génie Logiciel & Data (IDL)",
    },
    leadBeforeStrong1: {
      en: "I engineer ",
      fr: "Je conçois des ",
    },
    leadStrong1: {
      en: "cloud infrastructure & Linux observability",
      fr: "infrastructures cloud & l'observabilité Linux",
    },
    leadMiddle: {
      en: " and build ",
      fr: " ainsi que des ",
    },
    leadStrong2: {
      en: "FastAPI, Kafka & IaC pipelines",
      fr: "pipelines FastAPI, Kafka & IaC",
    },
    leadAfter: {
      en: " with Docker, Terraform, and Python — seeking a 2027 PFE.",
      fr: " avec Docker, Terraform et Python — stage PFE 2027.",
    },
    exploreCta: {
      en: "Explore projects",
      fr: "Voir les projets",
    },
    downloadCvCta: {
      en: "Download CV (PDF)",
      fr: "Télécharger CV (PDF)",
    },
  },
  skills: {
    heading: { en: "Tech Stack", fr: "Stack Technique" },
    captionLine1: { en: "Cloud, DevOps", fr: "Cloud, DevOps" },
    captionLine2: { en: "& software.", fr: "& génie logiciel." },
  },
  projects: {
    headingLine1: { en: "Featured", fr: "Projets" },
    headingLine2: { en: "Projects", fr: "Sélectionnés" },
    githubLabel: "GitHub",
    subtitle: {
      en: "Click any folder to inspect its architecture, stack, and production engineering details.",
      fr: "Cliquez sur un dossier pour explorer son architecture, sa stack et ses détails techniques.",
    },
    closePanelLabel: { en: "Close project details", fr: "Fermer les détails du projet" },
    repoButtonLabel: { en: "Project repository", fr: "Dépôt du projet" },
    sourceButtonLabel: { en: "Source", fr: "Code source" },
    privateRepoLabel: {
      en: "Private repo · Architecture walkthrough",
      fr: "Dépôt privé · Vue d'architecture",
    },
  },
  experience: {
    headingLine1: { en: "Experience", fr: "Parcours" },
    headingLine2: { en: "& Education.", fr: "& Formation." },
    captionLine1: { en: "Orange Maroc internships", fr: "Stages Orange Maroc" },
    captionLine2: { en: "& INSEA engineering path.", fr: "& cursus ingénieur INSEA." },
  },
  contact: {
    heading: { en: "Let's talk.", fr: "Discutons." },
    subtitle: {
      en: "Open to 4–6 month DevOps, Cloud, SRE & Networking PFE internships starting 2027 (INSEA convention ready).",
      fr: "Ouvert aux stages PFE DevOps, Cloud, SRE & Networking de 4 à 6 mois (début 2027, convention INSEA prête).",
    },
    copyEmailAria: { en: "Copy email address", fr: "Copier l'adresse email" },
    copiedMessage: {
      en: "Copied youssef.ftaymi@gmail.com to clipboard.",
      fr: "youssef.ftaymi@gmail.com copié dans le presse-papiers.",
    },
    formNameLabel: { en: "Your name", fr: "Votre nom" },
    formNamePlaceholder: { en: "What should I call you?", fr: "Votre nom complet" },
    formEmailLabel: { en: "Email address", fr: "Adresse email" },
    formEmailPlaceholder: { en: "you@company.com", fr: "vous@entreprise.com" },
    formMsgLabel: { en: "What do you have in mind?", fr: "Votre message ou sujet PFE" },
    formMsgPlaceholder: {
      en: "PFE topic, Cloud/DevOps team, interview slots...",
      fr: "Sujet PFE, équipe Cloud/DevOps, créneau d'entretien...",
    },
    formSubmit: { en: "Create email draft", fr: "Préparer l'email" },
    formGmailFallback: { en: "Open in Gmail", fr: "Ouvrir dans Gmail" },
    formMissingError: {
      en: "Please enter your name, a valid email, and a short message.",
      fr: "Veuillez renseigner votre nom, un email valide et un message.",
    },
    formOpenedStatus: {
      en: "Email draft opened in your mail client.",
      fr: "Brouillon d'email ouvert dans votre messagerie.",
    },
    formGmailOpenedStatus: {
      en: "Gmail compose opened in a new tab.",
      fr: "Brouillon Gmail ouvert dans un nouvel onglet.",
    },
  },
  footer: {
    role: {
      en: "Cloud, DevOps & Software Engineering",
      fr: "Ingénierie Cloud, DevOps & Logicielle",
    },
    exploreTitle: { en: "Explore", fr: "Explorer" },
    touchTitle: { en: "Get in touch", fr: "Contact" },
    copyright: "© 2026/2027 Youssef FATIMI · INSEA Rabat",
    finaleHeading: { en: "See you around.", fr: "À bientôt." },
    backToTop: { en: "Back to top", fr: "Haut de page" },
    thanks: { en: "Thanks for stopping by.", fr: "Merci de votre visite." },
    scenePauseLabel: {
      en: "YOUSSEF. Pause GitOps pipeline animation",
      fr: "YOUSSEF. Mettre en pause l'animation GitOps",
    },
    sceneResumeLabel: {
      en: "YOUSSEF. Resume GitOps pipeline animation",
      fr: "YOUSSEF. Reprendre l'animation GitOps",
    },
    sceneDescription: {
      en: "Interactive minimalist GitOps CI/CD pipeline canvas (LINT, TEST, BUILD, Release) behind YOUSSEF.",
      fr: "Scène interactive minimaliste de pipeline GitOps CI/CD (LINT, TEST, BUILD, Release) autour de YOUSSEF.",
    },
  },
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "cloud-devops",
    title: { en: "Cloud, DevOps & Net", fr: "Cloud, DevOps & Réseau" },
    subtitle: {
      en: "Infrastructure automation & Linux systems.",
      fr: "Automatisation infra & systèmes Linux.",
    },
    coreTags: ["Docker", "Terraform", "Kubernetes", "Microsoft Azure"],
    secondaryTags: [
      "Docker Compose",
      "Ansible",
      "GitHub Actions",
      "Linux (Ubuntu/Debian)",
      "Bash",
      "TCP/IP & Routing",
      "VNet & NSG",
      "Nginx",
      "Virtualization",
    ],
  },
  {
    id: "observability-data",
    title: { en: "Observability & Data", fr: "Observabilité & Data" },
    subtitle: {
      en: "Telemetry pipelines & streaming storage.",
      fr: "Pipelines télémétrie & stockage streaming.",
    },
    coreTags: ["Prometheus", "Grafana", "Apache Kafka", "PostgreSQL"],
    secondaryTags: [
      "HTTP Service Discovery",
      "Alertmanager",
      "Node Exporter",
      "Blackbox Exporter",
      "ETL Pipelines",
      "Star Schema",
      "Data Warehousing",
    ],
  },
  {
    id: "software-eng",
    title: { en: "Software Engineering", fr: "Génie Logiciel" },
    subtitle: {
      en: "Backend services, APIs & clean UI.",
      fr: "Services backend, APIs & interfaces.",
    },
    coreTags: ["Python", "FastAPI", "Java", "React"],
    secondaryTags: [
      "Asyncio",
      "Spring Boot",
      "SQL",
      "REST APIs",
      "Tailwind CSS",
      "Vite",
      "Angular",
      "Git",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "monitoring-platform-v2",
    coverVariant: "monitoring",
    folderPreviewLines: ["FastAPI + Kafka", "HTTP SD · Alertmanager"],
    title: {
      en: "Hybrid VM Monitoring Platform",
      fr: "Plateforme Monitoring Multi-VM",
    },
    stackSummary: "FastAPI · Prometheus · Kafka",
    ctaLabel: { en: "Read case study", fr: "Lire l'étude de cas" },
    repoUrl: "https://github.com/Yussf101/monitoring-platform",
    roleOrContext: {
      en: "Orange Maroc PFA & Azure Cloud-Native IaC",
      fr: "Stage PFA Orange Maroc & Déploiement IaC Azure",
    },
    shortDescription: {
      en: "Automated multi-VM observability platform combining dynamic Prometheus HTTP Service Discovery, Kafka KRaft ingestion, Telegram alerting, and Terraform/Ansible provisioning.",
      fr: "Plateforme d'observabilité multi-VM automatisée combinant HTTP Service Discovery Prometheus via FastAPI, ingestion Kafka KRaft, alertes Telegram et IaC Terraform/Ansible.",
    },
    caseStudy: {
      summary: {
        en: "Designed during my Orange Maroc PFA internship and extended with Azure Terraform IaC to eliminate manual Prometheus target restarts across distributed Linux fleets.",
        fr: "Conçue lors de mon stage PFA chez Orange Maroc et étendue avec Terraform sur Azure pour supprimer les redémarrages manuels de Prometheus sur des flottes Linux distribuées.",
      },
      metadata: [
        {
          label: { en: "Discovery", fr: "Découverte" },
          value: { en: "FastAPI /api/targets (HTTP SD)", fr: "FastAPI /api/targets (HTTP SD)" },
        },
        {
          label: { en: "Streaming", fr: "Streaming" },
          value: { en: "Apache Kafka KRaft + Asyncio", fr: "Apache Kafka KRaft + Asyncio" },
        },
        {
          label: { en: "Cloud & IaC", fr: "Cloud & IaC" },
          value: { en: "Azure VNet/NSG, Terraform, Ansible", fr: "Azure VNet/NSG, Terraform, Ansible" },
        },
        {
          label: { en: "CI/CD", fr: "CI/CD" },
          value: { en: "GitHub Actions → GHCR multi-arch", fr: "GitHub Actions → GHCR multi-arch" },
        },
      ],
      challengeTitle: { en: "The challenge", fr: "Le défi technique" },
      challengeBody: {
        en: "Static prometheus.yml inventories break down when physical and virtual Linux hosts scale or rotate. Operations teams needed zero-restart target registration, persistent metric history, and instant incident routing.",
        fr: "Les inventaires statiques prometheus.yml deviennent fragiles lorsque les serveurs Linux physiques et virtuels évoluent. Les équipes opérations avaient besoin d'un enregistrement dynamique sans redémarrage, d'historisation fiable et d'alertes instantanées.",
      },
      designTitle: { en: "Architecture design", fr: "Architecture retenue" },
      designSteps: [
        {
          title: { en: "1. Dynamic Service Discovery", fr: "1. Service Discovery Dynamique" },
          body: {
            en: "A FastAPI microservice exposes /api/targets consumed directly by Prometheus HTTP Service Discovery alongside Node & Blackbox Exporters.",
            fr: "Un microservice FastAPI expose /api/targets consommé par le HTTP Service Discovery de Prometheus avec Node Exporter et Blackbox Exporter.",
          },
        },
        {
          title: { en: "2. Decoupled Kafka → PostgreSQL Pipeline", fr: "2. Pipeline Découplé Kafka → PostgreSQL" },
          body: {
            en: "Telemetry streams through Kafka (KRaft mode) into Python asyncio consumers that persist indexed snapshots in PostgreSQL for audit and trend analysis.",
            fr: "Les métriques transitent par Kafka (mode KRaft) vers des consommateurs Python asyncio qui persistent les séries dans PostgreSQL pour l'audit.",
          },
        },
        {
          title: { en: "3. Alerting, React Admin & Automated Delivery", fr: "3. Alerting, UI React & Livraison CI/CD" },
          body: {
            en: "Alertmanager routes severity alerts to a Telegram ops bot, paired with Grafana, a React admin UI, Ansible playbooks, and GitHub Actions (Ruff, Pytest, GHCR).",
            fr: "Alertmanager route les alertes critiques vers un bot Telegram, complété par Grafana, une interface React, Ansible et GitHub Actions (Ruff, Pytest, GHCR).",
          },
        },
      ],
      componentsTitle: { en: "Production highlights", fr: "Points clés en production" },
      componentsMetric: {
        en: "0-downtime target updates · Ruff + Pytest CI · Azure VNet/NSG isolation",
        fr: "Mises à jour cibles sans coupure · CI Ruff + Pytest · Isolation VNet/NSG Azure",
      },
    },
    detailsToggleLabel: { en: "Architecture walkthrough", fr: "Parcours d'architecture" },
    highlights: [
      {
        en: "FastAPI HTTP Service Discovery eliminating manual config reloads",
        fr: "HTTP Service Discovery FastAPI éliminant les rechargements manuels",
      },
      {
        en: "Terraform Azure provisioning (VMs, VNet, NSGs) & Ansible deployment",
        fr: "Provisionnement Azure Terraform (VMs, VNet, NSG) & déploiement Ansible",
      },
      {
        en: "GitHub Actions pipeline with Ruff linting, Pytest mocks & GHCR images",
        fr: "Pipeline GitHub Actions avec Ruff, Pytest et publication GHCR",
      },
    ],
    diagram: {
      title: { en: "Interactive data & control plane", fr: "Plan de contrôle & données interactif" },
      branches: [
        {
          id: "discovery",
          label: { en: "Discovery & Kafka", fr: "Découverte & Kafka" },
          topPill: { en: "FastAPI /api/targets", fr: "FastAPI /api/targets" },
          leftNode: {
            title: "Prometheus HTTP SD",
            subtitle: { en: "Zero-restart Linux scraping", fr: "Collecte Linux sans redémarrage" },
          },
          rightNode: {
            title: "Kafka + PostgreSQL",
            subtitle: { en: "Asyncio audit persistence", fr: "Persistance asynchrone" },
          },
          activeBranch: "left",
          caption: {
            en: "FastAPI serves live host inventories to Prometheus HTTP SD without restarting the scraper.",
            fr: "FastAPI sert l'inventaire dynamique au HTTP SD de Prometheus sans redémarrer la collecte.",
          },
        },
        {
          id: "delivery",
          label: { en: "Alerting & IaC", fr: "Alerting & IaC" },
          topPill: { en: "Telemetry & Events", fr: "Télémétrie & Événements" },
          leftNode: {
            title: "Prometheus HTTP SD",
            subtitle: { en: "Node & Blackbox probes", fr: "Sondes Node & Blackbox" },
          },
          rightNode: {
            title: "Alertmanager & Azure IaC",
            subtitle: { en: "Telegram bot + Terraform VNet", fr: "Bot Telegram + Terraform VNet" },
          },
          activeBranch: "right",
          caption: {
            en: "Alerts route to Telegram & Grafana while Terraform + Ansible enforce VNet/NSG security.",
            fr: "Les alertes partent vers Telegram & Grafana pendant que Terraform + Ansible sécurisent VNet/NSG.",
          },
        },
      ],
    },
  },
  {
    id: "kubeops-agent",
    coverVariant: "kubeops",
    folderPreviewLines: ["KUBERNETES · DEVSECOPS", "AKS · Helm · Trivy · OPA"],
    title: {
      en: "KubeOps Agent: DevSecOps & Kubernetes",
      fr: "KubeOps Agent : DevSecOps & Kubernetes",
    },
    stackSummary: "AKS · Helm · Terraform · OPA",
    ctaLabel: { en: "View project", fr: "Voir le projet" },
    repoUrl: "https://github.com/Yussf101/kubeops-agent",
    roleOrContext: {
      en: "Cloud-Native DevSecOps & Kubernetes Platform",
      fr: "Plateforme DevSecOps & Kubernetes Cloud-Native",
    },
    shortDescription: {
      en: "ChatOps self-service platform deploying to Kubernetes (kind and Azure AKS/ACR) via Terraform (encrypted Remote State, OIDC, Key Vault) and hardened Helm, backed by keyless GitHub Actions DevSecOps gates and a guardrailed Python AI agent.",
      fr: "Plateforme ChatOps déployant sur Kubernetes (kind et Azure AKS/ACR) via Terraform (Remote State chiffré, OIDC, Key Vault) et Helm durci, avec pipelines GitHub Actions OIDC (gates DevSecOps) et agent IA Python encadré.",
    },
    detailsToggleLabel: { en: "Inside the platform", fr: "Détails de la plateforme" },
    highlights: [
      {
        en: "Kubernetes provisioning (kind & Azure AKS/ACR) via Terraform (encrypted Remote State, OIDC, Key Vault) & hardened Helm (non-root Docker, NetworkPolicy, rollback)",
        fr: "Déploiement Kubernetes (kind & Azure AKS/ACR) via Terraform (Remote State chiffré, OIDC, Key Vault) et Helm durci (Docker non-root, NetworkPolicy default-deny, rollback)",
      },
      {
        en: "Keyless GitHub Actions CI/CD with blocking DevSecOps gates: Trivy, OPA/Conftest, Bandit, pip-audit & Gitleaks",
        fr: "Pipelines GitHub Actions OIDC sans secrets avec gates bloquantes : Trivy, OPA/Conftest, Bandit, pip-audit & Gitleaks",
      },
      {
        en: "Guardrailed Python AI agent featuring Pydantic JSON schemas, PII masking, SHA-256 audit trail & automated TTL teardown",
        fr: "Agent IA Python encadré : validation Pydantic, masquage PII, journal d'audit SHA-256 et destruction automatique par TTL",
      },
    ],
    diagram: {
      title: { en: "Architecture walkthrough", fr: "Parcours d'architecture" },
      branches: [
        {
          id: "infra-helm",
          label: { en: "Infra & Helm", fr: "Infra & Helm" },
          topPill: { en: "Terraform OIDC + Key Vault", fr: "Terraform OIDC + Key Vault" },
          leftNode: {
            title: "Azure AKS / ACR & kind",
            subtitle: { en: "Encrypted remote state", fr: "Remote State chiffré" },
          },
          rightNode: {
            title: "Hardened Helm",
            subtitle: { en: "Non-root, NetworkPolicy & rollback", fr: "Non-root, NetworkPolicy & rollback" },
          },
          activeBranch: "left",
          caption: {
            en: "Terraform provisions AKS/ACR with OIDC and Key Vault while hardened Helm charts enforce default-deny NetworkPolicies.",
            fr: "Terraform provisionne AKS/ACR via OIDC et Key Vault pendant que Helm applique des NetworkPolicies default-deny.",
          },
        },
        {
          id: "devsecops-agent",
          label: { en: "DevSecOps & AI Agent", fr: "DevSecOps & Agent IA" },
          topPill: { en: "Keyless GitHub Actions", fr: "GitHub Actions OIDC" },
          leftNode: {
            title: "Blocking Security Gates",
            subtitle: { en: "Trivy, OPA/Conftest, Gitleaks", fr: "Trivy, OPA/Conftest, Gitleaks" },
          },
          rightNode: {
            title: "Python AI Agent",
            subtitle: { en: "Pydantic, PII mask, SHA-256 & TTL", fr: "Pydantic, masquage PII, SHA-256 & TTL" },
          },
          activeBranch: "right",
          caption: {
            en: "Every release passes Trivy/OPA/Bandit gates before the Pydantic-guardrailed agent executes with SHA-256 audit logs and TTL teardown.",
            fr: "Chaque release passe les gates Trivy/OPA/Bandit avant l'exécution de l'agent Pydantic avec audit SHA-256 et destruction TTL.",
          },
        },
      ],
    },
  },
  {
    id: "telecom-data-warehouse",
    coverVariant: "warehouse",
    folderPreviewLines: ["STAR SCHEMA", "Python ETL · PostgreSQL"],
    title: {
      en: "Telecom Data Warehouse",
      fr: "Data Warehouse Télécom",
    },
    stackSummary: "Python · PostgreSQL · ETL",
    ctaLabel: { en: "View project", fr: "Voir le projet" },
    roleOrContext: {
      en: "INSEA Data Engineering Project",
      fr: "Projet Ingénierie des Données — INSEA",
    },
    shortDescription: {
      en: "Dimensional data warehouse and Python ETL pipelines engineered to clean, model, and analyze customer reviews and sentiment signals across the telecommunications sector.",
      fr: "Entrepôt de données dimensionnel et pipelines ETL Python conçus pour nettoyer, modéliser et analyser les avis clients dans le secteur des télécommunications.",
    },
    detailsToggleLabel: { en: "Architecture walkthrough", fr: "Parcours d'architecture" },
    highlights: [
      {
        en: "Star-schema dimensional model separating sentiment facts from operator/time/channel dimensions",
        fr: "Modèle en étoile séparant la table de faits sentiment des dimensions opérateur, temps et canal",
      },
      {
        en: "Reproducible Python ETL normalization & PostgreSQL analytical SQL views",
        fr: "Pipelines ETL Python reproductibles et vues SQL analytiques sous PostgreSQL",
      },
    ],
    diagram: {
      title: { en: "ETL & warehouse flow", fr: "Flux ETL & entrepôt" },
      branches: [
        {
          id: "etl",
          label: { en: "Python ETL", fr: "ETL Python" },
          topPill: { en: "Raw Telecom Reviews", fr: "Avis Clients Bruts" },
          leftNode: {
            title: "Python ETL",
            subtitle: { en: "Cleaning & sentiment scoring", fr: "Nettoyage & scoring sentiment" },
          },
          rightNode: {
            title: "PostgreSQL Star Schema",
            subtitle: { en: "Fact & dimension marts", fr: "Tables faits & dimensions" },
          },
          activeBranch: "left",
          caption: {
            en: "Python ETL normalizes raw telecom feedback, deduplicates records, and computes sentiment keys.",
            fr: "L'ETL Python normalise les retours télécom bruts, déduplique les entrées et calcule les indicateurs.",
          },
        },
        {
          id: "marts",
          label: { en: "Star Schema Marts", fr: "Modèle en Étoile" },
          topPill: { en: "Analytical OLAP Queries", fr: "Requêtes Analytiques OLAP" },
          leftNode: {
            title: "Python ETL",
            subtitle: { en: "Batch warehouse loader", fr: "Chargement structuré" },
          },
          rightNode: {
            title: "PostgreSQL Star Schema",
            subtitle: { en: "Indexed BI aggregations", fr: "Agrégations BI indexées" },
          },
          activeBranch: "right",
          caption: {
            en: "Star-schema fact and dimension tables power fast SQL slicing by operator, period, and sentiment.",
            fr: "Le schéma en étoile permet des analyses SQL rapides par opérateur, période et polarité.",
          },
        },
      ],
    },
  },
  {
    id: "collaborative-web-platform",
    coverVariant: "collab",
    folderPreviewLines: ["REST API", "Spring Boot · React"],
    title: {
      en: "Collaborative Sharing Platform",
      fr: "Plateforme Web Collaborative",
    },
    stackSummary: "Spring Boot · React · REST",
    ctaLabel: { en: "View project", fr: "Voir le projet" },
    repoUrl: "https://github.com/Yussf101/Platforme-PartageVoisins",
    roleOrContext: {
      en: "INSEA Software Engineering Capstone",
      fr: "Projet Encadré Génie Logiciel — INSEA",
    },
    shortDescription: {
      en: "Decoupled neighbor item-sharing web application built with layered Spring Boot REST services and a responsive modern frontend.",
      fr: "Application web découplée de partage d'objets entre voisins architecturée avec des services REST Spring Boot en couches et un frontend réactif.",
    },
    detailsToggleLabel: { en: "Project details", fr: "Détails du projet" },
    highlights: [
      {
        en: "Clean controller / service / repository separation in Java Spring Boot",
        fr: "Architecture en couches nette (contrôleur, service, données) sous Java Spring Boot",
      },
      {
        en: "Decoupled REST JSON contract serving a responsive React/Angular client",
        fr: "Contrat API REST découplé consommé par un client réactif React/Angular",
      },
    ],
  },
];

export const TIMELINE_STOPS: TimelineStop[] = [
  {
    id: "insea",
    badgeText: { en: "Current degree · 2024–2027", fr: "Formation actuelle · 2024–2027" },
    isHighlighted: true,
    organization: "INSEA",
    role: {
      en: "Data & Software Engineering Student",
      fr: "Élève-Ingénieur Génie Logiciel & Data",
    },
    location: { en: "Rabat, Morocco", fr: "Rabat, Maroc" },
    description: {
      en: "Pursuing an engineering degree in distributed systems, cloud computing, DevOps, and data engineering.",
      fr: "Cycle ingénieur en architectures distribuées, Cloud, DevOps et ingénierie des données.",
    },
    stack: ["Cloud", "Distributed Systems", "Data Eng", "Software"],
  },
  {
    id: "orange-pfa",
    badgeText: { en: "July – September 2026", fr: "Juillet – Septembre 2026" },
    isHighlighted: true,
    organization: "Orange Maroc",
    role: {
      en: "PFA Engineering Intern",
      fr: "Stagiaire PFA DevOps",
    },
    location: { en: "Casablanca, Morocco", fr: "Casablanca, Maroc" },
    description: {
      en: "Built Multi-VM Monitoring v2 with FastAPI HTTP SD, Kafka, PostgreSQL, Telegram alerts, Ansible, and CI/CD.",
      fr: "Plateforme Monitoring Multi-VM v2 : FastAPI HTTP SD, Kafka, PostgreSQL, alertes Telegram, Ansible et CI/CD.",
    },
    stack: ["FastAPI", "Kafka", "PostgreSQL", "Ansible", "CI/CD"],
  },
  {
    id: "orange-discovery",
    badgeText: { en: "August 2025", fr: "Août 2025" },
    isHighlighted: false,
    organization: "Orange Maroc",
    role: {
      en: "Discovery Intern",
      fr: "Stage de Découverte",
    },
    location: { en: "Casablanca, Morocco", fr: "Casablanca, Maroc" },
    description: {
      en: "Deployed containerized Prometheus, Grafana, and Node Exporter supervision across Linux servers.",
      fr: "Déploiement d'une stack conteneurisée Prometheus, Grafana et Node Exporter sur serveurs Linux.",
    },
    stack: ["Prometheus", "Grafana", "Node Exporter", "Docker"],
  },
  {
    id: "ibn-zohr",
    badgeText: { en: "2023 – 2024", fr: "2023 – 2024" },
    isHighlighted: false,
    organization: "Ibn Zohr Faculty of Sciences",
    role: {
      en: "Math & CS Studies (L3 SMI)",
      fr: "Licence Math & Info (L3 SMI)",
    },
    location: { en: "Agadir, Morocco", fr: "Agadir, Maroc" },
    description: {
      en: "Core computer science foundations in algorithms, data structures, databases, and applied mathematics.",
      fr: "Fondements en algorithmique, structures de données, bases de données et mathématiques appliquées.",
    },
    stack: ["Algorithms", "Data Structures", "SQL"],
  },
  {
    id: "cpge",
    badgeText: { en: "2021 – 2023", fr: "2021 – 2023" },
    isHighlighted: false,
    organization: "CPGE Reda Slaoui",
    role: {
      en: "Preparatory Classes (CPGE)",
      fr: "Classes Préparatoires (CPGE)",
    },
    location: { en: "Agadir, Morocco", fr: "Agadir, Maroc" },
    description: {
      en: "Mathematics and Physics (MP) intensive preparatory program.",
      fr: "Filière intensive Mathématiques et Physique (MP).",
    },
    stack: ["Mathematics", "Physics", "Problem Solving"],
  },
];
