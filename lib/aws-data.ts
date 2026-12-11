// All AWS / Cloud Engineering content lives here, separate from the general
// portfolio data in lib/data.ts.
//
// STATUS CONVENTION used throughout this file:
//   "practiced" = a hands-on exercise or lab.
//   "completed" = a finished learning topic, module or project.
// There is deliberately no "learning" / "in progress" state: every skill and
// lab listed on the site has been completed.
//
// EVIDENCE RULE for project descriptions: project cards only describe what the
// featured GitHub README documents. Infrastructure that is defined in
// Terraform code is described as such, not as "deployed", unless the README
// shows it deployed.

export type SkillStatus = "practiced" | "completed";

export const statusLabel: Record<SkillStatus, string> = {
  practiced: "Practiced",
  completed: "Completed",
};

export const repoUrls = {
  kubernetesEcommerce:
    "https://github.com/VENKATASUBBARAO13/kubernetes-veeraops-ecommerce-microservices-app",
  devopsAutomation:
    "https://github.com/VENKATASUBBARAO13/AWS-DevOps-Deployment-Automation",
  serverlessEcommerce:
    "https://github.com/VENKATASUBBARAO13/AWS-Serverless-Ecommerce-Project",
  kubernetesPractice: "https://github.com/VENKATASUBBARAO13/Kubernetes-practice",
  allRepositories: "https://github.com/VENKATASUBBARAO13?tab=repositories",
  terraformThreeTier:
    "https://github.com/VENKATASUBBARAO13/Module-Three-Tier-Terraform-Project",
  terraformPractice: "https://github.com/VENKATASUBBARAO13/Terraform-practice",
  githubActionsDeploy:
    "https://github.com/VENKATASUBBARAO13/aws-python-app-github-actions-deployment",
  githubActionsTerraform:
    "https://github.com/VENKATASUBBARAO13/github-actions-tf-testing",
  ecommerce:
    "https://github.com/VENKATASUBBARAO13/AWS_PROJECT_FLIPKART_APPLICATION_WITH_RDS",
  monitoring:
    "https://github.com/VENKATASUBBARAO13/AWS-EC2-Monitoring-and-Alerting-Project",
  logAutomation:
    "https://github.com/VENKATASUBBARAO13/AWS-EC2-Log-Automation-and-S3-Archival-Project",
  fullStack:
    "https://github.com/VENKATASUBBARAO13/AWS-Full-Stack-Web-Application-Project",
} as const;

/* -------------------------------------------------------------------------- */
/* AWS & Cloud Skills                                                         */
/* -------------------------------------------------------------------------- */

export type SkillItem = { name: string; status: SkillStatus };

export type AwsSkillCategory = {
  id: string;
  emoji: string;
  title: string;
  items: SkillItem[];
  /** Render as a two-column-wide card (used for the longer Infrastructure as Code list). */
  wide?: boolean;
};

const P = (name: string): SkillItem => ({ name, status: "practiced" });

export const awsSkillCategories: AwsSkillCategory[] = [
  {
    id: "fundamentals",
    emoji: "☁️",
    title: "AWS Fundamentals",
    items: [
      P("AWS Global Infrastructure"),
      P("Regions and Availability Zones"),
      P("Shared Responsibility Model"),
      P("AWS Management Console"),
    ],
  },
  {
    id: "compute-storage",
    emoji: "🖥️",
    title: "Compute and Storage",
    items: [
      P("Amazon EC2"),
      P("AMIs"),
      P("EBS"),
      P("Amazon S3"),
      P("Bucket Policies"),
      P("Storage Classes"),
    ],
  },
  {
    id: "networking",
    emoji: "🌐",
    title: "Networking",
    items: [
      P("Amazon VPC"),
      P("CIDR"),
      P("Public and Private Subnets"),
      P("Route Tables"),
      P("Internet Gateway"),
      P("NAT Gateway"),
      P("Security Groups"),
      P("VPC Endpoints"),
      P("VPC Peering"),
      P("Amazon Route 53"),
    ],
  },
  {
    id: "security",
    emoji: "🔐",
    title: "Identity and Security",
    items: [
      P("AWS IAM"),
      P("IAM Roles and Policies"),
      P("IAM Users and Groups"),
      P("Least Privilege"),
      P("AWS WAF"),
      P("AWS Certificate Manager (ACM)"),
    ],
  },
  {
    id: "databases",
    emoji: "🗄️",
    title: "Databases",
    items: [
      P("Amazon RDS"),
      P("MySQL"),
      P("Database Connectivity"),
      P("Backups"),
      P("Amazon DynamoDB"),
    ],
  },
  {
    id: "high-availability",
    emoji: "⚖️",
    title: "Load Balancing and High Availability",
    items: [
      P("Application Load Balancer (ALB)"),
      P("Target Groups"),
      P("Health Checks"),
      P("Auto Scaling Groups"),
      P("Launch Templates"),
      P("Multi-AZ concepts"),
    ],
  },
  {
    id: "monitoring",
    emoji: "📊",
    title: "Monitoring and Auditing",
    items: [
      P("Amazon CloudWatch"),
      P("CloudWatch Logs"),
      P("CloudWatch Agent"),
      P("AWS CloudTrail"),
      P("AWS Config"),
      P("Prometheus"),
      P("Grafana"),
      P("Node Exporter"),
      P("Alertmanager"),
      P("PagerDuty"),
    ],
  },
  {
    id: "serverless",
    emoji: "⚡",
    title: "Serverless and Integration",
    items: [
      P("AWS Lambda"),
      P("Amazon EventBridge"),
      P("Amazon API Gateway"),
      P("Boto3"),
      P("S3 log archival workflow"),
    ],
  },
  {
    id: "content-delivery",
    emoji: "🚚",
    title: "Content Delivery",
    items: [P("Amazon CloudFront")],
  },
  {
    // Jenkins and Maven are completed skills. GitHub Actions is also shown in
    // two repositories (see awsProjects); no repository shows Jenkins or Maven,
    // so those two are deliberately not tagged on any project.
    id: "cicd-devops",
    emoji: "🔄",
    title: "CI/CD and DevOps",
    items: [
      P("Jenkins"),
      P("GitHub Actions"),
      P("Maven"),
      P("Docker"),
      P("Kubernetes"),
      P("SonarQube"),
      P("CI/CD"),
      P("Build Automation"),
      P("Pipeline Automation"),
    ],
  },
  {
    // The command items below match the workflow documented in the
    // Module-Three-Tier-Terraform-Project README (init, fmt, validate, plan,
    // and a staged apply).
    id: "infrastructure-as-code",
    emoji: "🧱",
    title: "Infrastructure as Code",
    wide: true,
    items: [
      P("Terraform"),
      P("Terraform Modules"),
      P("Input Variables and Outputs"),
      P("Reusable infrastructure components"),
      P("Environment-specific configurations"),
      P("terraform init"),
      P("terraform fmt"),
      P("terraform validate"),
      P("terraform plan"),
      P("terraform apply"),
      P("AWS infrastructure provisioning"),
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* AWS Cloud Projects                                                         */
/* -------------------------------------------------------------------------- */

export type AwsProject = {
  id: string;
  name: string;
  summary: string;
  /** One-line request/data flow, taken from the repository's architecture. */
  architecture: string;
  highlights: string[];
  /** Infrastructure-as-Code tools confirmed by the README (shown first). */
  iac?: string[];
  /** CI/CD tools confirmed by workflow files in the repository. */
  cicd?: string[];
  /** AWS services confirmed by the repository README. */
  awsServices: string[];
  /** Other technologies / features confirmed by the README. */
  tools: string[];
  status?: "Completed" | "In Progress";
  github: string;
  /** Screenshot or architecture diagram taken from the repository. */
  image?: { src: string; alt: string };
};

// Order matters: this is the order shown on the site.
export const awsProjects: AwsProject[] = [
  {
    // Source: repository README, EKS-Terraform/, k8s-argocd/, efk-stack/,
    // grafana-prometheous/ and .github/workflows (application-build, infra-eks).
    id: "kubernetes-ecommerce",
    name: "Kubernetes E-Commerce Microservices Deployment",
    summary:
      "A microservices e-commerce application on Amazon EKS: 19 Nginx-served storefront services and a Python Flask backend, each containerized with Docker, published to Amazon ECR and delivered to the cluster GitOps-style with GitHub Actions and Argo CD.",
    architecture:
      "GitHub Actions → Docker images → Amazon ECR → manifest update → Argo CD → Amazon EKS (Ingress-Nginx → frontend services → Flask backend) → Amazon RDS MySQL",
    highlights: [
      "Terraform provisions the EKS cluster, managed node group and add-ons (VPC CNI, CoreDNS, kube-proxy, EBS CSI) in a VPC with public and private subnets and a NAT Gateway, plus an RDS MySQL instance; state is kept in S3",
      "GitHub Actions workflow runs Terraform validate and plan, then applies the saved plan; a second workflow builds and pushes images to ECR and commits the updated image tags",
      "Argo CD Application manifests sync each frontend service, the backend and the logging stack into the cluster",
      "Kubernetes Deployments, ClusterIP Services, ConfigMaps and an Ingress routed through Ingress-Nginx",
      "Observability with an EFK stack (Elasticsearch, Fluent Bit, Kibana) and Prometheus and Grafana installed via the kube-prometheus-stack Helm chart",
    ],
    iac: ["Terraform"],
    cicd: ["GitHub Actions", "Argo CD"],
    awsServices: ["Amazon EKS", "Amazon ECR", "RDS", "VPC", "IAM", "S3"],
    tools: ["Kubernetes", "Docker", "Ingress-Nginx", "Helm", "Prometheus", "Grafana", "Elasticsearch", "Kibana", "Flask", "Nginx"],
    status: "Completed",
    github: repoUrls.kubernetesEcommerce,
    image: {
      src: "/images/projects/kubernetes-ecommerce.webp",
      alt: "Storefront of the Kubernetes e-commerce microservices application",
    },
  },
  {
    // Source: repository README, terraform/, .github/workflows, scripts/, monitoring/.
    id: "aws-devops-automation",
    name: "AWS DevOps Deployment Automation",
    summary:
      "FoodRush, a three-tier food-ordering app (React and Nginx, Node.js and Express, Amazon RDS MySQL), deployed to EC2 by an automated pipeline: Terraform provisions the infrastructure, GitHub Actions tests the code and enforces a SonarQube Quality Gate, and Docker images move through Amazon ECR to EC2 via AWS Systems Manager.",
    architecture:
      "GitHub Actions → Terraform (EC2, RDS, IAM) → tests → SonarQube Quality Gate → Docker builds → Amazon ECR → SSM Run Command → EC2 (Docker Compose) → RDS MySQL",
    highlights: [
      "Five GitHub Actions workflows: full environment setup (fresh or resume), Terraform plan/apply/destroy, SonarQube analysis, build-and-push, and deploy",
      "Terraform with private S3 remote state provisions separate application and SonarQube EC2 instances (Amazon Linux 2023), a non-public RDS MySQL database, IAM roles and security groups",
      "Vitest and React Testing Library coverage feeds a SonarQube Quality Gate; Docker multi-stage images are built and pushed to ECR with commit-SHA tags only when the gate passes",
      "Deployment through SSM Run Command and Docker Compose, with Node Exporter, Prometheus and Grafana on the host and an automatically created CloudWatch dashboard",
      "Deployed and tested in a Pluralsight AWS sandbox; a clean end-to-end fresh run with the final fixes is still to be validated",
    ],
    iac: ["Terraform"],
    cicd: ["GitHub Actions"],
    awsServices: ["EC2", "RDS", "Amazon ECR", "IAM", "Systems Manager", "CloudWatch", "S3"],
    tools: ["Docker", "Docker Compose", "SonarQube", "Prometheus", "Grafana", "React", "Node.js", "Nginx"],
    status: "In Progress",
    github: repoUrls.devopsAutomation,
  },
  {
    // Source: repository README, terraform/, services/ and .github/workflows.
    id: "aws-serverless-ecommerce",
    name: "AWS Serverless E-Commerce Application",
    summary:
      "CloudCart, a serverless storefront: a private S3 frontend served through CloudFront, an API Gateway HTTP API backed by Python Lambda functions for products, cart and orders, and DynamoDB for persistence, all provisioned with Terraform and deployed through GitHub Actions.",
    architecture:
      "Browser → AWS WAF → CloudFront → private S3 frontend; Browser → API Gateway → Lambda (products, cart, orders) → DynamoDB",
    highlights: [
      "Terraform defines API Gateway, three Lambda functions, DynamoDB tables (via a reusable module), IAM roles, the private S3 bucket and CloudFront with Origin Access Control",
      "GitHub Actions workflows validate and deploy Terraform, seed the product catalog, sync the frontend to S3 and invalidate the CloudFront cache",
      "AWS WAF web ACL on CloudFront, configured in the console, with CloudWatch for Lambda logs and WAF traffic monitoring",
      "Deployed in a Pluralsight AWS sandbox with product search, filtering, cart and order tracking",
    ],
    iac: ["Terraform"],
    cicd: ["GitHub Actions"],
    awsServices: ["Lambda", "API Gateway", "DynamoDB", "S3", "CloudFront", "AWS WAF", "IAM", "CloudWatch"],
    tools: ["Python", "JavaScript"],
    status: "Completed",
    github: repoUrls.serverlessEcommerce,
  },
  {
    id: "terraform-three-tier",
    name: "Modular Three-Tier AWS Infrastructure with Terraform",
    summary:
      "Built a modular Terraform infrastructure project for a three-tier AWS application. Organized networking, frontend and backend compute, load balancing, Auto Scaling, and a private RDS MySQL database into reusable modules, with separate environment configurations for dev, test, and prod.",
    architecture:
      "Internet → Frontend ALB → Frontend ASG → Backend ALB → Backend ASG → RDS MySQL (private subnets)",
    highlights: [
      "Reusable Terraform modules separate networking, bastion, frontend, backend, load balancing, Auto Scaling and database components",
      "VPC networking with public and private subnets across two Availability Zones, route tables, an Internet Gateway and a NAT Gateway",
      "Frontend and backend EC2 launch templates and Auto Scaling Groups behind separate frontend and backend Application Load Balancers",
      "A private RDS MySQL database with a DB subnet group, plus a bastion host for controlled administrative access",
      "Separate dev, test and prod entry points; documented workflow of init, fmt, validate and plan, with a staged targeted apply",
      "README screenshots show Terraform plan and apply output, the Auto Scaling Groups and ALBs, and the application reached through the frontend ALB and a custom domain",
    ],
    iac: ["Terraform"],
    awsServices: ["VPC", "EC2", "ALB", "Auto Scaling", "RDS"],
    tools: ["Security Groups", "Bastion Host"],
    status: "Completed",
    github: repoUrls.terraformThreeTier,
    image: {
      src: "/images/projects/terraform-three-tier.webp",
      alt: "Three-tier application reached through the frontend Application Load Balancer",
    },
  },
  {
    id: "aws-ecommerce",
    name: "AWS E-Commerce Application Deployment",
    summary:
      "A Flipkart-style e-commerce application deployed on AWS with separate frontend and backend EC2 servers, a managed RDS MySQL database, and an HTTPS Application Load Balancer behind a Route 53 custom domain.",
    architecture:
      "Route 53 → HTTPS ALB (ACM) → Frontend EC2 / Nginx → Backend EC2 / Flask → RDS MySQL",
    highlights: [
      "ALB terminates HTTPS with an ACM certificate and forwards to a target group holding the frontend EC2",
      "Nginx serves the frontend and reverse-proxies /api to the Flask backend on port 5000",
      "RDS MySQL placed through a DB subnet group and opened on port 3306 only to the backend security group",
      "Tested end to end: registration, email OTP, cart, order, database update and order-confirmation email",
    ],
    awsServices: ["EC2", "RDS", "VPC", "ALB", "ACM", "Route 53"],
    tools: ["Nginx", "Flask", "MySQL", "SMTP email OTP"],
    status: "Completed",
    github: repoUrls.ecommerce,
  },
  {
    id: "aws-monitoring",
    name: "AWS EC2 Monitoring & Alerting Project",
    summary:
      "A two-instance EC2 monitoring stack: a monitored Linux host exposing metrics through Node Exporter, and a monitoring host running Prometheus, Alertmanager and Grafana, with alerts routed to PagerDuty.",
    architecture:
      "Node Exporter (monitored EC2) → Prometheus → Alertmanager → PagerDuty; Prometheus + CloudWatch → Grafana",
    highlights: [
      "Node Exporter metrics scraped by Prometheus; dashboards cover CPU, memory, filesystem, network and uptime",
      "Grafana uses both Prometheus and CloudWatch data sources, with IAM-based CloudWatch read access",
      "Prometheus alert rules (including InstanceDown) delivered through Alertmanager to PagerDuty",
      "Validated by stopping Node Exporter, confirming the target went DOWN and the incident fired, then restoring it and verifying recovery",
    ],
    awsServices: ["EC2", "CloudWatch", "IAM"],
    tools: ["Prometheus", "Grafana", "Node Exporter", "Alertmanager", "PagerDuty"],
    status: "Completed",
    github: repoUrls.monitoring,
    image: {
      src: "/images/projects/ec2-monitoring-architecture.svg",
      alt: "Architecture diagram of the EC2 monitoring and alerting setup",
    },
  },
  {
    id: "aws-full-stack",
    name: "AWS Full-Stack Web Application Deployment",
    summary:
      "UserFlow, a user-management CRUD application deployed as a three-tier architecture: frontend and Flask backend on separate EC2 instances behind Application Load Balancers, with Amazon RDS MySQL as the data tier.",
    architecture:
      "Route 53 → Frontend ALB → Frontend EC2 / Nginx → Backend ALB → Backend EC2 / Flask → RDS MySQL",
    highlights: [
      "Presentation, application and data tiers separated across frontend EC2, backend EC2 and RDS MySQL inside a VPC",
      "Nginx serves the frontend and reverse-proxies /users API calls to the backend",
      "Flask REST API for listing, adding, updating and deleting users, backed by RDS MySQL",
      "Security groups and IAM control access; add, update and delete flows verified through the ALB and the custom domain",
    ],
    awsServices: ["VPC", "EC2", "ALB", "RDS", "Route 53", "IAM"],
    tools: ["Nginx", "Flask", "MySQL", "JavaScript"],
    status: "Completed",
    github: repoUrls.fullStack,
  },
];

// Secondary resource — deliberately NOT part of `awsProjects`. The repository
// has no README or description; it contains seven day-by-day practice folders
// (Day-1-practicing … Day-7-practicing), so the summary says only that.
export const terraformPractice = {
  name: "Terraform Practice & Infrastructure as Code",
  summary:
    "A day-by-day Terraform practice repository: seven folders (Day 1 to Day 7) of hands-on Infrastructure as Code exercises.",
  tags: ["Terraform", "Infrastructure as Code"],
  github: repoUrls.terraformPractice,
};

// Source: repository README and its day-by-day folders (Day 1 to Day 19).
export const kubernetesPractice = {
  name: "Kubernetes Practice",
  summary:
    "A day-by-day Kubernetes practice repository with YAML manifests and notes covering Pods, ReplicaSets, Deployments and rollout strategies, Services and Ingress, autoscaling, scheduling, RBAC and service accounts, probes and resource limits, StatefulSets, Helm, Argo CD GitOps, monitoring, and Amazon EKS with Terraform.",
  tags: ["Kubernetes", "Helm", "Argo CD", "Amazon EKS"],
  github: repoUrls.kubernetesPractice,
};

/* -------------------------------------------------------------------------- */
/* AWS Learning Journey                                                       */
/* -------------------------------------------------------------------------- */

export type JourneyLink = { label: string; url: string };

export type JourneyStep = {
  title: string;
  /** Technologies shown in the featured repositories. */
  demonstrated: string[];
  /** Other topics completed as part of this milestone. */
  completed: string[];
  links?: JourneyLink[];
};

// Step numbers are generated from the array order, so inserting a milestone
// never needs manual renumbering.
export const awsJourney: JourneyStep[] = [
  {
    title: "Cloud Fundamentals",
    demonstrated: ["AWS Management Console", "Regions & Availability Zones"],
    completed: ["Cloud computing concepts", "AWS Global Infrastructure", "Shared Responsibility Model"],
  },
  {
    title: "IAM & Security",
    demonstrated: ["IAM roles & policies", "Security Groups", "Secrets kept out of Git"],
    completed: ["IAM users & groups", "Least privilege"],
  },
  {
    title: "EC2 & Compute",
    demonstrated: [
      "Amazon Linux EC2 instances",
      "Nginx",
      "systemd services",
      "SSH & Linux troubleshooting",
    ],
    completed: ["AMIs", "EBS", "Key pairs"],
  },
  {
    title: "S3 & Storage",
    demonstrated: [
      "Private S3 buckets",
      "Block Public Access",
      "Bucket policies",
      "Log archival to S3",
    ],
    completed: ["Storage classes"],
  },
  {
    title: "VPC & Networking",
    demonstrated: [
      "VPC",
      "Public & private subnets",
      "Route tables",
      "Internet Gateway",
      "NAT Gateway",
      "RDS DB subnet groups",
      "Security group chaining",
    ],
    completed: ["CIDR planning", "VPC Endpoints", "VPC Peering"],
  },
  {
    title: "DNS, HTTPS & Load Balancing",
    demonstrated: [
      "Route 53 alias records",
      "ACM certificates",
      "HTTPS listener on an ALB",
      "Application Load Balancer",
      "Target Groups & health checks",
    ],
    completed: ["Path-based routing", "Host-based routing", "Sticky sessions"],
  },
  {
    title: "High Availability & Auto Scaling",
    demonstrated: [
      "Separate load-balanced frontend and backend tiers",
      "Auto Scaling Groups",
      "Launch templates",
      "Subnets across two Availability Zones",
    ],
    completed: ["Multi-AZ architecture", "Cross-AZ load balancing"],
  },
  {
    title: "RDS & Databases",
    demonstrated: [
      "Amazon RDS MySQL",
      "EC2-to-RDS connectivity",
      "Schema import",
      "CRUD against RDS",
    ],
    completed: ["RDS backups", "Multi-AZ concepts", "DynamoDB"],
  },
  {
    title: "Infrastructure as Code with Terraform",
    demonstrated: [
      "Module-based infrastructure",
      "Networking (VPC) module",
      "Frontend & backend modules",
      "Database module",
      "Load balancing & Auto Scaling modules",
      "dev, test & prod entry points",
      "init, fmt, validate & plan workflow",
      "Staged targeted apply",
    ],
    completed: [
      "Terraform fundamentals",
      "Configuration files",
      "Providers & resources",
      "Input variables & outputs",
    ],
    links: [
      { label: "Modular Three-Tier Terraform Project", url: repoUrls.terraformThreeTier },
      { label: "Terraform Practice (Day 1–7)", url: repoUrls.terraformPractice },
    ],
  },
  {
    title: "CI/CD with Jenkins, GitHub Actions & Maven",
    demonstrated: [
      "GitHub Actions workflows",
      "Terraform plan/apply in GitHub Actions",
      "Approval-gated production environment",
      "EC2 deployment over SSH, Bastion Host and SSM",
    ],
    completed: [
      "Jenkins fundamentals & CI/CD",
      "Maven build automation",
      "Docker containerization fundamentals",
      "SonarQube code-quality analysis",
      "Integrating CI/CD workflows with AWS projects",
    ],
    links: [
      { label: "Terraform CI/CD with GitHub Actions", url: repoUrls.githubActionsTerraform },
      { label: "Python App Deployment with GitHub Actions", url: repoUrls.githubActionsDeploy },
    ],
  },
  {
    // Demonstrated = shown in the Kubernetes and AWS DevOps Deployment
    // Automation repositories. Jenkins and Maven appear in no repository, so
    // they stay under completed study topics.
    title: "DevOps Technologies",
    demonstrated: [
      "Linux",
      "Git and GitHub",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "Terraform",
      "SonarQube",
      "CI/CD",
      "Infrastructure as Code",
      "Containerization",
      "Build and Pipeline Automation",
    ],
    completed: ["Jenkins", "Maven"],
    links: [
      { label: "Kubernetes E-Commerce Microservices", url: repoUrls.kubernetesEcommerce },
      { label: "AWS DevOps Deployment Automation", url: repoUrls.devopsAutomation },
    ],
  },
  {
    title: "Monitoring & Logging",
    demonstrated: [
      "CloudWatch Agent & Logs",
      "Prometheus",
      "Node Exporter",
      "Grafana + CloudWatch data source",
      "Alertmanager & PagerDuty",
      "Alert & recovery testing",
    ],
    completed: ["CloudWatch alarms"],
  },
  {
    title: "Serverless Automation",
    demonstrated: [
      "AWS Lambda (Python/Boto3)",
      "EventBridge scheduled rule",
      "S3 log archival",
    ],
    completed: ["API Gateway", "S3 event notifications"],
  },
  {
    title: "Cloud Delivery & Auditing",
    demonstrated: [],
    completed: ["CloudFront", "CloudTrail", "AWS WAF", "AWS Config"],
  },
  {
    title: "AWS Project Implementations",
    demonstrated: [],
    completed: [],
    links: awsProjects.map((p) => ({ label: p.name, url: p.github })),
  },
];

/* -------------------------------------------------------------------------- */
/* AWS Hands-On Practice (labs)                                               */
/* -------------------------------------------------------------------------- */

export type AwsLab = {
  service: string;
  description: string;
  tags: string[];
  status: SkillStatus;
  /** Link to the README that documents this practice, where one exists. */
  repoUrl?: string;
  /** Overrides the default "View project README" link text. */
  repoLabel?: string;
};

export const awsLabs: AwsLab[] = [
  {
    service: "Modular Three-Tier AWS Infrastructure with Terraform",
    description:
      "Built a modular Terraform project to organize AWS infrastructure for a three-tier application, including VPC networking, public and private subnets, load balancers, EC2 launch templates, Auto Scaling Groups, a private RDS MySQL database, and separate dev, test, and prod environment configurations.",
    tags: [
      "Terraform",
      "Infrastructure as Code",
      "AWS",
      "VPC",
      "EC2",
      "ALB",
      "Auto Scaling",
      "RDS MySQL",
    ],
    status: "completed",
    repoUrl: repoUrls.terraformThreeTier,
  },
  {
    service: "CI/CD Pipeline Automation with Jenkins & GitHub Actions",
    description:
      "Practiced CI/CD workflows using Jenkins and GitHub Actions, with Maven for Java application builds and automated pipeline execution.",
    tags: ["Jenkins", "GitHub Actions", "Maven", "CI/CD", "Git", "GitHub"],
    status: "practiced",
    repoUrl: repoUrls.githubActionsTerraform,
    repoLabel: "View GitHub Actions project",
  },
  {
    service: "DevOps Technologies",
    description:
      "Hands-on DevOps exercises across Linux, Git, containers, Kubernetes, CI/CD pipelines, Infrastructure as Code and code-quality analysis, applied in the Kubernetes e-commerce and AWS DevOps deployment projects.",
    tags: [
      "Linux Administration",
      "Git and GitHub",
      "Docker Images and Containers",
      "Dockerfile",
      "Kubernetes Fundamentals",
      "Kubernetes Deployments and Services",
      "Jenkins Pipelines",
      "GitHub Actions Workflows",
      "Maven Build Automation",
      "Terraform Infrastructure Automation",
      "SonarQube Code Quality Analysis",
      "CI/CD Pipeline Automation",
    ],
    status: "practiced",
    repoUrl: repoUrls.kubernetesEcommerce,
    repoLabel: "View Kubernetes project",
  },
  {
    service: "Docker & SonarQube — Containerization and Code Quality",
    description:
      "Practiced Docker fundamentals for packaging applications into containers and explored SonarQube code-quality analysis as part of a DevOps workflow.",
    tags: ["Docker", "Containers", "Images", "SonarQube", "Static Code Analysis", "Code Quality"],
    status: "practiced",
  },
  {
    service: "Terraform CI/CD with GitHub Actions",
    description:
      "Built a GitHub Actions workflow that runs Terraform validate and plan, then applies the saved plan only after a required reviewer approves the protected production environment.",
    tags: ["GitHub Actions", "Terraform", "Approval Gate", "VPC"],
    status: "practiced",
    repoUrl: repoUrls.githubActionsTerraform,
  },
  {
    service: "EC2 deployment with GitHub Actions",
    description:
      "Deployed a Flask application to EC2 with GitHub Actions three ways — public SSH, a Bastion Host to a private instance, and AWS Systems Manager Run Command — each followed by a health-endpoint check.",
    tags: ["GitHub Actions", "EC2", "Bastion Host", "Systems Manager"],
    status: "practiced",
    repoUrl: repoUrls.githubActionsDeploy,
  },
  {
    service: "EC2 launch & security groups",
    description:
      "Launched and configured Amazon Linux EC2 instances as frontend, backend, monitoring and log-source servers, controlling access with security groups. Also practiced AMIs and EBS as part of EC2 fundamentals.",
    tags: ["EC2", "Amazon Linux", "Security Groups"],
    status: "practiced",
    repoUrl: repoUrls.ecommerce,
  },
  {
    service: "S3 buckets, policies & access",
    description:
      "Created a private S3 bucket with Block Public Access enabled, wrote a bucket policy allowing CloudWatch Logs to export into it, and verified the archived log files. Also practiced S3 storage classes.",
    tags: ["S3", "Bucket Policy", "Block Public Access"],
    status: "practiced",
    repoUrl: repoUrls.logAutomation,
  },
  {
    service: "VPC & network layout",
    description:
      "Placed the internet-facing ALB in public subnets and RDS in a DB subnet group (private subnets where possible), scoping security groups per tier: ALB → frontend → backend → RDS. Also practiced CIDR planning, route tables, Internet and NAT Gateways, VPC Endpoints and VPC Peering.",
    tags: ["VPC", "Subnets", "Security Groups"],
    status: "practiced",
    repoUrl: repoUrls.ecommerce,
  },
  {
    service: "IAM roles & policies",
    description:
      "Attached the CloudWatchAgentServerPolicy to an EC2 role so the CloudWatch Agent can ship logs, and used IAM permissions for Grafana's CloudWatch read access. Also practiced IAM users, groups and least-privilege policy design.",
    tags: ["IAM Roles", "Policies", "Least Privilege"],
    status: "practiced",
    repoUrl: repoUrls.logAutomation,
  },
  {
    service: "ALB, Target Groups & health checks",
    description:
      "Put frontend and backend tiers behind Application Load Balancers with target groups and health checks, and tested the app through the ALB DNS name. Auto Scaling Groups and launch templates are covered in the Terraform three-tier project.",
    tags: ["ALB", "Target Groups", "Health Checks"],
    status: "practiced",
    repoUrl: repoUrls.fullStack,
  },
  {
    service: "Route 53 DNS & HTTPS with ACM",
    description:
      "Requested an ACM certificate, added an HTTPS (443) listener to the ALB, and pointed a custom domain at it with a Route 53 alias record.",
    tags: ["Route 53", "ACM", "HTTPS"],
    status: "practiced",
    repoUrl: repoUrls.ecommerce,
  },
  {
    service: "RDS MySQL connectivity",
    description:
      "Launched an RDS MySQL instance in a DB subnet group, tested connectivity from EC2 with the MySQL client, imported the schema, and ran a Flask CRUD API against it. Also practiced RDS backups.",
    tags: ["RDS", "MySQL", "Flask"],
    status: "practiced",
    repoUrl: repoUrls.fullStack,
  },
  {
    service: "CloudWatch Agent, Logs & metrics",
    description:
      "Installed and configured the CloudWatch Agent on Amazon Linux, verified log groups and streams, and viewed EC2 CPU metrics through Grafana's CloudWatch data source. Also practiced CloudWatch alarms.",
    tags: ["CloudWatch Agent", "Logs", "Metrics", "Alarms"],
    status: "practiced",
    repoUrl: repoUrls.logAutomation,
  },
  {
    service: "Prometheus, Grafana & Node Exporter",
    description:
      "Built a two-instance monitoring stack, wrote Prometheus alert rules, routed alerts through Alertmanager to PagerDuty, and tested the InstanceDown alert and recovery by stopping and restarting Node Exporter.",
    tags: ["Prometheus", "Grafana", "PagerDuty"],
    status: "practiced",
    repoUrl: repoUrls.monitoring,
  },
  {
    service: "Lambda, Boto3, EventBridge & S3 archival",
    description:
      "Wired an EventBridge schedule to a Python/Boto3 Lambda function that automates log archival to S3, alongside the manual CloudWatch Logs export path.",
    tags: ["Lambda", "Boto3", "EventBridge", "S3"],
    status: "practiced",
    repoUrl: repoUrls.logAutomation,
  },
  {
    service: "CloudTrail auditing",
    description:
      "Practiced reviewing AWS CloudTrail event history to understand recorded API activity and how audit events support security investigations and troubleshooting.",
    tags: ["CloudTrail", "Auditing", "Event History"],
    status: "practiced",
  },
  {
    service: "CloudFront distributions",
    description:
      "Completed hands-on learning and practice covering CloudFront distributions, origins, and HTTPS content delivery.",
    tags: ["CloudFront", "CDN", "HTTPS"],
    status: "completed",
  },
  {
    service: "DynamoDB & API Gateway",
    description:
      "Completed learning and practice covering DynamoDB NoSQL fundamentals and API Gateway integration patterns for serverless applications.",
    tags: ["DynamoDB", "API Gateway", "Serverless"],
    status: "completed",
  },
  {
    service: "AWS WAF & web security",
    description:
      "Practiced AWS web security concepts, including WAF protection, HTTPS with ACM, private RDS connectivity, and security-group rules scoped by application tier.",
    tags: ["AWS WAF", "ACM", "Web Security"],
    status: "practiced",
  },
];

/* -------------------------------------------------------------------------- */
/* Learning in Public                                                         */
/* -------------------------------------------------------------------------- */

export type LearningPost = {
  day: string;
  topic: string;
  linkedinUrl?: string;
};

// Real AWS learning posts — add the linkedinUrl once each post is live.
// Do not add day numbers or topics that haven't actually been posted yet.
export const learningInPublic: LearningPost[] = [
  { day: "AWS Day 01", topic: "Cloud Computing Fundamentals" },
  { day: "AWS Day 02", topic: "IAM" },
  { day: "AWS Day 03", topic: "EC2" },
  { day: "AWS Day 04", topic: "S3" },
  { day: "AWS Day 05", topic: "VPC" },
  { day: "AWS Day 06", topic: "RDS" },
];
