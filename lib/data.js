// Central content source for the DataForta website.
// Drives the solutions overview, individual solution pages, partners and nav.

export const site = {
  name: "DataForta",
  tagline: "Fortifying your digital frontier",
  motto: "Build. Secure. Scale.",
  description:
    "DataForta is a Ghana-based technology company delivering enterprise cybersecurity, satellite services, secure cloud and business process outsourcing across Africa and beyond.",
  address: {
    line1: "13 Hagbaa Bu Street",
    line2: "Haatso, Accra — Ghana",
  },
  phone: "0302753228",
  phoneIntl: "+233302753228",
  email: {
    info: "info@dataforta.com",
    support: "support@dataforta.com",
  },
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Solutions", href: "/solutions" },
  { label: "Partners", href: "/partners" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

// Compact inline SVG icon set (stroke-based, inherits currentColor).
export const icons = {
  satellite:
    "M4 13a9 9 0 0 1 9 9M4 18a4 4 0 0 1 4 4M6.7 6.7l3.6 3.6M13.6 3.4l7 7-3.5 3.5-7-7zM10.3 10.3l-4.6 4.6a2 2 0 0 0 0 2.8l.9.9a2 2 0 0 0 2.8 0l4.6-4.6",
  network:
    "M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z",
  lock:
    "M5 11h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1zM8 11V7a4 4 0 0 1 8 0v4M12 15v2",
  code:
    "M8 6l-6 6 6 6M16 6l6 6-6 6M13 4l-2 16",
  radar:
    "M12 3a9 9 0 1 0 9 9M12 3v9l6.4 6.4M12 12l4-4",
  target:
    "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 12h.01",
  shieldUser:
    "M12 3l7 3v5c0 4.5-3 7.7-7 9-4-1.3-7-4.5-7-9V6l7-3zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8.5 16a3.5 3.5 0 0 1 7 0",
  chip:
    "M6 6h12v12H6zM9 9h6v6H9zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3",
  key: "M15 7a4 4 0 1 1-3.9 5H8v3H5v-3H3v-3h8.1A4 4 0 0 1 15 7zM17 9h.01",
  cloud:
    "M7 18a4 4 0 0 1 0-8 5 5 0 0 1 9.6-1.6A4 4 0 0 1 17 18H7zM12 12v5M9.5 14.5L12 12l2.5 2.5",
  headset:
    "M4 13v-1a8 8 0 0 1 16 0v1M4 13a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2zM20 13a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1a4 4 0 0 1-4 3h-2",
  shield:
    "M12 3l7 3v5c0 4.5-3 7.7-7 9-4-1.3-7-4.5-7-9V6l7-3zM9 12l2 2 4-4",
};

export const solutions = [
  {
    slug: "satellite-services",
    title: "Satellite Services",
    icon: "satellite",
    tagline: "Connectivity where it matters — from earth stations to tracking.",
    excerpt:
      "Earth station and remote installation, hub maintenance, RF planning, satellite troubleshooting, navigation and tracking.",
    intro: [
      "We provide a full range of satellite services that keep organizations connected wherever they operate — including remote and hard-to-reach locations. From installation to ongoing maintenance and optimization, our team handles the entire lifecycle.",
    ],
    featuresTitle: "We provide satellite services including",
    features: [
      "Earth station and remote installation",
      "Hub installation and maintenance",
      "Satellite troubleshooting",
      "RF planning, forecasting and configuration",
      "Navigation and tracking",
    ],
  },
  {
    slug: "infrastructure-network-security",
    title: "Infrastructure & Network Security",
    icon: "network",
    tagline: "Perimeter and cloud network defence, engineered to be resilient.",
    excerpt:
      "Safeguard and fortify your business with smart infrastructure and network security — from protecting data and IT assets to defending against breaches and intrusions.",
    intro: [
      "At DataForta, we safeguard and fortify your business with smart Infrastructure and Network Security solutions. From protecting your data and IT assets to defending against breaches and intrusions, we ensure your business stays secure, resilient, and running smoothly.",
      "We make it simple to keep your business safe. Our infrastructure security solutions protect your valuable assets, giving you peace of mind against breaches, intrusions, and cyber threats. With us, your network and data stay secure, so you can focus on growing your business.",
    ],
    featuresTitle: "Secure services include",
    features: [
      "Secure and layered network design & implementation",
      "Infrastructure setup (LAN, WAN, WLAN and VOIP)",
      "Security configuration validation",
      "Perimeter and cloud network security",
    ],
  },
  {
    slug: "data-security",
    title: "Data Security",
    icon: "lock",
    tagline: "Encryption, DLP and access controls so data never leaves unprotected.",
    excerpt:
      "Data encryption, DLP and access controls that ensure unauthorized data never leaves the organization.",
    intro: [
      "We provide data encryption, DLP and access controls amongst other controls to ensure unauthorized data never leaves the organization.",
      "Sensitive proprietary company information, as well as confidential client data, must be safeguarded against unauthorized access, disclosure, or modification. Any compromise of such information could result in financial loss, legal implications, service disruption, or reputational harm. To mitigate these risks, we implement appropriate security controls — including data encryption, Data Loss Prevention (DLP) solutions, and robust access control mechanisms — so sensitive information remains secure and does not leave the organization without proper authorization.",
    ],
    featuresTitle: "Controls we deploy",
    features: [
      "Hardware Security Modules (HSMs) for secure key management",
      "Data encryption tools",
      "Data masking and anonymization software",
      "Comprehensive data access governance platforms",
    ],
  },
  {
    slug: "application-security",
    title: "Application Security",
    icon: "code",
    tagline: "Reduce hidden risk and technical debt across your software supply chain.",
    excerpt:
      "Understand the components in your applications, reduce supply chain risk and mature your secure development lifecycle.",
    intro: [
      "Supply chain vulnerabilities are one of today's biggest security challenges. To stay protected, it's important for organizations to understand the components that make up their applications and systems. This visibility helps reduce hidden risks and long-term technical debt.",
      "By putting the right controls in place — such as regular vulnerability and web application scans, along with a mature and secure development lifecycle — businesses can significantly lower their exposure and strengthen overall resilience.",
    ],
    featuresTitle: "We provide security for applications including",
    features: [
      "Authentication & authorization review",
      "SDLC maturity review",
      "Application data security assessment",
      "Logging & monitoring review",
      "Component vulnerability assessment",
      "Code validation assessment",
    ],
  },
  {
    slug: "penetration-testing",
    title: "Penetration Testing",
    icon: "target",
    tagline: "Authorized, simulated attacks that find weaknesses before adversaries do.",
    excerpt:
      "Authorized simulated cyberattacks that find and safely exploit vulnerabilities before malicious actors do.",
    intro: [
      "We use industry-leading tools and techniques to provide authorized simulated cyberattacks on a system — finding and exploiting vulnerabilities before malicious actors do, then giving you a clear remediation path.",
    ],
    featuresTitle: "Penetration testing services include",
    features: [
      "Social engineering penetration testing",
      "Cloud infrastructure penetration testing",
      "Mobile application penetration testing",
      "Network penetration testing",
      "Web application penetration testing",
      "Wireless penetration testing",
      "Offensive security assessment",
    ],
  },
  {
    slug: "endpoint-security",
    title: "Endpoint & End-User Security",
    icon: "shieldUser",
    tagline: "Because roughly 90% of breaches begin with the end user.",
    excerpt:
      "Secure user endpoints, train your people and put DLP and insider-threat controls in place to protect your most valuable information.",
    intro: [
      "Recent statistics show a high rate of successful attacks, an increase in malware, and significant projected growth in the endpoint security market by 2030 — with around 90% of breaches originating from the end user.",
      "Protecting your business starts with your people and their devices. By securing user endpoints, providing practical security awareness training, and putting data loss prevention and insider threat controls in place, we help safeguard your most valuable information while reducing the risk of data breaches.",
    ],
    featuresTitle: "Some of the services include",
    features: [
      "Antimalware and anti-ransomware implementation",
      "Data Loss Prevention (DLP) control integration",
      "Email protection",
      "Security & awareness training",
      "Risky user & entity behaviour analytics",
    ],
  },
  {
    slug: "ot-iot-security",
    title: "OT & IoT Security",
    icon: "chip",
    tagline: "Safety-first protection for the devices that run critical operations.",
    excerpt:
      "OT and IoT devices are built for reliability and run critical operations — we secure their design, identity and monitoring.",
    intro: [
      "OT and IoT devices are built for reliability, and safety is a critical aspect because they run essential operations. To streamline and ensure the safety of these devices, we provide a focused set of security services across their lifecycle.",
    ],
    featuresTitle: "Our OT & IoT services",
    features: [
      "Secure design and review of IoT architecture",
      "Device authentication and encryption",
      "Implementation of detective, preventive and monitoring controls",
    ],
  },
  {
    slug: "identity-access-management",
    title: "Identity & Access Management",
    icon: "key",
    tagline: "Control and monitor who has access — and catch misuse early.",
    excerpt:
      "The right safeguards to manage how identities and access are used, identifying risks early and preventing misuse.",
    intro: [
      "This service ensures your business has the right safeguards in place to manage how identities and access are used. By controlling and monitoring credentials and resource access, we help identify risks early and prevent misuse before it impacts your organization.",
    ],
    featuresTitle: "Identity & Access Management services include",
    features: [
      "Identity Access Management",
      "Privileged Access Management",
      "Just-In-Time access provisioning",
      "Access recertification design & implementation",
    ],
  },
  {
    slug: "cloud-security",
    title: "Secure Cloud Computing",
    icon: "cloud",
    tagline: "Design, secure and migrate workloads to the cloud with confidence.",
    excerpt:
      "As businesses move workloads to the public cloud, we design the right cloud security strategy and continuously strengthen it.",
    intro: [
      "As businesses seek greater efficiency and reduced costs, many are increasingly moving their workloads from on-premises infrastructure to the public cloud.",
      "But with this move comes new challenges — especially around protecting sensitive data and workloads in the cloud. At DataForta we partner with you on this journey, designing the right cloud security strategy for your business and continuously strengthening it to keep your data safe and your operations resilient.",
    ],
    featuresTitle: "Cloud services",
    features: [
      "Design & implementation of cloud infrastructure",
      "Securing of cloud workloads",
      "Migration of on-premise applications into the cloud",
      "Integration of third-party applications with cloud services",
    ],
  },
  {
    slug: "bpo-services",
    title: "BPO Services",
    icon: "headset",
    tagline: "World-class customer service, technical support and engineering.",
    excerpt:
      "Inbound customer service, technical support, software development and data services delivered to a world-class standard.",
    intro: [
      "We provide world-class customer service, handling inbound inquiries and complaints, alongside technical support with IT troubleshooting and product assistance. We also provide software development, engineering and data services.",
    ],
    featuresTitle: "What we deliver",
    features: [
      "Inbound customer service — inquiries & complaints",
      "Technical support & IT troubleshooting",
      "Product assistance",
      "Software development & engineering",
      "Data services",
    ],
  },
];

export function getSolution(slug) {
  return solutions.find((s) => s.slug === slug);
}

// Technology partners — sourced from the DataForta partner roster.
// `logo` points to a self-hosted brand mark in /public/logos (null → monogram).
export const partners = [
  { name: "Check Point", slug: "check-point", logo: "/logos/check-point.png" },
  { name: "Trend Micro", slug: "trend-micro", logo: "/logos/trend-micro.svg" },
  { name: "Fortinet", slug: "fortinet", logo: "/logos/fortinet.svg" },
  { name: "Veeam", slug: "veeam", logo: "/logos/veeam.svg" },
  { name: "Ruckus", slug: "ruckus", logo: "/logos/ruckus.png" },
  { name: "Motorola (Avigilon)", slug: "motorola-avigilon", logo: "/logos/motorola-avigilon.svg" },
  { name: "Radware", slug: "radware", logo: "/logos/radware.png" },
  { name: "Dell", slug: "dell", logo: "/logos/dell.svg" },
  { name: "Palo Alto Networks", slug: "palo-alto", logo: "/logos/palo-alto.svg" },
  { name: "IRONSCALES", slug: "ironscales", logo: "/logos/ironscales.png" },
  { name: "Microsoft", slug: "microsoft", logo: "/logos/microsoft.png" },
  { name: "VMware (Broadcom)", slug: "vmware", logo: "/logos/vmware.svg" },
  { name: "Red Hat", slug: "red-hat", logo: "/logos/red-hat.svg" },
  { name: "Bitdefender", slug: "bitdefender", logo: "/logos/bitdefender.svg" },
  { name: "Tenable", slug: "tenable", logo: "/logos/tenable.png" },
  { name: "Mimecast", slug: "mimecast", logo: "/logos/mimecast.png" },
  { name: "Lenovo", slug: "lenovo", logo: "/logos/lenovo.svg" },
  { name: "HP / HPE (Silver Peak)", slug: "hpe", logo: "/logos/hpe.svg" },
  { name: "Trellix", slug: "trellix", logo: "/logos/trellix.png" },
  { name: "Juniper Networks", slug: "juniper", logo: "/logos/juniper.svg" },
  { name: "Dahua", slug: "dahua", logo: "/logos/dahua.png" },
  { name: "ZKTeco", slug: "zkteco", logo: "/logos/zkteco.png" },
  { name: "Hikvision", slug: "hikvision", logo: "/logos/hikvision.png" },
  { name: "Genetec", slug: "genetec", logo: "/logos/genetec.png" },
  { name: "SCOPD", slug: "scopd", logo: null },
  { name: "ServiceNow", slug: "servicenow", logo: "/logos/servicenow.png" },
  { name: "Sangfor", slug: "sangfor", logo: "/logos/sangfor.png" },
  { name: "CounterCraft", slug: "countercraft", logo: "/logos/countercraft.png" },
  { name: "Netwrix", slug: "netwrix", logo: "/logos/netwrix.png" },
];

export const stats = [
  { value: "10", label: "Core security & tech services" },
  { value: "29+", label: "Global technology partners" },
  { value: "90%", label: "Of breaches start at the endpoint" },
  { value: "360°", label: "End-to-end protection" },
];

export const news = [
  {
    date: "2026-06-18",
    category: "Company",
    title: "DataForta expands its enterprise security practice across Ghana",
    excerpt:
      "From network and cloud security to penetration testing and endpoint protection, our growing team is helping more organizations across the region build, secure and scale with confidence.",
  },
  {
    date: "2026-05-02",
    category: "Partnership",
    title: "Expanding our partner ecosystem to 29 global technology vendors",
    excerpt:
      "From Palo Alto Networks and Fortinet to Microsoft, Veeam and Trend Micro, our expanded roster lets us tailor best-of-breed stacks for every client.",
  },
  {
    date: "2026-03-14",
    category: "Insight",
    title: "Why 90% of breaches still begin with the end user",
    excerpt:
      "A look at the human layer of security and the endpoint, awareness-training and insider-threat controls that meaningfully reduce breach risk.",
  },
  {
    date: "2026-01-27",
    category: "Connectivity",
    title: "Extending satellite connectivity to remote operations",
    excerpt:
      "New earth-station and RF planning engagements are keeping mission-critical sites connected where terrestrial networks can't reach.",
  },
];
