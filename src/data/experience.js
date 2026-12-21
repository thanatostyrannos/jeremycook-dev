// Work history, skills, certifications and education. Source: the resume Jeremy sends to employers
// (Cook_Jeremy_Resume_Dashboards_Automation.docx, Dec 21, 2026). Keep this file in step with it.
// Left out on purpose for a public page: phone number, home city, GS grade and series, and
// certification member and verification numbers.
// A bullet written "Lead: text" shows its lead in bold.

export const summary =
  "Software developer and technical lead who builds operational dashboards, automates workflows, and migrates and modernizes applications. At DMDC, builds Kibana dashboards and the Integrated Operations Dashboard (IOD) over Elastic data from more than 150 applications, sets data and ingest standards across 210 production applications, and runs Elastic ML anomaly detection whose output automatically opens ServiceNow incident tickets. At Puget Sound Naval Shipyard, carried out extensive application and dashboard migrations and rewrote a Navy access-control and personnel-security application adopted across naval shipyards, leading its Agile team from discovery to first release in six months. Uses no-code and low-code tools and generative AI, including GenAI.mil and a Google Vertex AI agent built in its visual designer. Earlier built a business intelligence database and executive reporting for a CIO and CEO. Combines Java, C#, JavaScript and SQL/PL/SQL development and PowerShell, Bash, SSIS and CI/CD automation with production operations, disaster recovery and DoD RMF experience.";

export const selectedWork = [
  "DMDC Integrated Operations Dashboard: Built Kibana dashboards and the IOD using Elastic logs, metrics and events from more than 150 applications; set data and ingest standards across 210 production applications.",
  "Alert-to-incident automation: Elastic ML anomaly detection output feeds alerting and automatically opens ServiceNow ITIL incident tickets.",
  "PSNS application and dashboard migrations: Carried out extensive migrations of shipyard applications and dashboards; rewrote the Navy access-control application adopted across naval shipyards and led its Agile team to first release in six months.",
  "Generative AI and low-code: Use large language models through GenAI.mil, the DoD enterprise generative AI platform; designed and deployed a Google Vertex AI agent in its visual, low-code designer to assist Elastic cluster troubleshooting.",
  "Business intelligence reporting: Built a business intelligence database and executive reporting for the CIO and CEO of US Dermatology, with SSIS automation.",
];

export const experience = [
  {
    title: "IT Specialist (Application Software)",
    role: "Technical Lead – Observability, DR & Availability",
    org: "Defense Manpower Data Center (DMDC), Defense Human Resources Activity (DHRA), Department of Defense",
    place: "Bremerton, WA",
    start: "2020-05",
    end: null,
    summary: "Build Kibana dashboards and the Integrated Operations Dashboard, automate alert-to-incident workflows, and lead the enterprise observability platform across 210 production applications.",
    bullets: [
      "Dashboard and observability development: Own the Elastic platform collecting logs, metrics and events from more than 150 applications; build Kibana dashboards, the Integrated Operations Dashboard (IOD) and alerting rules; set data and ingest standards for all 210 applications and their production-like environments.",
      "Machine learning and workflow automation: Built and direct dozens of Elastic ML anomaly detection jobs, with more than two years of continuous ownership, using log rate analysis, log pattern analysis and change point detection. ML output feeds alerting and automatically opens ServiceNow ITIL incident tickets. Wrote standards for choosing ML versus static thresholds, tuning and noise reduction.",
      "Multi-cloud migration and modernization: Led cross-functional observability teams during the organization-wide AWS and Oracle Cloud migration using Dynatrace and Elastic; modernized multi-cloud DR with automated failover and recovery testing; used GitLab and GitHub CI/CD. Manage platform architecture and lifecycle from intake through sustainment, change management, risk and issue escalation, and vendor management.",
      "Database migration: Supported the migration to Oracle Cloud using Oracle Zero Downtime Migration and GoldenGate.",
      "Product and contract leadership: Agile product owner for the observability, dashboard and ingest, and DR teams under a large managed services contract. Lead PI planning, write and validate requirements, accept or reject contractor deliverables, and write formal contractor performance assessments (CPARS).",
      "Enterprise technical authority: Sole authority for observability policy, standards, architecture, tool selection, and monitoring and alerting decisions across every application, server, database and service in the organization: 210 production applications plus the same number in production-like environments, with business-hours SLAs.",
      "Generative AI and low-code: Use large language models through GenAI.mil, the DoD enterprise generative AI platform. Designed and deployed a Google Vertex AI agent in its visual, low-code designer to assist Elastic cluster troubleshooting. Grounded it in exported configuration and runbooks without direct cluster connectivity, in line with current authorization boundaries.",
      "Complex troubleshooting: Root-caused Elasticsearch snapshot retention failures against OCI Object Storage to AWS SDK v2 checksum headers rejected by the OCI S3 Compatibility API during bulk delete. Pursued a fix through an Oracle Service Request and a proposed upstream Elasticsearch setting.",
      "Disaster recovery and replication: Run the IT Service Continuity Management (ITSCM) disaster recovery program for Oracle Exadata in Oracle Cloud Infrastructure, supporting 99.9% availability and 24/7/365 operations with Oracle Data Guard local and cross-region standby databases in a separate availability domain and remote region.",
      "Recovery planning and audit: Designed the Information System Contingency Plan (ISCP) template; run annual DR reviews and exercises for every mission-essential application, audit backup and restore, and led the revision and redesign of ITSCM recovery planning data collection.",
      "Security and privacy: As application owner, kept the platform RMF-accredited on NIPRNet for five years through STIG checklists, vulnerability remediation, ATO documentation and cybersecurity office coordination. Author log and data retention policies with Privacy and Records Management, approved by senior leadership; apply privacy by design to data collection.",
      "Budget, licensing and capacity: Solely develop the program annual budget, subject to senior leadership approval; estimate Elastic subscription costs; manage license entitlements, renewals, true-ups, total cost of ownership, retention-driven storage cost, and capacity planning.",
      "Leadership and partners: Advise senior leadership through written IT policy recommendations and metrics and performance measures. Coordinate with DISA and partner agencies, including the VA, on systems with multi-agency effect.",
    ],
    tags: ["Kibana", "Elastic Stack", "Elastic ML", "ServiceNow", "GenAI.mil", "Vertex AI", "AWS", "Oracle Cloud", "RMF"],
  },
  {
    title: "IT Specialist (Application Software)",
    role: "Lead Software Developer",
    org: "Puget Sound Naval Shipyard & Intermediate Maintenance Facility (PSNS & IMF), IT and Cyber Security Office, Department of the Navy",
    place: "Bremerton, WA",
    start: "2017-10",
    end: "2020-05",
    summary: "Migrated shipyard applications and dashboards and rewrote the access control application NAVSEA adopted across naval shipyards, data layer to front end.",
    bullets: [
      "Application and dashboard migration: Carried out extensive migrations of shipyard applications and dashboards.",
      "Application modernization: Rewrote the access control and personnel security application; NAVSEA adopted it across naval shipyards. Integrated COTS access control systems with secure authentication and authorization and worked with stakeholders across multiple Navy installations through user acceptance testing.",
      "Agile delivery: Led an Agile team to a first release in six months with weekly increments and grew the product over 18 months; ran user story sessions and maintained the digital products end to end.",
      "Data and front end: Designed and developed SQL Server and Oracle data layers, SQL queries and optimization, PL/SQL stored procedures and a custom query builder; performed data modeling and front-end development in Java and C#.",
      "Lifecycle and quality: Managed the software lifecycle, provided technical leadership on code quality and DoD standards, and diagnosed production defects.",
      "Security assessment: Performed Application Security and Development (ASD) STIG reviews and fixes to meet DoD Information Assurance requirements.",
    ],
    tags: ["Java", "C#", "Front end", "Oracle", "SQL Server", "PL/SQL", "Agile", "ASD STIG"],
  },
  {
    title: "Senior Software Developer (Java Developer)",
    org: "Opalsoft / Phacil / Volt / Productive Data Solutions, Inc. (Navy contract; contract holder changed)",
    place: "Keyport, WA",
    start: "2014-10",
    end: "2017-10",
    summary: "Built a Navy Oracle and SQL Server application in Java, JavaScript and SQL, with JSP, AJAX, jQuery, HTML and CSS front ends.",
    bullets: [
      "Developed an Oracle and SQL Server application in Java, JavaScript and SQL, including a service-oriented, multi-role check-in and check-out system.",
      "Built N-tier features with JSPs, controllers and models using Spring and Hibernate/HQL over Oracle SQL; developed an ASM application using JSP, AJAX, jQuery, HTML and CSS in Eclipse.",
      "Refactored the application for browser standards, including Internet Explorer 10+ compliance; automated developer environment setup; wrote design, requirements and use case documents; debugged and tested code; participated in Agile ceremonies.",
    ],
    tags: ["Java", "Spring", "Hibernate", "JSP", "jQuery", "HTML/CSS", "Oracle"],
  },
  {
    title: "Senior Network Engineer",
    org: "DKB Innovative, managed services provider",
    place: "Dallas, TX",
    start: "2013-04",
    end: "2014-10",
    summary: "Primary network engineer and SQL Server DBA for managed enterprise clients.",
    bullets: [
      "Primary network engineer for multiple enterprise clients; Level 3 troubleshooting of servers, VoIP, switches, routers and firewalls.",
      "SQL Server DBA for 30 managed client accounts on physical and virtual servers, including installs, patching, upgrades, backup and restore, and off-site replication.",
      "Ran penetration tests and wrote findings reports; automated network administration with PowerShell. Managed client accounts, quarterly executive reports and reviews, change budgets, hardware lease cycles and software license tracking.",
    ],
    tags: ["Networking", "VoIP", "SQL Server", "PowerShell", "Penetration testing"],
  },
  {
    title: "Director of IT",
    org: "Hawaii Pathologists' Laboratory",
    place: "Honolulu, HI",
    start: "2013-01",
    end: "2013-04",
    summary: "Led IT for a clinical laboratory: HIPAA and HITECH security documentation, network design and backup.",
    bullets: [
      "Wrote HIPAA and HITECH security documentation for technical, administrative and physical safeguards protecting health information. Designed a fault-tolerant network, including the genomics lab network, and owned its budget; implemented off-island backup.",
    ],
    tags: ["HIPAA", "Network design", "Backup"],
  },
  {
    title: "Senior Systems Engineer",
    org: "US Dermatology",
    place: "Arlington, TX",
    start: "2012-06",
    end: "2012-12",
    summary: "Built executive reporting, data automation and self-service applications.",
    bullets: [
      "Built a business intelligence database and executive reporting for the CIO and CEO; automated data work with SSIS. Installed VMware virtualization, standardized VLANs, and built self-service applications in C#, ASP.NET and SQL.",
    ],
    tags: ["C#", "ASP.NET", "SQL", "SSIS", "Reporting", "VMware"],
  },
  {
    title: "IT Manager",
    org: "Estill Medical Technologies",
    place: "Dallas, TX",
    start: "2011-09",
    end: "2012-06",
    summary: "Ran all IT for a medical device company.",
    bullets: [
      "Ran all IT, including SQL Server; wrote backup, business continuity and disaster recovery plans; used SCCM for inventory, software distribution and imaging; managed hardware lifecycle.",
    ],
    tags: ["IT management", "SQL Server", "SCCM"],
  },
];

export const earlierCareer = {
  title: "Earlier Career",
  subtitle: "U.S. Navy, helpdesk and IT support",
  years: "2002 – 2011",
  bullets: [
    "About five years in helpdesk support, later managing a helpdesk team, supervising staff and conducting hiring interviews.",
    "IT Technician, Tech Systems (2005): Supported Lockheed Martin in Fort Worth, TX with installs, backups and data recovery using Ontrack.",
    "Road Service Coordinator, FFE Transportation (2005 – 2006): Coordinated road service using AS/400 systems.",
    "Electronics Technician (E-3), U.S. Navy (2002 – 2004): Maintained the navigation subsystem on an Ohio-class submarine at Bangor, WA; received awards for excellent service.",
  ],
};

export const independentWork = [
  {
    title: "Owner and Developer, opscontinuum (self-employed)",
    subtitle: "IT service continuity (ITSCM) method and products",
    years: "2023 – Present",
    bullets: [
      "Built AI agents that perform the first review of disaster recovery and continuity plans.",
      "Published the ITSCM method in the public itscm-skills repository; building ci-observe, a read-only service continuity observability product, and es-doctor, an Elasticsearch diagnostics tool.",
      "Built picoagent, an agent runtime with a plugin architecture that bounds tools and credentials, with about 1,350 automated tests; about three years of hands-on work with LLMs and the Model Context Protocol.",
      "Delivers applications and Cloudflare Workers through GitLab CI, GitHub Actions, Argo CD and Argo Rollouts; provisions OCI with Terraform and Ansible.",
      "Designing a DevSecOps Gateway, a multi-model AI gateway whose guardrail pipeline scans AI-generated code with Semgrep, Bandit and Trivy and uses a bounded self-correction loop; researching agent guardrail bypass detection and containment.",
      "Designing a program-isolated context layer for remediation agents aligned to DoD authorization boundaries, CUI handling and NIST SP 800-53 Rev. 5 controls.",
    ],
  },
  {
    title: "Lab Engineer, Personal Infrastructure and AI Lab (self-directed, unpaid)",
    subtitle: "About 20 hours per week",
    years: "01/2011 – Present",
    bullets: [
      "Rebuilt in 2026 around GitOps with Git, Helm, Flux and Argo CD; added OpenTelemetry, including Operator auto-instrumentation across language stacks, feeding Elasticsearch, Prometheus, Loki and Tempo.",
      "Runs a multi-node VMware vSphere cluster, Harvester HCI with Kubernetes, Active Directory, Oracle Database, MinIO and Elasticsearch, plus a personal OCI tenancy built with Terraform and Ansible.",
      "Built a site-to-site VPN through an OCI Dynamic Routing Gateway with zero trust default-deny rules; segmented lab, personal, smart-device and wireless networks into VLANs behind load balancers and firewalls.",
      "Runs a local LLM inference stack using PyTorch on ROCm for agent and multi-agent orchestration work.",
    ],
  },
];

export const certifications = [
  { name: "Certified Secure Software Lifecycle Professional (CSSLP)", issuer: "(ISC)²", status: "Active" },
  { name: "CompTIA Network+", issuer: "CompTIA", status: "Earned 06/2005; lifetime certification" },
];

export const education = [
  { name: "Grayson County Community College", detail: "General Studies, 2013" },
];

export const skills = [
  { group: "Dashboards and reporting", items: ["Kibana dashboards", "Integrated Operations Dashboard (IOD)", "Elastic Stack", "Elastic ML anomaly detection", "Dynatrace", "OpenTelemetry", "Prometheus", "Loki", "Tempo", "Business intelligence and executive reporting", "Metrics and performance measures", "SQL query writing and optimization", "Data modeling"] },
  { group: "Workflow automation and integration", items: ["PowerShell and Bash scripting", "SSIS", "ServiceNow integration", "Automated alert-to-incident workflows", "Ansible", "Terraform", "GitLab CI/CD", "GitHub Actions", "Automated developer environment setup"] },
  { group: "No-code, low-code and generative AI", items: ["GenAI.mil", "Google Vertex AI agent designer (visual, low-code)", "Microsoft Power Automate (working familiarity)", "Large language models", "AI agents", "Model Context Protocol", "Local LLM inference"] },
  { group: "Application development", items: ["Java", "C#", "C++", "JavaScript", "Node.js", "Python", "PHP", "SQL", "PL/SQL", "JSP", "JSF", "ASP.NET", "Spring", "Hibernate/HQL", "AngularJS", "jQuery", "AJAX", "HTML/CSS", "Service-oriented architecture", "Self-service applications"] },
  { group: "Migration and data platforms", items: ["Application and dashboard migration", "AWS and Oracle Cloud migration", "Oracle Zero Downtime Migration", "GoldenGate", "Oracle Database/Exadata", "SQL Server", "SSIS", "Oracle Data Guard"] },
  { group: "Cloud and delivery", items: ["Oracle Cloud Infrastructure", "AWS", "Kubernetes", "Docker", "Terraform", "Ansible", "GitLab CI/CD", "GitHub Actions", "Jenkins", "Bamboo", "Helm", "Flux", "Argo CD", "Argo Rollouts", "VMware vSphere", "Harvester HCI"] },
  { group: "Security and continuity", items: ["RMF", "ATO documentation", "STIG/ASD STIG", "NIST/FISMA", "NIST SP 800-53 Rev. 5", "CUI handling", "Secure authentication and authorization", "Privacy by design", "ITSCM", "Backup and restore", "Automated failover"] },
  { group: "Infrastructure and networking", items: ["Windows Server", "Red Hat", "Ubuntu", "Routers", "Switches", "Firewalls", "VLANs", "TCP/IP", "DNS/DHCP", "VPN", "Load balancers", "Active Directory", "SCCM"] },
  { group: "Leadership and delivery", items: ["Agile/Scrum", "PI planning", "Product ownership", "User stories and requirements", "User acceptance testing", "Contractor oversight", "Budgets and TCO", "Capacity planning", "ITIL", "Stakeholder coordination"] },
];

/** Split "Lead: text" into { lead, text }. */
export function splitLead(b) {
  const m = /^([A-Z][^:.]{2,60}): (.+)$/s.exec(b);
  return m ? { lead: m[1], text: m[2] } : { lead: null, text: b };
}
