export const projects = [
  {
    slug: 'multilingual-restaurant-voice-agent',
    category: 'AI Architecture & Full-Stack',
    title: 'Multilingual AI Voice Ordering System for Restaurants',
    tagline:
      'A duplicable, multi-language AI voice architecture (French, English, Hebrew) that takes phone orders, calculates totals, and outputs structured JSON in minutes.',
    tags: ['Retell AI', 'Twilio', 'FastAPI (Python)', 'Supabase', 'Airtable', 'Railway'],
    nonTechnical: {
      problem:
        'Restaurants miss high-intent takeout and delivery orders during rush hours, and building a custom voice bot from scratch for every new location is too slow and expensive to scale.',
      value:
        'Designed a reusable, multi-tenant voice ordering architecture where new restaurants can be onboarded in minutes via Airtable—complete with automatic language detection, order confirmation, and ~€235–€455/mo unit-cost modeling for 3,000 call minutes.',
      outcome:
        'Delivered a scalable Phase 1 system ready for pilot deployment, capable of handling concurrent calls and outputting POS-ready JSON, WhatsApp, or SMS orders.',
    },
    technical: {
      architecture:
        'Decoupled 5-layer stack: Twilio (telephony) → Retell AI (speech-to-speech & dialogue) → FastAPI on Railway (business logic & cart math) → PostgreSQL/Supabase (orders, call logs & analytics) + Airtable (no-code restaurant & menu config).',
      logic: [
        'Inbound call hits Twilio and routes to a Retell AI voice agent that greets the caller and detects the language (French, English, or Hebrew).',
        'FastAPI backend loads the restaurant menu and rules configured in Airtable, validates items, handles order modifications, and calculates accurate cart totals.',
        'Once confirmed verbally, the backend persists the order and call metrics (duration, order count, estimated revenue) in Supabase PostgreSQL.',
        'Transmits the confirmed order via structured JSON (for future POS integration), WhatsApp, or SMS.',
      ],
      challenges:
        'Separating business logic from the voice layer so onboarding a new restaurant requires zero code changes—only adding a record in Airtable, linking a Twilio number, and spinning up the agent.',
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

