import { awsProjects, terraformPractice } from "./aws-data";

export const profile = {
  name: "Ventrapragada Venkata Subbarao",
  shortName: "Venkata Subbarao",
  firstName: "Venkata Subbarao",
  location: "Vijayawada, Andhra Pradesh, India",
  roles: [
    "AWS Cloud Engineer",
    "Junior DevOps Engineer",
    "Junior Cloud Engineer",
    "Cloud Infrastructure Engineer",
    "Associate DevOps Engineer",
    "Cloud Support Engineer",
    "Cloud Operations Engineer",
    "Junior Site Reliability Engineer (SRE)",
  ],
  email: "venkatasubbarao1305@gmail.com",
  github: "https://github.com/VENKATASUBBARAO13",
  linkedin: "https://www.linkedin.com/in/ventrapragada-venkata-subbarao",
  linkedinPostsUrl: "https://www.linkedin.com/in/ventrapragada-venkata-subbarao/recent-activity/all/",
  portfolioUrl: "https://venkata-subbarao-portfolio.vercel.app",
  resumeUrl: "/Resume_Bunny_AWS_.pdf",
  resumeFileName: "Resume_Subbarao_AWS_.pdf",
  heroEyebrow: "2026 CSE Graduate • Open to Opportunities",
  heroDescription:
    "I'm a 2026 Computer Science Engineering graduate focused on AWS Cloud and DevOps. I build and automate AWS infrastructure — networking, compute and deployments — with Terraform, containerize applications with Docker, and practice Kubernetes deployments and GitOps workflows with Argo CD. My toolkit includes Linux, Git, Jenkins, GitHub Actions, Maven, SonarQube, CI/CD pipelines, and monitoring and observability.",
  aboutParagraphs: [
    "I'm a 2026 Computer Science Engineering graduate passionate about cloud infrastructure, DevOps automation, and cloud-native technologies. I have hands-on experience designing AWS infrastructure, automating deployments, building CI/CD pipelines, and working with containerized and microservices applications.",
    "My technical expertise spans AWS, Terraform, Docker, Kubernetes, Amazon EKS, Argo CD, Jenkins, GitHub Actions, Maven, SonarQube, and observability tools such as Prometheus, Grafana, and CloudWatch.",
    "I enjoy solving infrastructure challenges, automating repetitive processes, improving code quality, and building secure, scalable, and reliable systems through hands-on projects and continuous learning.",
    "Currently seeking entry-level, junior, and associate-level opportunities in Cloud Engineering, DevOps, Cloud Infrastructure, Cloud Support, and Cloud Operations.",
  ],
  footerQuote: "Always learning. Always building. Always improving.",
  footerTagline: "AWS Cloud Engineer | Cloud Infrastructure | Networking & Security",
  finalCtaHeading: "Let's build something in the cloud.",
  finalCtaText:
    "I'm actively learning AWS and looking for opportunities where I can apply my software development foundation while growing as a cloud engineer.",
};

// AWS services shown as animated badges in the hero. Keep this list honest —
// only services you've actually explored or are actively practicing.
export const heroTechBadges = [
  "AWS",
  "Terraform",
  "Jenkins",
  "GitHub Actions",
  "Maven",
  "Docker",
  "Kubernetes",
  "Argo CD",
  "SonarQube",
  "EC2",
  "S3",
  "VPC",
  "IAM",
  "RDS",
  "CloudWatch",
  "Lambda",
  "Linux",
];

export type ExperienceItem = {
  id: string;
  organization: string;
  role: string;
  /** Always shown as a badge so it is clear this is an internship, not employment. */
  type: "Internship";
  duration: string;
  dateRange: string;
  summary: string;
  focusAreas: string[];
  certificate: {
    title: string;
    image: string;
    alt: string;
    issued: string;
    certificateId: string;
  };
};

// Internship details come directly from the owner. The certificate image is
// the owner's actual file (public/certificates/). Note: the certificate itself
// reads "EWB Courses" while `organization` below is "EWB Tech Academy" as
// supplied — confirm which name should be displayed.
export const experience: ExperienceItem[] = [
  {
    id: "ewb-aws-cloud-intern",
    organization: "EWB Tech Academy",
    role: "AWS Cloud Intern",
    type: "Internship",
    duration: "1 Month",
    dateRange: "September 2026 – October 2026",
    summary:
      "Completed an AWS Cloud internship with hands-on practice in AWS networking and infrastructure. Worked on VPC configuration, EC2 instances, VPC Peering, route tables, security groups, and private EC2 communication.",
    focusAreas: [
      "VPC configuration",
      "EC2 instances",
      "VPC Peering",
      "Route tables",
      "Security groups",
      "Private EC2 communication",
    ],
    certificate: {
      title: "Internship Completion Certificate",
      image: "/certificates/ewb-aws-internship-completion.jpg",
      alt: "EWB Courses Internship Completion Certificate awarded to Ventrapragada Venkata Subbarao",
      issued: "October 24, 2026",
      certificateId: "EWB/INT/2026/1652",
    },
  },
];

export type EducationItem = {
  year: string;
  title: string;
  institute: string;
  place: string;
  detail?: string;
};

export const education: EducationItem[] = [
  {
    year: "2022 — 2026",
    title: "B.Tech, Computer Science & Engineering",
    institute: "Amrita Sai Institute of Science and Technology",
    place: "Andhra Pradesh",
    detail: "CGPA 8.18 / 10",
  },
  {
    year: "2020 — 2022",
    title: "Completed Intermediate (MPC)",
    institute: "Narayana Junior College",
    place: "Vijayawada",
  },
  {
    year: "2019 — 2020",
    title: "Completed SSC",
    institute: "S.K.Z.P High School",
    place: "Srikakulam, Krishna District",
  },
];

export type Project = {
  id: string;
  name: string;
  category: "aws" | "software";
  period?: string;
  status?: string;
  stack: string[];
  summary: string;
  bullets: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
  image?: { src: string; alt: string };
};

// Selected Projects timeline: AWS Cloud & DevOps projects only, sourced from
// lib/aws-data.ts (single source of truth). The id order below is the display order.
const selectedProjectIds = [
  "kubernetes-ecommerce",
  "aws-devops-automation",
  "aws-serverless-ecommerce",
  "terraform-three-tier",
  "aws-monitoring",
];

export const projects: Project[] = selectedProjectIds
  .map((id) => awsProjects.find((p) => p.id === id))
  .filter((p): p is (typeof awsProjects)[number] => Boolean(p))
  .map((p) => ({
    id: p.id,
    name: p.name,
    category: "aws",
    status: p.status,
    stack: [...(p.iac ?? []), ...(p.cicd ?? []), ...p.awsServices, ...p.tools],
    summary: p.summary,
    bullets: [`Architecture: ${p.architecture}`, ...p.highlights],
    github: p.github,
    image: p.image,
    featured: p.id === "kubernetes-ecommerce",
  }));

export type SkillGroup = {
  label: string;
  emoji: string;
  items: string[];
  /** Highlighted card (gradient border + glow). */
  featured?: boolean;
  /** Tailwind column-span classes for the 2-col (sm) / 3-col (lg) grid. */
  span?: string;
};

// The general "Toolkit" section. Order + spans keep every grid row full:
// lg: [AWS ×2 | IaC] [DevOps ×2 | Containers] [Networking | Monitoring | Serverless] [Linux ×3]
// sm: [AWS ×2] [IaC | DevOps] [Containers | Networking] [Monitoring | Serverless] [Linux ×2]
export const skills: SkillGroup[] = [
  {
    label: "AWS & Cloud",
    emoji: "☁️",
    featured: true,
    span: "sm:col-span-2 lg:col-span-2",
    items: ["EC2", "S3", "VPC", "IAM", "RDS", "DynamoDB", "Route 53", "CloudWatch", "CloudFront", "CloudTrail", "Lambda", "API Gateway", "EventBridge", "AWS Config", "AWS WAF", "ACM"],
  },
  {
    label: "Infrastructure as Code",
    emoji: "🧱",
    items: ["Terraform", "Terraform Modules", "Variables", "Outputs", "Environment-specific Configurations", "Infrastructure Planning and Validation"],
  },
  {
    label: "DevOps & CI/CD",
    emoji: "🔄",
    featured: true,
    span: "lg:col-span-2",
    items: ["Linux", "Git", "GitHub", "Jenkins", "GitHub Actions", "Maven", "Docker", "Kubernetes", "SonarQube", "Argo CD", "GitOps", "CI/CD Pipelines", "Build Automation", "Pipeline Automation", "GitHub Actions OIDC"],
  },
  {
    label: "Containerization & Orchestration",
    emoji: "🐳",
    items: ["Docker", "Docker Images", "Containers", "Dockerfile", "Kubernetes", "Container Orchestration", "Deployments", "Services"],
  },
  {
    label: "Networking & Infrastructure",
    emoji: "🌐",
    items: ["CIDR", "Public/Private Subnets", "Route Tables", "Internet Gateway", "NAT Gateway", "Security Groups", "VPC Endpoints", "VPC Peering", "Bastion Host", "ALB", "Target Groups", "Auto Scaling"],
  },
  {
    label: "Monitoring & Observability",
    emoji: "📈",
    items: ["CloudWatch", "CloudWatch Logs", "CloudWatch Agent", "CloudWatch Alarms", "Prometheus", "Node Exporter", "Grafana", "Alertmanager", "PagerDuty", "Monitoring and Alerting"],
  },
  {
    label: "Serverless & Automation",
    emoji: "⚡",
    items: ["AWS Lambda", "EventBridge", "API Gateway", "Python/Boto3", "S3 Automation", "Event-driven Workflows", "Log Archival Automation"],
  },
  {
    label: "Linux & Deployment Operations",
    emoji: "🐧",
    span: "sm:col-span-2 lg:col-span-3",
    items: ["Linux", "Amazon Linux", "Nginx", "systemd", "AWS CLI", "SSH", "EC2 Deployment", "Bastion Host", "AWS Systems Manager", "Troubleshooting"],
  },
];

export type Certification = {
  id: string;
  title: string;
  platform: string;
  completedOn: string;
  skills: string[];
  image?: string;
  credentialUrl?: string;
  linkedinUrl?: string;
};

export const certifications: Certification[] = [
  {
    id: "tata-dataviz",
    title: "TATA Data Visualisation: Empowering Business with Effective Insights",
    platform: "Forage",
    completedOn: "17 June 2026",
    skills: [
      "Business Scenario Analysis",
      "Choosing the Right Visuals",
      "Data Visualization",
      "Data Storytelling",
      "Business Insights",
    ],
    image: "/certificates/tata-data-visualisation.jpg",
    linkedinUrl:
      "https://www.linkedin.com/feed/update/urn:li:activity:7472902374764965888/",
  },
  {
    id: "tata-genai",
    title: "TATA GenAI Powered Data Analytics Job Simulation",
    platform: "Forage",
    completedOn: "14 June 2026",
    skills: [
      "Exploratory Data Analysis",
      "Risk Profiling",
      "AI-powered Analytics",
      "Business Reporting",
      "Collections Strategy",
      "Data Storytelling",
    ],
    image: "/certificates/tata-genai-analytics.jpg",
    linkedinUrl:
      "https://www.linkedin.com/feed/update/urn:li:activity:7471880633498136578/",
  },
];

// Legacy short-form credentials, still shown alongside the certification cards above.
// These are real completed certifications — kept separate from the AWS learning
// content elsewhere on the site, which is practice, not a certification.
export const achievements = [
  {
    title: "Microsoft Azure Fundamentals",
    org: "Microsoft",
  },
  {
    title: "Google Cloud AI",
    org: "Google Cloud",
  },
  {
    title: "TCS iON Career Edge — Young Professional",
    org: "Tata Consultancy Services",
  },
  {
    title: "GeeksforGeeks — Python Programming",
    org: "GeeksforGeeks",
  },
];

export const cloudLearningNote =
  "AWS is currently hands-on learning and practice, not yet a certification. Progress is documented in the AWS Learning Journey and Learning in Public sections below — an AWS certification badge will appear here the moment one is earned.";

export type FeaturedRepo = {
  name: string;
  title: string;
  description: string;
  tags: string[];
  url: string;
};

// The four AWS repositories, in display order. Descriptions are written from
// each repository's README (not the GitHub "About" tagline, which for the
// full-stack repo lists services its README does not document).
const featuredRepoDescriptions: Record<string, string> = {
  "terraform-three-tier":
    "Modular Terraform infrastructure for a three-tier AWS application: networking, bastion, frontend and backend launch templates, Auto Scaling Groups, separate ALBs and a private RDS MySQL database, with dev, test and prod entry points. Includes a screenshot gallery.",
  "aws-ecommerce":
    "Flipkart-style e-commerce app on EC2 with an RDS MySQL backend, ALB + ACM HTTPS, a Route 53 custom domain and an Nginx reverse proxy. Includes step-by-step deployment docs and screenshots.",
  "aws-monitoring":
    "Prometheus, Grafana and Node Exporter on EC2 with a CloudWatch data source, plus Alertmanager → PagerDuty alerting with alert and recovery testing.",
  "aws-full-stack":
    "UserFlow CRUD app on a three-tier AWS architecture: frontend and Flask backend on EC2 behind ALBs, an RDS MySQL data tier, and a custom domain via Route 53.",
};

// Display order: the five AWS projects (Terraform first), then the Terraform
// practice repository last.
export const featuredRepos: FeaturedRepo[] = [
  ...awsProjects.map((p) => ({
    name: p.github.split("/").pop() ?? p.name,
    title: p.name,
    description: featuredRepoDescriptions[p.id] ?? p.summary,
    tags: [...(p.iac ?? []), ...(p.cicd ?? []), ...p.awsServices],
    url: p.github,
  })),
  {
    name: terraformPractice.github.split("/").pop() ?? terraformPractice.name,
    title: terraformPractice.name,
    description: terraformPractice.summary,
    tags: terraformPractice.tags,
    url: terraformPractice.github,
  },
];

// Repos already shown elsewhere on the page; excluded from the live
// "Learning Journey" practice-repository list so it stays about practice repos.
export const practiceExcludedRepoNames = [
  ...featuredRepos.map((r) => r.name),
  "DeepFake-Detection-System",
  "Student-Information-Management-System",
  "django-currency-converter",
];

// Fallback list shown if the live GitHub API call fails or is rate-limited.
export const learningRepoFallback = [
  {
    name: "HTML-CSS-Fundamentals",
    description: "Practice repository covering core HTML & CSS concepts.",
    url: "https://github.com/VENKATASUBBARAO13/HTML-CSS-Fundamentals",
  },
  {
    name: "python-fundamentals-programs",
    description: "Small Python programs written while learning core language concepts.",
    url: "https://github.com/VENKATASUBBARAO13/python-fundamentals-programs",
  },
  {
    name: "MySQL-30-Days-Student-Management-System",
    description: "A 30-day MySQL practice build of a student management schema.",
    url: "https://github.com/VENKATASUBBARAO13/MySQL-30-Days-Student-Management-System",
  },
];
