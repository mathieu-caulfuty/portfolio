export const projects = [
  {
    slug: 'multilingual-restaurant-voice-agent',
    // Keep your existing slug here!
    category: "AI Voice & Multi-Tenant Automation",
    title: "Multilingual AI Voice Ordering Platform",
    tagline:
      "A repeatable, multi-tenant voice ordering system supporting French, English, and Hebrew—managed entirely by non-technical operators from Airtable.",
    githubUrl:
      "https://github.com/mathieu-caulfuty/multilingual-voice-ai-architecture",
    tags: [
      "Retell AI",
      "FastAPI",
      "Claude API",
      "Supabase",
      "Airtable",
      "Twilio",
      "Railway",
    ],
    nonTechnical: {
      problem:
        "Busy restaurants lose orders during peak hours and struggle to serve callers across multiple languages, while onboarding each new venue's menu, modifiers, and hours manually is too slow to scale.",
      value:
        "Built a repeatable platform where non-technical teams manage everything from Airtable—uploading a raw PDF menu, setting opening hours and payment rules, and deploying a multilingual phone ordering agent (FR/EN/HE) in minutes.",
      outcome:
        "Automated end-to-end onboarding—parsing 100+ menu items and 380+ modifiers from a single PDF with a 95/100 automated QA score—while handling real-time orders, prep-time checks, and SMS payment links 24/7.",
    },
    technical: {
      architecture:
        "A Retell AI Dispatcher routes inbound Twilio calls to dedicated FR, EN, and HE ordering agents backed by a modular FastAPI backend on Railway, an 8-table PostgreSQL database on Supabase, an Anthropic Claude PDF-ingestion pipeline, and a 7-table Airtable Operations Hub connected via 4 authenticated webhooks.",
      logic: [
        "Zero-Code Multi-Tenant Ops: Operators trigger venue provisioning (create_base), config/menu sync (synchro), PDF ingestion (import_menu), and daily KPI reporting (stats_daily) directly from Airtable via x-admin-secret webhooks with live synced/error write-back.",
        "Claude PDF Menu Ingestion & QA: Uploading a raw PDF menu triggers FastAPI to chunk and parse categories, items, prices, and options via the Anthropic Claude API into Supabase, returning an automated 0–100 QA score and item/option counts.",
        "Context-Optimized Voice Routing: The Dispatcher hands off to a language-specific agent that calls start_call_session and load_restaurant_context to fetch hours, payment rules, and categories only—keeping voice latency low.",
        "14-Tool Deterministic Order State Machine: Calls search_menu_item (matching via short_spoken_name and recognition_hints) to resolve strict item codes, validates options with get_item_options, checks prep times against per-day hours via check_pickup_time, and filters payment options by pickup vs. delivery before finalize_order.",
      ],
      challenges:
        "Preventing LLM hallucinations on large menus and handling speech-to-text pronunciation errors across three languages. Solved by enforcing strict backend item codes, separating category browsing from targeted item search, and adding an automated QA scoring step to verify every PDF menu import before going live.",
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
];

