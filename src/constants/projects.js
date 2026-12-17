const projectsByLang = {
  en: [
    {
      slug: 'multilingual-restaurant-voice-agent',
      category: 'AI Voice & Multi-Tenant Automation',
      title: 'Multilingual AI Voice Ordering Platform',
      tagline:
        'A repeatable, multi-tenant voice ordering system supporting French, English, and Hebrew—managed entirely by non-technical operators from Airtable.',
      githubUrl:
        'https://github.com/mathieu-caulfuty/multilingual-voice-ai-architecture',
      tags: [
        'Retell AI',
        'FastAPI',
        'Claude API',
        'Supabase',
        'Airtable',
        'Twilio',
        'Railway',
      ],
      nonTechnical: {
        problem:
          "Busy restaurants lose orders during peak hours and struggle to serve callers across multiple languages, while onboarding each new venue's menu, modifiers, and hours manually is too slow to scale.",
        value:
          'Built a repeatable platform where non-technical teams manage everything from Airtable—uploading a raw PDF menu, setting opening hours and payment rules, and deploying a multilingual phone ordering agent (FR/EN/HE) in minutes.',
        outcome:
          'Automated end-to-end onboarding—parsing 100+ menu items and 380+ modifiers from a single PDF with a 95/100 automated QA score—while handling real-time orders, prep-time checks, and SMS payment links 24/7.',
      },
      technical: {
        architecture:
          'A Retell AI Dispatcher routes inbound Twilio calls to dedicated FR, EN, and HE ordering agents backed by a modular FastAPI backend on Railway, an 8-table PostgreSQL database on Supabase, an Anthropic Claude PDF-ingestion pipeline, and a 7-table Airtable Operations Hub connected via 4 authenticated webhooks.',
        logic: [
          'Zero-Code Multi-Tenant Ops: Operators trigger venue provisioning (create_base), config/menu sync (synchro), PDF ingestion (import_menu), and daily KPI reporting (stats_daily) directly from Airtable via x-admin-secret webhooks with live synced/error write-back.',
          'Claude PDF Menu Ingestion & QA: Uploading a raw PDF menu triggers FastAPI to chunk and parse categories, items, prices, and options via the Anthropic Claude API into Supabase, returning an automated 0–100 QA score and item/option counts.',
          'Context-Optimized Voice Routing: The Dispatcher hands off to a language-specific agent that calls start_call_session and load_restaurant_context to fetch hours, payment rules, and categories only—keeping voice latency low.',
          '14-Tool Deterministic Order State Machine: Calls search_menu_item (matching via short_spoken_name and recognition_hints) to resolve strict item codes, validates options with get_item_options, checks prep times against per-day hours via check_pickup_time, and filters payment options by pickup vs. delivery before finalize_order.',
        ],
        challenges:
          'Preventing LLM hallucinations on large menus and handling speech-to-text pronunciation errors across three languages. Solved by enforcing strict backend item codes, separating category browsing from targeted item search, and adding an automated QA scoring step to verify every PDF menu import before going live.',
      },
    },
    {
      slug: 'tree-care-voice-crm-automation',
      category: 'AI & Operations Automation',
      title: 'AI Voice Agent, Notion CRM & Quote Automation (Tree Care Pilot)',
      tagline:
        'End-to-end client pilot automating inbound call handling, AI call analytics, automated quote generation, and follow-ups for a tree care business.',
      tags: ['AI Voice Agent', 'Make.com', 'Notion CRM', 'Tally', 'OpenAI', 'Webhooks'],
      nonTechnical: {
        problem:
          'Field service operators like tree care specialists spend their days on job sites and cannot answer the phone, causing missed leads, slow quote turnaround, and forgotten follow-ups.',
        value:
          'Deployed a complete operations hub combining an AI voice receptionist, a custom Notion CRM with per-call cost and sentiment tracking, instant quote generation via Tally, and automated follow-ups.',
        outcome:
          'Field-tested in a live client pilot, capturing real inbound calls, logging structured call summaries and caller sentiment automatically, and eliminating manual admin work after hours.',
      },
      technical: {
        architecture:
          '7 interconnected Make.com scenarios orchestrating inbound voice webhooks, OpenAI post-call analysis, Tally form triggers, internal data stores, and a multi-view Notion CRM.',
        logic: [
          'Inbound calls are routed dynamically between individual (B2C) and company (B2B) workflows (`client` & `entreprise` scenarios) and logged into the Notion CRM.',
          'The `outcome` scenario sends completed call data through OpenAI to generate a concise summary, classify caller sentiment (Positive/Neutral), and record duration, hangup status, and exact call cost.',
          'Quote requests submitted through a Tally form trigger `BDD contact ajout` and `devis generation` to update the contact database and build the quote automatically.',
          'A scheduled `relance` scenario checks Make.com Data Stores to trigger timely follow-ups so no prospect slips through the cracks.',
        ],
        challenges:
          'Synchronizing state across 7 independent scenarios (acknowledgments, B2B/B2C branching, quote generation, and follow-ups) without creating duplicate CRM records.',
      },
    },
    {
      slug: 'crowdstrike-antivirus-migration',
      category: 'Endpoint Security & Automation',
      title: 'Fleet-Wide Migration to CrowdStrike Falcon',
      tagline:
        'Automated migration of hundreds of internal and remote consultant workstations from Trend Micro Apex One to CrowdStrike Falcon.',
      tags: ['PowerShell', 'CrowdStrike Falcon', 'OCS Inventory', 'SFTP / SSH', 'GLPI'],
      nonTechnical: {
        problem:
          'The company needed to replace its legacy antivirus (Trend Micro Apex One) across hundreds of internal and off-domain consultant laptops without disrupting daily operations or leaving security gaps.',
        value:
          'Mapped the entire fleet using GLPI and Excel, then engineered two automated deployment tracks so both on-network employees and isolated remote consultants could be migrated smoothly.',
        outcome:
          'Successfully transitioned 100% of the workstation fleet to cloud-native CrowdStrike Falcon with centralized threat visibility.',
      },
      technical: {
        architecture:
          'Dual-track PowerShell automation: silent package deployment via OCS Inventory for domain-joined machines, and an SSH/SFTP + Scheduled Task pipeline via TeamViewer for off-domain consultant laptops.',
        logic: [
          'Audited the fleet via GLPI exports to segment domain-joined internal machines from isolated consultant workstations.',
          'Internal track: PowerShell checks registry keys for Trend Micro, runs silent uninstall (V1ESUninstallTool), installs CrowdStrike with CID & Grouping Tags, logs results, and schedules a 22:00 reboot.',
          'Consultant track: Script provisions SSH keys, pulls installers in batch mode from an SFTP server, and registers a SYSTEM-level Scheduled Task to execute the migration cleanly.',
          'Monitored logs and CrowdStrike dashboards to troubleshoot edge-case failures and confirm 100% endpoint coverage.',
        ],
        challenges:
          'Handling off-domain consultant laptops with restricted permissions and inconsistent configurations—solved by automating SFTP retrieval and running the installer under NT AUTHORITY\\SYSTEM.',
      },
    },
    {
      slug: 'windows-11-readiness-audit',
      category: 'Infrastructure & Analytics',
      title: 'Windows 11 Fleet Readiness Audit & Dashboard',
      tagline:
        'GPO-deployed PowerShell audit and interactive HTML dashboard to assess hardware compatibility across the Windows 10 fleet.',
      tags: ['PowerShell', 'Active Directory', 'GPO', 'HTML Dashboard', 'Windows 11'],
      nonTechnical: {
        problem:
          'With Windows 10 reaching End of Support in 2025, IT leadership needed an accurate picture of which machines could upgrade to Windows 11 and which required hardware replacement or BIOS changes.',
        value:
          'Built an automated fleet audit that runs silently at startup and compiles results into an interactive dashboard with charts, filters, and Excel/CSV exports.',
        outcome:
          'Revealed that ~60% of workstations were immediately compatible without modification, giving IT leadership a reliable baseline for upgrade planning and hardware budgeting.',
      },
      technical: {
        architecture:
          'Custom PowerShell readiness script (HardwareReadiness_v2.ps1) deployed via Active Directory GPO, writing structured JSON results to AD computer objects and feeding an interactive HTML report.',
        logic: [
          'Deployed the audit script fleet-wide at startup using an Active Directory Group Policy Object (CPT-Windows 11 audit).',
          'Checked Microsoft prerequisites per machine: TPM 2.0 status, CPU compatibility, Secure Boot, RAM (≥ 4 GB), and free storage (≥ 64 GB).',
          'Aggregated JSON results from Active Directory computer attributes using Get-ADComputer.',
          'Generated an interactive HTML dashboard with donut charts (Capable vs. Not Capable, breakdown by failure reason) and a searchable, exportable device table.',
        ],
        challenges:
          'Distinguishing between hardware-incompatible machines and devices that simply needed BIOS adjustments (enabling TPM/Secure Boot) or disk cleanup.',
      },
    },
    {
      slug: 'outbound-lead-gen-email-engine',
      category: 'Growth & Outbound Systems',
      title: 'Automated B2B Lead Generation & Cold Email Engine',
      tagline:
        'End-to-end outbound prospecting pipeline combining Apollo, Apify, MillionVerifier, OVH multi-inbox infrastructure, and Instantly.ai.',
      tags: ['Apollo.io', 'Apify', 'MillionVerifier', 'Instantly.ai', 'OVH / DNS', 'Outbound Sales'],
      nonTechnical: {
        problem:
          'Reaching small business decision-makers at scale without landing in spam requires clean prospect data, proper domain reputation, and structured follow-up sequences.',
        value:
          'Engineered a repeatable outbound machine from scratch—sourcing targeted leads, verifying deliverability, warming up dedicated sending domains, and running automated campaigns.',
        outcome:
          'Built a scalable acquisition channel that protected sender reputation, minimized bounce rates, and generated qualified conversations for AI voice agent demos.',
      },
      technical: {
        architecture:
          '4-stage outbound stack: Lead Sourcing (Apollo + Apify scrapers) → Hygiene (MillionVerifier) → Sending Infrastructure (OVH secondary domains & mailboxes) → Sequencing (Instantly.ai).',
        logic: [
          'Built targeted B2B prospect lists by combining Apollo filters with custom Apify scrapers to capture local business decision-makers.',
          'Processed every lead list through MillionVerifier to strip invalid and catch-all addresses before sending, keeping bounce rates minimal.',
          'Provisioned dedicated sending mailboxes on OVH with proper DNS authentication (SPF, DKIM, DMARC) to isolate and protect the primary domain.',
          'Connected mailboxes to Instantly.ai for automated inbox warm-up, rotating send volume across inboxes, and running multi-step personalized outreach sequences.',
        ],
        challenges:
          'Balancing outreach volume with strict email deliverability rules—solved by distributing sends across multiple warmed OVH inboxes and verifying every contact prior to launch.',
      },
    },
  ],

  fr: [
    {
      slug: 'multilingual-restaurant-voice-agent',
      category: 'IA Vocale & Automatisation Multi-Tenant',
      title: 'Plateforme de Commande Vocale IA Multilingue',
      tagline:
        'Un système de prise de commande vocale multi-tenant (français, anglais, hébreu), entièrement piloté par des équipes non techniques depuis Airtable.',
      githubUrl:
        'https://github.com/mathieu-caulfuty/multilingual-voice-ai-architecture',
      tags: [
        'Retell AI',
        'FastAPI',
        'Claude API',
        'Supabase',
        'Airtable',
        'Twilio',
        'Railway',
      ],
      nonTechnical: {
        problem:
          'Les restaurants perdent des commandes aux heures de pointe et peinent à répondre en plusieurs langues, tandis que la configuration manuelle des cartes, options et horaires pour chaque établissement freine le passage à l’échelle.',
        value:
          'Conception d’une plateforme réplicable où les équipes métier gèrent tout depuis Airtable : import d’un menu PDF brut, paramétrage des horaires et règles de paiement, et déploiement d’un agent vocal multilingue (FR/EN/HE) en quelques minutes.',
        outcome:
          'Onboarding automatisé de bout en bout — plus de 100 plats et 380 options extraits d’un seul PDF avec un score QA automatique de 95/100 — tout en gérant les commandes, délais de préparation et liens de paiement SMS 24h/24.',
      },
      technical: {
        architecture:
          'Un Dispatcher Retell AI route les appels Twilio entrants vers des agents dédiés (FR, EN, HE) connectés à un backend FastAPI modulaire sur Railway, une base PostgreSQL à 8 tables sur Supabase, un pipeline de parsing PDF via Claude (Anthropic) et un hub opérationnel Airtable à 7 tables relié par 4 webhooks authentifiés.',
        logic: [
          'Pilotage Multi-Tenant No-Code : les opérateurs déclenchent le provisioning (create_base), la synchronisation des menus/horaires (synchro), l’import PDF (import_menu) et les KPIs quotidiens (stats_daily) depuis Airtable via des webhooks sécurisés (x-admin-secret) avec retour de statut en temps réel.',
          'Ingestion de Menu PDF & QA par Claude : l’upload d’un menu PDF déclenche un découpage et un parsing structuré via l’API Claude vers Supabase, avec calcul automatique d’un score qualité (0–100) et du volume d’articles/options.',
          'Routage Vocal à Faible Latence : le Dispatcher transfère vers l’agent de la langue détectée, qui appelle start_call_session et load_restaurant_context pour ne charger que les horaires, règles de paiement et catégories.',
          'Machine à États Déterministe (14 Outils) : résolution stricte des codes produits via search_menu_item (short_spoken_name & recognition_hints), validation des options (get_item_options), vérification des créneaux de préparation (check_pickup_time) et filtrage des moyens de paiement avant finalize_order.',
        ],
        challenges:
          'Éviter les hallucinations LLM sur de grands menus et gérer les erreurs de transcription vocale dans trois langues. Résolu en imposant des codes produits stricts côté backend, en séparant la navigation par catégories de la recherche ciblée, et en ajoutant un contrôle QA automatique avant toute mise en production.',
      },
    },
    {
      slug: 'tree-care-voice-crm-automation',
      category: 'IA & Automatisation Opérationnelle',
      title: 'Agent Vocal IA, CRM Notion & Génération de Devis (Pilote Élagage)',
      tagline:
        'Pilote client complet automatisant l’accueil téléphonique, l’analyse d’appels par IA, la génération de devis et les relances pour une entreprise d’élagage.',
      tags: ['Agent Vocal IA', 'Make.com', 'Notion CRM', 'Tally', 'OpenAI', 'Webhooks'],
      nonTechnical: {
        problem:
          'Les professionnels de terrain comme les élagueurs passent leurs journées sur chantier sans pouvoir répondre au téléphone, entraînant des opportunités manquées, des devis tardifs et des relances oubliées.',
        value:
          'Déploiement d’un hub opérationnel complet combinant un standardiste vocal IA, un CRM Notion sur mesure avec suivi des coûts et du sentiment par appel, une génération instantanée de devis via Tally et des relances automatisées.',
        outcome:
          'Testé en conditions réelles lors d’un pilote client : capture des appels entrants, création automatique de résumés structurés avec analyse de sentiment, et suppression des tâches administratives en fin de journée.',
      },
      technical: {
        architecture:
          '7 scénarios Make.com interconnectés orchestrant les webhooks vocaux entrants, l’analyse post-appel via OpenAI, les formulaires Tally, des Data Stores internes et un CRM Notion multi-vues.',
        logic: [
          'Les appels entrants sont routés dynamiquement entre les parcours particuliers (B2C) et entreprises (B2B) (scénarios `client` & `entreprise`) puis enregistrés dans le CRM Notion.',
          'Le scénario `outcome` transmet les données de fin d’appel à OpenAI pour générer un résumé concis, classifier le sentiment (Positif/Neutre) et enregistrer la durée, le statut de raccrochage et le coût exact.',
          'Les demandes de devis soumises via Tally déclenchent `BDD contact ajout` et `devis generation` pour mettre à jour la base contacts et générer automatiquement le devis.',
          'Un scénario planifié `relance` interroge les Data Stores Make.com afin de déclencher les suivis au bon moment sans perdre aucun prospect.',
        ],
        challenges:
          'Synchroniser l’état des données entre 7 scénarios indépendants (accusés de réception, routage B2B/B2C, génération de devis et relances) sans créer de doublons dans le CRM.',
      },
    },
    {
      slug: 'crowdstrike-antivirus-migration',
      category: 'Sécurité des Postes & Automatisation',
      title: 'Migration de Parc vers CrowdStrike Falcon',
      tagline:
        'Migration automatisée de centaines de postes internes et consultants distants de Trend Micro Apex One vers CrowdStrike Falcon.',
      tags: ['PowerShell', 'CrowdStrike Falcon', 'OCS Inventory', 'SFTP / SSH', 'GLPI'],
      nonTechnical: {
        problem:
          'L’entreprise devait remplacer son antivirus historique (Trend Micro Apex One) sur des centaines de postes internes et de laptops consultants hors domaine, sans interrompre l’activité ni créer de faille de sécurité.',
        value:
          'Cartographie complète du parc via GLPI et Excel, puis mise en place de deux chaînes de déploiement automatisées couvrant aussi bien les collaborateurs sur réseau que les consultants isolés.',
        outcome:
          'Transition réussie de 100 % du parc informatique vers CrowdStrike Falcon, avec une visibilité centralisée des menaces dans le cloud.',
      },
      technical: {
        architecture:
          'Double chaîne d’automatisation PowerShell : déploiement silencieux par paquets via OCS Inventory pour les postes en domaine, et pipeline SSH/SFTP + Tâche Planifiée via TeamViewer pour les postes consultants hors domaine.',
        logic: [
          'Audit complet du parc via exports GLPI pour segmenter les postes internes intégrés au domaine et les postes consultants isolés.',
          'Voie interne : vérification des clés de registre Trend Micro en PowerShell, désinstallation silencieuse (V1ESUninstallTool), installation CrowdStrike avec CID & Grouping Tags, journalisation et redémarrage planifié à 22h00.',
          'Voie consultants : provisioning automatique de clés SSH, téléchargement batch des installeurs depuis un serveur SFTP et création d’une Tâche Planifiée exécutée sous compte SYSTEM.',
          'Suivi des logs et des tableaux de bord CrowdStrike pour corriger les cas particuliers et garantir une couverture à 100 %.',
        ],
        challenges:
          'Gérer des postes consultants hors domaine aux droits restreints et configurations hétérogènes — résolu par la récupération SFTP automatisée et l’exécution sous NT AUTHORITY\\SYSTEM.',
      },
    },
    {
      slug: 'windows-11-readiness-audit',
      category: 'Infrastructure & Analytique',
      title: 'Audit de Compatibilité Windows 11 & Dashboard',
      tagline:
        'Script d’audit PowerShell déployé par GPO et tableau de bord HTML interactif pour évaluer la compatibilité matérielle du parc Windows 10.',
      tags: ['PowerShell', 'Active Directory', 'GPO', 'Dashboard HTML', 'Windows 11'],
      nonTechnical: {
        problem:
          'Avec la fin de support de Windows 10 en 2025, la DSI avait besoin d’une vision fiable des postes éligibles à Windows 11 et de ceux nécessitant un renouvellement matériel ou un réglage BIOS.',
        value:
          'Développement d’un audit automatisé exécuté silencieusement au démarrage, consolidant les résultats dans un dashboard interactif avec graphiques, filtres et exports Excel/CSV.',
        outcome:
          'L’audit a révélé qu’environ 60 % du parc était immédiatement compatible sans modification, fournissant une base fiable pour planifier la migration et le budget matériel.',
      },
      technical: {
        architecture:
          'Script PowerShell sur mesure (HardwareReadiness_v2.ps1) déployé via GPO Active Directory, écrivant des résultats JSON structurés dans les objets ordinateurs AD pour alimenter un rapport HTML interactif.',
        logic: [
          'Déploiement global du script d’audit au démarrage via une stratégie de groupe Active Directory (CPT-Windows 11 audit).',
          'Vérification des prérequis Microsoft par poste : statut TPM 2.0, compatibilité CPU, Secure Boot, RAM (≥ 4 Go) et espace disque libre (≥ 64 Go).',
          'Agrégation des résultats JSON depuis les attributs ordinateurs Active Directory via Get-ADComputer.',
          'Génération d’un tableau de bord HTML interactif avec graphiques en anneau (Éligible vs Non éligible, répartition par cause d’échec) et tableau filtrable/exportable.',
        ],
        challenges:
          'Distinguer précisément les machines matériellement incompatibles de celles nécessitant simplement une activation BIOS (TPM/Secure Boot) ou un nettoyage disque.',
      },
    },
    {
      slug: 'outbound-lead-gen-email-engine',
      category: 'Growth & Systèmes Outbound',
      title: 'Moteur Automatisé de Lead Generation B2B & Cold Emailing',
      tagline:
        'Pipeline de prospection outbound de bout en bout combinant Apollo, Apify, MillionVerifier, une infrastructure multi-boîtes OVH et Instantly.ai.',
      tags: ['Apollo.io', 'Apify', 'MillionVerifier', 'Instantly.ai', 'OVH / DNS', 'Prospection B2B'],
      nonTechnical: {
        problem:
          'Contacter des dirigeants de PME à grande échelle sans tomber en spam exige des données propres, une réputation de domaine maîtrisée et des séquences de relance structurées.',
        value:
          'Mise en place complète d’une machine outbound réplicable : sourcing de leads qualifiés, vérification de délivrabilité, warm-up de domaines dédiés et campagnes automatisées.',
        outcome:
          'Création d’un canal d’acquisition scalable préservant la réputation d’expéditeur, réduisant les bounces au minimum et générant des rendez-vous qualifiés pour des démos d’agents vocaux IA.',
      },
      technical: {
        architecture:
          'Stack outbound en 4 étapes : Sourcing (Apollo + scrapers Apify) → Nettoyage (MillionVerifier) → Infrastructure d’envoi (domaines secondaires & boîtes OVH) → Séquençage (Instantly.ai).',
        logic: [
          'Construction de listes B2B ciblées en combinant les filtres Apollo avec des scrapers Apify sur mesure pour identifier les décideurs locaux.',
          'Passage systématique de chaque fichier dans MillionVerifier pour écarter les adresses invalides et catch-all avant envoi, maintenant un taux de bounce minimal.',
          'Provisioning de boîtes dédiées sur OVH avec authentification DNS complète (SPF, DKIM, DMARC) pour isoler et protéger le domaine principal.',
          'Connexion à Instantly.ai pour le warm-up automatisé, la rotation du volume d’envoi multi-boîtes et l’exécution de séquences personnalisées en plusieurs étapes.',
        ],
        challenges:
          'Concilier volume de prospection et règles strictes de délivrabilité e-mail — résolu par la répartition des envois sur plusieurs boîtes OVH préchauffées et la vérification systématique en amont.',
      },
    },
  ],
};

export const getProjects = (lang = 'en') =>
  projectsByLang[lang] || projectsByLang.en;

export const projects = projectsByLang.en;