export type CertificateCategory =
  | "competitions"
  | "academic"
  | "professional";

export type AchievementTier =
  | "winner-1st"
  | "winner-3rd"
  | "honor"
  | "hackathon-24h"
  | "academic-gold"
  | "academic-silver"
  | "academic-standard"
  | "professional-ibm"
  | "professional-google"
  | "professional-hedera"
  | "event-symposium"
  | "event-technical"
  | "event-hackathon"
  | "event-recognition"
  | "professional-stanford"
  | "professional-saylor"
  | "professional-microsoft"
  | "professional-coursera";

export interface AchievementItem {
  id: string;
  title: string;
  issuerOrEvent: string;
  category: CertificateCategory;
  categoryLabel: string;
  type: string; // for backward compatibility
  tier: AchievementTier;
  statusBadge: string;
  date: string;
  score?: string;
  previewImage: string;
  badgeColor?: string;
  description: string;
  highlights?: string[];
  credentialId?: string;
  verificationUrl?: string;
}

export interface CategoryTab {
  id: CertificateCategory;
  label: string;
  shortLabel: string;
  subtitle: string;
  iconName: string;
  accentColor: string;
}

export const CERTIFICATE_CATEGORIES: CategoryTab[] = [
  {
    id: "competitions",
    label: "Competitions & Achievements",
    shortLabel: "Competitions",
    subtitle: "Hackathons, Ideathons, Appathons & National Awards",
    iconName: "Trophy",
    accentColor: "#00f2fe",
  },
  {
    id: "academic",
    label: "Academic Certifications",
    shortLabel: "Academic (NPTEL)",
    subtitle: "Verified NPTEL & Ministry of Education, Govt. of India Certifications",
    iconName: "GraduationCap",
    accentColor: "#eab308",
  },
  {
    id: "professional",
    label: "Professional Certifications",
    shortLabel: "Professional",
    subtitle: "Industry-standard credentials from IBM, Google Cloud, Hedera & Coursera",
    iconName: "ShieldCheck",
    accentColor: "#3b82f6",
  },
];

export const achievementsData: AchievementItem[] = [
  // ==========================================
  // CATEGORY 1: COMPETITIONS & ACHIEVEMENTS
  // ==========================================
  {
    id: "award-innoverse-2026",
    title: "1st Prize Winner — Innoverse 2026",
    issuerOrEvent: "Innoverse National Innovation Summit",
    category: "competitions",
    categoryLabel: "Competitions & Achievements",
    type: "Award",
    tier: "winner-1st",
    statusBadge: "1st Prize Champion",
    date: "2026",
    badgeColor: "#00f2fe",
    previewImage: "/images/certificates/innoverse-2026.svg",
    description: "Awarded 1st Prize for technical innovation, real-world utility, and software architecture at the Innoverse 2026 national competition.",
    highlights: ["1st Place Nationwide", "Technical Innovation", "Software Architecture"],
    credentialId: "INNV-2026-WINNER-01",
  },
  {
    id: "award-gencraft-2025",
    title: "3rd Prize Winner — Gencraft Appathon 2025",
    issuerOrEvent: "Gencraft Appathon",
    category: "competitions",
    categoryLabel: "Competitions & Achievements",
    type: "Award",
    tier: "winner-3rd",
    statusBadge: "3rd Prize Winner",
    date: "2025",
    badgeColor: "#38bdf8",
    previewImage: "/images/certificates/appathon.jpeg",
    description: "Secured 3rd Prize in the competitive Gencraft Appathon application development contest against multidisciplinary engineering teams.",
    highlights: ["3rd Place Winner", "Rapid App Development", "UI/UX Engineering"],
    credentialId: "GENC-2025-RUNNER-03",
  },
  {
    id: "award-dr-kalam-2026",
    title: "Dr. Kalam Young Achiever Award 2026",
    issuerOrEvent: "World Youth Federation",
    category: "competitions",
    categoryLabel: "Competitions & Achievements",
    type: "Award",
    tier: "honor",
    statusBadge: "National Youth Honor",
    date: "2026",
    badgeColor: "#10b981",
    previewImage: "/images/certificates/dr-kalam-award-2026.jpeg",
    description: "Conferred the prestigious Dr. Kalam Young Achiever Award by the World Youth Federation in recognition of technical initiative, societal impact, and engineering innovation.",
    highlights: ["National Youth Recognition", "Social Impact", "Excellence in Engineering"],
    credentialId: "WYF-DKYAA-2026-904",
  },
  {
    id: "hackathon-innovation-unbound-2026",
    title: "Innovation Unbound 2026",
    issuerOrEvent: "24-Hour Continuous Hackathon",
    category: "competitions",
    categoryLabel: "Competitions & Achievements",
    type: "Hackathon",
    tier: "hackathon-24h",
    statusBadge: "24H Non-Stop Sprint",
    date: "2026",
    badgeColor: "#8b5cf6",
    previewImage: "/images/certificates/vit.jpeg",
    description: "Participated in the intense 24-hour continuous hackathon sprint, designing and building a functional prototype under rigorous time and architectural constraints.",
    highlights: ["24-Hour Overnight Build", "Rapid Prototyping", "Full-Stack Deployment"],
    credentialId: "HACK-IU-2026-PART",
  },
  {
    id: "hackathon-mobilityx-2025",
    title: "MobilityX 2.0 2025",
    issuerOrEvent: "24-Hour Technical Hackathon",
    category: "competitions",
    categoryLabel: "Competitions & Achievements",
    type: "Hackathon",
    tier: "hackathon-24h",
    statusBadge: "24H Non-Stop Sprint",
    date: "2025",
    badgeColor: "#8b5cf6",
    previewImage: "/images/certificates/kpr.jpeg",
    description: "Competed in the 24-hour technical hackathon focused on engineering smart mobility solutions, real-time IoT integration, and low-latency communication.",
    highlights: ["24-Hour Sprint", "Mobility Engineering", "Real-Time Systems"],
    credentialId: "HACK-MX2-2025-PART",
  },
  {
    id: "hackathon-hackmatrix-2026",
    title: "Hackmatrix 2026",
    issuerOrEvent: "24-Hour Technical Hackathon",
    category: "competitions",
    categoryLabel: "Competitions & Achievements",
    type: "Hackathon",
    tier: "hackathon-24h",
    statusBadge: "24H Non-Stop Sprint",
    date: "2026",
    badgeColor: "#8b5cf6",
    previewImage: "/images/certificates/hack.jpeg",
    description: "Engineered high-performance web applications within the 24-hour hackathon, architecting modular microservices and automated deployment pipelines.",
    highlights: ["24-Hour Sprint", "Rapid Prototyping", "Agile Engineering"],
    credentialId: "HACK-HMX-2026-PART",
  },
  {
    id: "cert-ignitrix-hackathon-2025-mkce",
    title: "IGNITRIX HACKATHON — IGNITRIX 2025",
    issuerOrEvent: "M. Kumarasamy College of Engineering & Unstop",
    category: "competitions",
    categoryLabel: "Competitions & Achievements",
    type: "Certificate of Participation",
    tier: "event-hackathon",
    statusBadge: "Hackathon Participation Verified",
    date: "2025",
    score: "Team Orbit Participant",
    badgeColor: "#c70202ff",
    previewImage: "/images/certificates/igni.jpeg",
    description: "Participated as part of Team Orbit in the IGNITRIX HACKATHON of IGNITRIX - 2025 organized by M. Kumarasamy College of Engineering.",
    highlights: ["IGNITRIX Hackathon", "IGNITRIX 2025", "Team Orbit", "MKCE"],
    credentialId: "IGNITRIX-2025-ORBIT-MKCE-VISHNU",
  },
  {
    id: "cert-lt-techgium-9th-edition",
    title: "L&T TECHgium 9th Edition — AI - Driven BOM Converter",
    issuerOrEvent: "L&T Technology Services",
    category: "competitions",
    categoryLabel: "Competitions & Achievements",
    type: "Certificate of Recognition",
    tier: "event-recognition",
    statusBadge: "L&T TECHgium Recognized",
    date: "2026",
    score: "9th Edition Concept Recognition",
    badgeColor: "#a5004dff",
    previewImage: "/images/certificates/techgium.jpeg",
    description: "Awarded a Certificate of Recognition at the 9th Edition of L&T Technology Services TECHgium for the innovative concept on AI - Driven BOM Converter (15 May 2026).",
    highlights: ["L&T TECHgium", "AI - Driven BOM Converter", "9th Edition", "Innovation Recognition"],
    credentialId: "TECHGIUM-9TH-15MAY2026-VISHNU",
  },
  {
    id: "cert-xeron-2k25-aaa-cet",
    title: "XERON 2K25 — National Level Symposium",
    issuerOrEvent: "AAA College of Engineering and Technology (TECHSAGE)",
    category: "competitions",
    categoryLabel: "Competitions & Achievements",
    type: "Certificate of Participation",
    tier: "event-symposium",
    statusBadge: "Symposium Participation Verified",
    date: "2025",
    score: "National Level Symposium",
    badgeColor: "#d81d1dff",
    previewImage: "/images/certificates/xeron.jpeg",
    description: "Participated in the national level symposium XERON 2K25 organized by the Departments of AI & DS, CSE (Cyber Security), and IT in association with TECHSAGE at AAA College of Engineering & Technology on 17.04.2025.",
    highlights: ["XERON 2K25", "National Symposium", "AI & DS / Cyber / IT", "TECHSAGE"],
    credentialId: "XERON-2K25-17042025-VISHNU",
  },
  {
    id: "cert-botbattles-gdsc-mkce",
    title: "BOTBATTLES — Google Student Ambassador Program",
    issuerOrEvent: "Google Student Ambassadors (GDSC) & M. Kumarasamy College of Engineering",
    category: "competitions",
    categoryLabel: "Competitions & Achievements",
    type: "Certificate of Participation",
    tier: "event-technical",
    statusBadge: "GDSC Event Verified",
    date: "2025",
    score: "GDSC Initiative Participant",
    badgeColor: "#4285f4",
    previewImage: "/images/certificates/battle.jpeg",
    description: "Participated in BOTBATTLES under the GDSC initiative organized by the Google Student Ambassadors of M. Kumarasamy College of Engineering on 20-09-2025.",
    highlights: ["BOTBATTLES", "Google Student Ambassador", "GDSC", "MKCE"],
    credentialId: "GDSC-BOTBATTLES-20092025-VISHNU",
  },
  {
    id: "cert-chatbuild-gencraft25-mkce",
    title: "CHATBUILD — GENCRAFT'25 Technical Event",
    issuerOrEvent: "M. Kumarasamy College of Engineering (CSE & Unstop)",
    category: "competitions",
    categoryLabel: "Competitions & Achievements",
    type: "Certificate of Participation",
    tier: "event-technical",
    statusBadge: "GENCRAFT'25 Verified",
    date: "2025",
    score: "Technical Event Participation",
    badgeColor: "#b40909ff",
    previewImage: "/images/certificates/chatbuild.jpeg",
    description: "Participated in CHATBUILD as part of GENCRAFT'25, organized by the Department of Computer Science and Engineering at M. Kumarasamy College of Engineering.",
    highlights: ["CHATBUILD", "GENCRAFT'25", "CSE Event", "MKCE"],
    credentialId: "GENCRAFT25-CHATBUILD-MKCE-VISHNU",
  },


  // ==========================================
  // CATEGORY 2: ACADEMIC CERTIFICATIONS (NPTEL)
  // ==========================================
  {
    id: "cert-nptel-hci",
    title: "NPTEL — Human Computer Interaction (12 Weeks)",
    issuerOrEvent: "NPTEL & Ministry of Education, Govt. of India",
    category: "academic",
    categoryLabel: "Academic Certifications",
    type: "Certification",
    tier: "academic-gold",
    statusBadge: "Elite + Gold",
    date: "12-Week Course",
    score: "Score: 95% (Elite + Gold)",
    badgeColor: "#f59e0b",
    previewImage: "/images/certificates/hci.jpg",
    description: "Completed 12-week comprehensive NPTEL engineering course in Human Computer Interaction, achieving an outstanding score of 95% and earning the Elite + Gold designation.",
    highlights: ["Score: 95%", "Elite + Gold", "User-Centered Design"],
    credentialId: "NPTEL24CS95HCI902",
  },
  {
    id: "cert-nptel-software-testing",
    title: "NPTEL — Software Testing (12 Weeks)",
    issuerOrEvent: "NPTEL & Ministry of Education, Govt. of India",
    category: "academic",
    categoryLabel: "Academic Certifications",
    type: "Certification",
    tier: "academic-standard",
    statusBadge: "Elite Certified",
    date: "12-Week Course",
    score: "Elite Certification",
    badgeColor: "#f59e0b",
    previewImage: "/images/certificates/st.jpg",
    description: "Successfully completed 12-week NPTEL rigorous certification course covering software testing principles, white-box/black-box methodologies, and automated quality verification.",
    highlights: ["Elite Certified", "Automated Testing", "QA Engineering"],
    credentialId: "NPTEL24CS78ST884",
  },
  {
    id: "cert-nptel-programming-java",
    title: "NPTEL — Programming in Java (12 Weeks)",
    issuerOrEvent: "NPTEL & Ministry of Education, Govt. of India",
    category: "academic",
    categoryLabel: "Academic Certifications",
    type: "Certification",
    tier: "academic-silver",
    statusBadge: "Elite + Silver",
    date: "12-Week Course",
    score: "Score: 78% (Elite + Silver)",
    badgeColor: "#f59e0b",
    previewImage: "/images/certificates/java_page-0001.jpg",
    description: "Completed the 12-week NPTEL Programming in Java certification course, achieving a score of 78% and earning the Elite + Silver designation, demonstrating proficiency in Java programming and object-oriented concepts.",
    highlights: ["Score: 78%", "Elite + Silver", "Java Programming", "Object-Oriented Programming"],
    credentialId: "",
  },
  // ==========================================
  // CATEGORY 3: PROFESSIONAL CERTIFICATIONS
  // (IBM, Coursera, Hedera, Google Cloud)
  // ==========================================
  {
    id: "cert-genai-exchange-hackathon-2025",
    title: "Google Cloud — Gen AI Exchange Hackathon 2025",
    issuerOrEvent: "Google Cloud & Hack2skill",
    category: "professional",
    categoryLabel: "Professional Certifications",
    type: "Certificate of Participation",
    tier: "professional-google",
    statusBadge: "Google Cloud & H2S Verified",
    date: "2026",
    score: "Prototype Submission",
    badgeColor: "#4285f4",
    previewImage: "/images/certificates/genAi.jpeg",
    description: "Contributed a prototype submission under the problem statement Personalized Career and Skills Advisor at the Gen AI Exchange Hackathon 2025 by Google Cloud, powered by Hack2skill (issued 14 Jan 2026).",
    highlights: ["Gen AI Exchange Hackathon", "Google Cloud", "Hack2skill", "Prototype Submission"],
    credentialId: "2025H2S08GH-P1002956",
  },
  {
    id: "cert-saylor-cs105-python", //[cite: 5]
    title: "Saylor Academy — CS105: Introduction to Python", //[cite: 5]
    issuerOrEvent: "Saylor Academy", //[cite: 5]
    category: "professional",
    categoryLabel: "Professional Certifications",
    type: "Certification",
    tier: "professional-saylor",
    statusBadge: "Saylor Academy Verified", //[cite: 5]
    date: "2025", //[cite: 5]
    score: "Grade: 83.52 (36 Hours)", //[cite: 5]
    badgeColor: "#1b4965",
    previewImage: "/images/certificates/saylor.jpeg",
    description: "Completed CS105: Introduction to Python on Saylor Academy (36 total hours, 3.6 continuing education units) with a passing grade of 83.52.", //[cite: 5]
    highlights: ["Python Programming", "CS105", "36 Course Hours", "3.6 CEUs"], //[cite: 5]
    credentialId: "1091069358VV", //[cite: 5]
  },
  {
    id: "cert-coursera-blogger", //[cite: 1]
    title: "Coursera — Creating a Free Business Page with Blogger", //[cite: 1]
    issuerOrEvent: "Coursera Project Network", //[cite: 1]
    category: "professional",
    categoryLabel: "Professional Certifications",
    type: "Certification",
    tier: "professional-coursera",
    statusBadge: "Coursera Project Verified", //[cite: 1]
    date: "2025", //[cite: 1]
    score: "Project Certificate", //[cite: 1]
    badgeColor: "#0056d2",
    previewImage: "/images/certificates/busi.jpeg",
    description: "Completed a hands-on guided project authorized by Coursera Project Network covering how to set up, customize, and publish a business page using Blogger.", //[cite: 1]
    highlights: ["Blogger Setup", "Business Page", "Web Publishing", "Coursera Project"], //[cite: 1]
    credentialId: "0W1Q6UVL5DXA", //[cite: 1]
  },
  {
    id: "cert-fewinfos-ai-tools-workshop",
    title: "Fewinfos — AI Tools Workshop",
    issuerOrEvent: "Fewinfos & M. Kumarasamy College of Engineering",
    category: "professional",
    categoryLabel: "Professional Certifications",
    type: "Certificate of Participation",
    tier: "event-technical",
    statusBadge: "Workshop Participation Verified",
    date: "2025",
    score: "AI Tools Workshop",
    badgeColor: "#1e3a8a",
    previewImage: "/images/certificates/few.jpeg",
    description: "Participated in the AI Tools Workshop focused on preparing for the AI era and leveraging AI in the modern workplace, organized by Fewinfos at M. Kumarasamy College of Engineering.",
    highlights: ["AI Tools Workshop", "Fewinfos", "Workplace AI", "MKCE"],
    credentialId: "FEWINFOS-AI-MKCE-VISHNU",
  },
  {
    id: "cert-ibm-data-science-101", //[cite: 2]
    title: "IBM — Data Science 101 (DS0101EN)", //[cite: 2]
    issuerOrEvent: "Cognitive Class & IBM Developer Skills Network", //[cite: 2]
    category: "professional",
    categoryLabel: "Professional Certifications",
    type: "Certification",
    tier: "professional-ibm",
    statusBadge: "Cognitive Class Verified", //[cite: 2]
    date: "2025", //[cite: 2]
    score: "Passing Grade", //[cite: 2]
    badgeColor: "#0f62fe",
    previewImage: "/images/certificates/data.jpeg",
    description: "Completed Data Science 101 (DS0101EN) on Cognitive Class powered by IBM Developer Skills Network, covering core data science concepts and workflows.", //[cite: 2]
    highlights: ["Data Science", "DS0101EN", "IBM Skills Network", "Cognitive Class"], //[cite: 2]
    credentialId: "8389681589c04616b65ca2e4d25e74e8", //[cite: 2]
  },
  {
    id: "cert-microsoft-azure-vision", //[cite: 3]
    title: "Microsoft — Build a Computer Vision App with Azure Cognitive Services", //[cite: 3]
    issuerOrEvent: "Microsoft & Coursera Project Network", //[cite: 3]
    category: "professional",
    categoryLabel: "Professional Certifications",
    type: "Certification",
    tier: "professional-microsoft",
    statusBadge: "Coursera Project Verified", //[cite: 3]
    date: "2025", //[cite: 3]
    score: "Project Certificate", //[cite: 3]
    badgeColor: "#00a4ef",
    previewImage: "/images/certificates/micro.jpeg",
    description: "Completed a guided project authorized by Microsoft on Coursera focused on building a computer vision application using Azure Cognitive Services.", //[cite: 3]
    highlights: ["Computer Vision", "Azure Cognitive Services", "Microsoft AI", "Coursera Project"], //[cite: 3]
    credentialId: "1QSEFO96OG3B", //[cite: 3]
  },
  {
    id: "cert-uniathena-ciq-ui-ux-strategy",
    title: "UniAthena & CIQ — Basics of UI UX Strategy",
    issuerOrEvent: "UniAthena & Cambridge International Qualifications, UK",
    category: "professional",
    categoryLabel: "Professional Certifications",
    type: "Certification",
    tier: "professional-coursera",
    statusBadge: "Blockchain Verified Certificate",
    date: "2026",
    score: "Blockchain Verified Credential",
    badgeColor: "#e11d74",
    previewImage: "/images/certificates/ui.jpeg",
    description: "Successfully completed Basics of UI UX Strategy developed and delivered by UniAthena in partnership with Cambridge International Qualifications, UK (30 March 2026).",
    highlights: ["UI/UX Strategy", "UniAthena", "Cambridge International Qualifications", "Blockchain Verified"],
    credentialId: "4356-2180-7791",
  },
  {
    id: "cert-stanford-water-service-study", //[cite: 4]
    title: "Stanford Osman Lab — End-User Water Service Study", //[cite: 4]
    issuerOrEvent: "Osman Lab & King Center on Global Development, Stanford University", //[cite: 4]
    category: "professional",
    categoryLabel: "Professional Certifications",
    type: "Certificate of Appreciation", //[cite: 4]
    tier: "professional-stanford",
    statusBadge: "Research Participation Verified", //[cite: 4]
    date: "2025",
    score: "Certificate of Appreciation", //[cite: 4]
    badgeColor: "#8c1515",
    previewImage: "/images/certificates/osman.jpeg",
    description: "Awarded in recognition of participation in the research study Developing a Consistent Metric to Measure End-User Water Service in Developing Countries, conducted by Stanford Osman Lab with M. Kumarasamy College of Engineering and supported by the King Center on Global Development.", //[cite: 4]
    highlights: ["Stanford Osman Lab", "Water Service Metrics", "Research Study", "Global Development"], //[cite: 4]
    credentialId: "STANFORD-OSMAN-WATER-VISHNU", //[cite: 4]
  },
];
