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
  coverVariant: "monitoring" | "grafana" | "warehouse" | "collab";
  folderPreviewLines: [string, string];
  title: LocalizedText;
  stackSummary: string;
  ctaLabel: LocalizedText;
  repoUrl: string;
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
    matrixText: "Youssef Fatimi | Cloud, DevOps & Software Engineering student",
    line1: "< DEVOPS &",
    line2: "CLOUD />",
    yearBadge: "©2026",
    terminalTag: "/DEVOPS, CLOUD & NETWORKING",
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
      en: "Final-year engineering student at INSEA Rabat building ",
      fr: "Élève-ingénieur en dernière année à l'INSEA Rabat, je conçois des ",
    },
    leadStrong1: {
      en: "automated cloud infrastructure & Linux observability",
      fr: "infrastructures cloud automatisées & plateformes d'observabilité",
    },
    leadMiddle: {
      en: " alongside ",
      fr: " ainsi que des ",
    },
    leadStrong2: {
      en: "event-driven FastAPI, Kafka & IaC systems",
      fr: "systèmes événementiels FastAPI, Kafka & IaC",
    },
    leadAfter: {
      en: ", field-tested across two internships at Orange Maroc. Seeking a 4–6 month PFE internship starting Feb/Mar 2027.",
      fr: ", éprouvés lors de deux stages chez Orange Maroc. À la recherche d'un stage PFE de 4 à 6 mois (début 2027).",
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
      en: "Available for a 4–6 month PFE internship (Feb/Mar – Jul/Aug 2027, INSEA convention ready) across Casablanca, Rabat, or Hybrid/Remote.",
      fr: "Disponible pour un stage PFE de 4 à 6 mois (Fév/Mars – Juil/Août 2027, convention INSEA prête) à Casablanca, Rabat ou en hybride.",
    },
    copyEmailAria: { en: "Copy email address", fr: "Copier l'adresse email" },
    copiedMessage: {
      en: "Copied youssef.ftaymi@gmail.com to clipboard.",
      fr: "youssef.ftaymi@gmail.com copié dans le presse-papiers.",
    },
    formNameLabel: { en: "Your name", fr: "Votre nom" },
    formNamePlaceholder: { en: "Recruiter or Engineering Lead", fr: "Recruteur ou Lead Technique" },
    formEmailLabel: { en: "Email address", fr: "Adresse email" },
    formEmailPlaceholder: { en: "you@company.com", fr: "vous@entreprise.com" },
    formMsgLabel: { en: "What do you have in mind?", fr: "Votre message ou sujet PFE" },
    formMsgPlaceholder: {
      en: "PFE topic, Cloud/DevOps team, interview slots...",
      fr: "Sujet PFE, équipe Cloud/DevOps, créneau d'entretien...",
    },
    formSubmit: { en: "Create email draft", fr: "Préparer l'email" },
    formMissingError: {
      en: "Please enter your name, a valid email, and a short message.",
      fr: "Veuillez renseigner votre nom, un email valide et un message.",
    },
    formOpenedStatus: {
      en: "Email draft opened in your mail client.",
      fr: "Brouillon d'email ouvert dans votre messagerie.",
    },
  },
  footer: {
    role: {
      en: "Cloud, DevOps & Software Engineering",
      fr: "Ingénierie Cloud, DevOps & Logicielle",
    },
    exploreTitle: { en: "Explore", fr: "Explorer" },
    touchTitle: { en: "Get in touch", fr: "Contact" },
    copyright: "© 2026 Youssef FATIMI · INSEA Rabat",
    finaleHeading: { en: "See you around.", fr: "À bientôt." },
    backToTop: { en: "Back to top", fr: "Haut de page" },
    thanks: { en: "Thanks for stopping by.", fr: "Merci de votre visite." },
    scenePauseLabel: {
      en: "YOUSSEF. Pause network stream animation",
      fr: "YOUSSEF. Mettre en pause l'animation réseau",
    },
    sceneResumeLabel: {
      en: "YOUSSEF. Resume network stream animation",
      fr: "YOUSSEF. Reprendre l'animation réseau",
    },
    sceneDescription: {
      en: "Interactive minimalist telemetry & pedestrian depth canvas behind YOUSSEF.",
      fr: "Scène interactive minimaliste en profondeur autour de YOUSSEF.",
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
    stackSummary: "FastAPI · Prometheus · Kafka · PostgreSQL · Ansible",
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
    id: "grafana-stack-v1",
    coverVariant: "grafana",
    folderPreviewLines: ["DOCKER STACK", "Prometheus + Grafana"],
    title: {
      en: "Multi-VM Monitoring Stack",
      fr: "Stack Supervision Multi-VM",
    },
    stackSummary: "Prometheus · Grafana · Node Exporter · Docker · Linux",
    ctaLabel: { en: "View project", fr: "Voir le projet" },
    repoUrl: "https://github.com/Yussf101/Simple-Monitoring-Stack-with-Grafana",
    roleOrContext: {
      en: "Orange Maroc Discovery Internship (v1)",
      fr: "Stage de Découverte Orange Maroc (v1)",
    },
    shortDescription: {
      en: "Containerized system supervision baseline built for Orange Maroc Operations to monitor CPU, RAM, disk I/O, and network interfaces across physical and virtual Linux servers.",
      fr: "Socle conteneurisé de supervision système conçu chez Orange Maroc pour suivre CPU, RAM, disque et interfaces réseau sur serveurs Linux physiques et virtuels.",
    },
    detailsToggleLabel: { en: "Inside the stack", fr: "Détails de la stack" },
    highlights: [
      {
        en: "Containerized Prometheus + Grafana + Node Exporter stack via Docker Compose",
        fr: "Stack conteneurisée Prometheus + Grafana + Node Exporter sous Docker Compose",
      },
      {
        en: "Custom PromQL dashboards covering CPU saturation, memory pressure & NIC throughput",
        fr: "Tableaux de bord PromQL dédiés CPU, mémoire, I/O disque et débit réseau",
      },
      {
        en: "Foundation architecture that directly scaled into Monitoring Platform v2",
        fr: "Socle initial ayant directement évolué vers la plateforme v2",
      },
    ],
    diagram: {
      title: { en: "Architecture walkthrough", fr: "Parcours d'architecture" },
      branches: [
        {
          id: "scrape",
          label: { en: "Linux Exporters", fr: "Exporters Linux" },
          topPill: { en: "Host Metrics (:9100)", fr: "Métriques Hôtes (:9100)" },
          leftNode: {
            title: "Node Exporter",
            subtitle: { en: "CPU, RAM, Disk & Net stats", fr: "Métriques CPU, RAM, Disque, Réseau" },
          },
          rightNode: {
            title: "Grafana Dashboards",
            subtitle: { en: "PromQL fleet visualization", fr: "Visualisation PromQL" },
          },
          activeBranch: "left",
          caption: {
            en: "Node Exporter agents expose kernel and network metrics across physical and virtual Linux nodes.",
            fr: "Node Exporter expose les métriques système et réseau sur chaque serveur Linux physique ou virtuel.",
          },
        },
        {
          id: "visualize",
          label: { en: "Grafana Dashboards", fr: "Tableaux Grafana" },
          topPill: { en: "PromQL Time Series", fr: "Séries Temporelles PromQL" },
          leftNode: {
            title: "Node Exporter",
            subtitle: { en: "Pull-based scrape targets", fr: "Cibles collectées en pull" },
          },
          rightNode: {
            title: "Grafana Dashboards",
            subtitle: { en: "Multi-VM threshold panels", fr: "Panneaux seuils multi-VM" },
          },
          activeBranch: "right",
          caption: {
            en: "Prometheus aggregates time-series data queried by templated Grafana host dashboards.",
            fr: "Prometheus agrège les séries temporelles interrogées par des tableaux de bord Grafana paramétrés.",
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
      en: "Telecom Sentiment Data Warehouse",
      fr: "Data Warehouse Sentiment Télécom",
    },
    stackSummary: "Python · PostgreSQL · ETL · Star Schema · SQL",
    ctaLabel: { en: "View project", fr: "Voir le projet" },
    repoUrl: "https://github.com/Yussf101",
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
    stackSummary: "Java · Spring Boot · React · Angular · REST API",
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
      en: "State Engineering Degree — Software & Data Engineering (IDL)",
      fr: "Diplôme d'Ingénieur d'État — Génie Logiciel & Data (IDL)",
    },
    location: { en: "Rabat, Morocco", fr: "Rabat, Maroc" },
    description: {
      en: "Bac+5 curriculum focused on distributed architectures, cloud computing, DevOps automation, data engineering, and software design. Seeking 2027 PFE internship.",
      fr: "Cursus Bac+5 axé sur les architectures distribuées, le Cloud, le DevOps, l'ingénierie des données et le génie logiciel. Recherche stage PFE 2027.",
    },
    stack: ["Cloud", "Distributed Systems", "Data Eng", "Software"],
  },
  {
    id: "orange-pfa",
    badgeText: { en: "July – September 2026", fr: "Juillet – Septembre 2026" },
    isHighlighted: true,
    organization: "Orange Maroc",
    role: {
      en: "PFA Engineering Intern — Multi-VM Monitoring Platform (v2)",
      fr: "Stage PFA — Plateforme de Monitoring Multi-VM (v2)",
    },
    location: { en: "Operations Dept., Casablanca", fr: "Direction des Opérations, Casablanca" },
    description: {
      en: "Engineered FastAPI Prometheus HTTP Service Discovery, Kafka + PostgreSQL streaming pipeline, Alertmanager Telegram bot, React admin UI, Ansible, and GitHub Actions CI/CD.",
      fr: "Développement du service FastAPI HTTP SD pour Prometheus, pipeline Kafka + PostgreSQL, alertes Telegram, interface React, Ansible et CI/CD GitHub Actions.",
    },
    stack: ["FastAPI", "Kafka", "PostgreSQL", "Ansible", "CI/CD"],
  },
  {
    id: "orange-discovery",
    badgeText: { en: "August 2025", fr: "Août 2025" },
    isHighlighted: false,
    organization: "Orange Maroc",
    role: {
      en: "Discovery Intern — VM System Monitoring Stack (v1)",
      fr: "Stage de Découverte — Stack Supervision Système VMs (v1)",
    },
    location: { en: "Operations Dept., Casablanca", fr: "Direction des Opérations, Casablanca" },
    description: {
      en: "Built baseline containerized supervision stack using Prometheus, Grafana, and Node Exporter to track CPU, RAM, disk, and network health across Linux servers.",
      fr: "Mise en place d'une première architecture conteneurisée avec Prometheus, Grafana et Node Exporter pour superviser CPU, RAM, disque et réseau sur serveurs Linux.",
    },
    stack: ["Prometheus", "Grafana", "Node Exporter", "Docker"],
  },
  {
    id: "ibn-zohr",
    badgeText: { en: "2023 – 2024", fr: "2023 – 2024" },
    isHighlighted: false,
    organization: "Faculté des Sciences Ibn Zohr",
    role: {
      en: "3rd-Year Studies in Mathematics & Computer Science (SMI)",
      fr: "3ème Année Sciences Mathématiques & Informatique (SMI)",
    },
    location: { en: "Agadir, Morocco", fr: "Agadir, Maroc" },
    description: {
      en: "Strengthened foundations in algorithms, data structures, relational databases, and applied mathematics prior to joining INSEA.",
      fr: "Consolidation des bases en algorithmique, structures de données, bases de données et mathématiques appliquées avant l'intégration de l'INSEA.",
    },
    stack: ["Algorithms", "Data Structures", "SQL"],
  },
  {
    id: "cpge",
    badgeText: { en: "2021 – 2023", fr: "2021 – 2023" },
    isHighlighted: false,
    organization: "CPGE Reda Slaoui",
    role: {
      en: "Preparatory Classes — Mathematics & Physics (MP)",
      fr: "Classes Préparatoires aux Grandes Écoles (MP)",
    },
    location: { en: "Agadir, Morocco", fr: "Agadir, Maroc" },
    description: {
      en: "Intensive two-year scientific track developing analytical rigor, mathematical modeling, and structured problem-solving.",
      fr: "Formation scientifique intensive de deux ans développant rigueur analytique, modélisation mathématique et résolution de problèmes complexes.",
    },
    stack: ["Mathematics", "Physics", "Problem Solving"],
  },
];
