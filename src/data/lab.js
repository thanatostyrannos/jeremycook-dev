// Test network (hybrid cloud) and networking content for the home page.
// Facts here come only from what Jeremy has described. Anything still to be filled in is listed
// under `toAdd`, which the page shows as a visible placeholder, never as a made-up value.

export const labIntro =
  'A hybrid-cloud test network that I stand up and tear down often. It runs in my home and in an Oracle Cloud tenancy, joined by a site-to-site VPN, and it is where I try things before I would recommend them at work. Click any part of the map.';

// Positions are percentages of the map box (x from the left, y from the top).
export const nodes = [
  {
    id: 'users', label: 'Users', kind: 'users', x: 14, y: 6,
    body: 'Everyone who visits this site or plays Moreck Chronicles. Users always come in through Cloudflare, never straight to the home network or the cloud tenancy.',
    tags: ['Always via Cloudflare'],
  },
  {
    id: 'cloudflare', label: 'Cloudflare edge', kind: 'cloud', x: 14, y: 20,
    body: 'The front door for every user: all user traffic goes through Cloudflare first. It serves this site, its DNS and its Workers. Pages are static files served from the edge; a Worker handles the contact form and the live status checks shown below. The edge also talks directly to the Oracle Cloud tenancy.',
    tags: ['Workers', 'DNS', 'TLS'],
  },
  {
    id: 'oci', label: 'Oracle Cloud tenancy', kind: 'cloud', x: 86, y: 20,
    body: 'A personal Oracle Cloud Infrastructure tenancy for testing. Resources are provisioned with Terraform and configured with Ansible. It connects to the home network over a site-to-site VPN through an OCI Dynamic Routing Gateway and to the Cloudflare edge.',
    tags: ['OCI', 'Terraform', 'Ansible'],
  },
  {
    id: 'edge', label: 'Edge firewall and router', kind: 'core', x: 50, y: 38,
    body: 'The boundary between the home network, the internet and the cloud tenancy. Rules between networks are default-deny, and the site-to-site VPN to Oracle Cloud terminates here.',
    tags: ['Firewall', 'Default deny', 'Site-to-site VPN'],
    toAdd: ['Firewall and router model'],
  },
  {
    id: 'vlan-lab', label: 'Lab VLAN', kind: 'segment', x: 14, y: 60,
    body: 'Where the servers, clusters and test workloads live, kept apart from everything personal.',
    tags: ['VLAN', 'Zero trust'],
  },
  {
    id: 'vlan-personal', label: 'Personal VLAN', kind: 'segment', x: 32, y: 60,
    body: 'Everyday household devices, on their own segment behind the firewall.',
    tags: ['VLAN'],
  },
  {
    id: 'vlan-voip', label: 'VoIP VLAN', kind: 'segment', x: 50, y: 60,
    body: 'Voice traffic on its own VLAN, with quality of service so calls get priority.',
    tags: ['VLAN', 'VoIP', 'QoS'],
  },
  {
    id: 'vlan-iot', label: 'Smart devices VLAN', kind: 'segment', x: 68, y: 60,
    body: 'Smart-home devices isolated from the lab and personal networks.',
    tags: ['VLAN', 'Isolation'],
  },
  {
    id: 'wifi', label: 'Wireless', kind: 'segment', x: 86, y: 60,
    body: 'Wi-Fi access points on their own network, part of the home network written as code.',
    tags: ['Wi-Fi', 'Config as code'],
    toAdd: ['Access point model and count'],
  },
  {
    id: 'vsphere', label: 'VMware vSphere cluster', kind: 'host', x: 8, y: 84,
    body: 'A multi-node vSphere cluster for virtual machines.',
    tags: ['vSphere'],
    toAdd: ['Host count and hardware'],
  },
  {
    id: 'harvester', label: 'Harvester cluster', kind: 'host', x: 25, y: 84,
    body: 'Harvester hyperconverged Kubernetes on a Minisforum MS-01, running game servers and test workloads.',
    tags: ['Harvester', 'Kubernetes', 'MS-01'],
  },
  {
    id: 'services', label: 'Directory and data', kind: 'host', x: 42, y: 84,
    body: 'Active Directory, Oracle Database and MinIO object storage for the services and tests that need them.',
    tags: ['Active Directory', 'Oracle', 'MinIO'],
  },
  {
    id: 'elastic', label: 'Elastic', kind: 'host', x: 59, y: 84,
    body: 'An Elastic Stack for logs, metrics and experiments, the same family of tools I run at enterprise scale.',
    tags: ['Elasticsearch', 'Observability'],
  },
  {
    id: 'gitops', label: 'GitOps', kind: 'host', x: 76, y: 84,
    body: 'The lab was rebuilt around GitOps with Flux and Argo CD, so any environment can be torn down and stood back up from code.',
    tags: ['Flux', 'Argo CD', 'Git'],
  },
  {
    id: 'llm', label: 'Local LLM workstation', kind: 'host', x: 92, y: 84,
    body: 'A Windows workstation with an AMD Radeon RX 7900 XT that runs a local LLM inference stack for my AI tooling.',
    tags: ['AMD GPU', 'Local LLMs'],
  },
];

// Pairs of node ids. A third value labels the link.
export const links = [
  ['users', 'cloudflare', 'always via Cloudflare'],
  ['cloudflare', 'edge', 'internet'],
  ['edge', 'oci', 'site-to-site VPN'],
  ['cloudflare', 'oci'],
  ['edge', 'vlan-lab'],
  ['edge', 'vlan-personal'],
  ['edge', 'vlan-voip'],
  ['edge', 'vlan-iot'],
  ['edge', 'wifi'],
  ['vlan-lab', 'vsphere'],
  ['vlan-lab', 'harvester'],
  ['vlan-lab', 'services'],
  ['vlan-lab', 'elastic'],
  ['vlan-lab', 'gitops'],
  ['vlan-lab', 'llm'],
];

export const networkingIntro =
  'I work from layer 3 up: routing, segmentation, transport policy, encryption and the applications on top. Earlier in my career I worked hands-on with routers, switches and firewalls for managed-service clients, and that carries through to how this site is served.';

// OSI layers, top first. `focus: true` marks the layers this section is about.
export const layers = [
  {
    n: 7, name: 'Application', focus: true,
    points: [
      'Users always come in through Cloudflare. Workers serve this site and its small APIs, with rate limiting and a bot check on the contact form.',
      'Logs, metrics and events from more than 150 applications collected into one Elastic observability platform at work.',
    ],
    toAdd: 'A write-up on the Moreck Chronicles service layer on Workers',
  },
  {
    n: 6, name: 'Presentation', focus: true,
    points: ['TLS for everything this site serves, with strict transport security and a strict content security policy.'],
  },
  {
    n: 5, name: 'Session', focus: true,
    points: ['Moreck Chronicles sessions are not tied to one server: its services keep game state and entity positions in a shared backend cache, so they carry across instances.'],
  },
  {
    n: 4, name: 'Transport', focus: true,
    points: [
      'Moreck Chronicles splits traffic by protocol: HTTPS requests go to Cloudflare Workers, and real-time layer 4 traffic goes to microservices on serverless Kubernetes.',
      'Default-deny rules between every network, with firewalls and load balancers in front of lab services.',
      'Penetration tests and findings reports for managed-service clients.',
    ],
  },
  {
    n: 3, name: 'Network', focus: true,
    points: [
      'Separate VLANs for lab, personal, VoIP, smart-device and wireless traffic, routed only through the firewall.',
      'Quality of service on the VoIP VLAN so voice traffic gets priority.',
      'A site-to-site VPN that joins the home network to Oracle Cloud.',
      'Earlier in my career: a fault-tolerant network design for a clinical laboratory, and Level 3 troubleshooting of switches, routers, firewalls and VoIP for managed enterprise clients.',
    ],
    toAdd: 'Routing and addressing write-up for the test network',
  },
  { n: 2, name: 'Data link', focus: false, points: [] },
  { n: 1, name: 'Physical', focus: false, points: [] },
];
