"use client";

import { motion } from "framer-motion";
import {
  Cloud,
  ShieldCheck,
  Layers,
  GitBranch,
  Container,
  Activity,
  Zap,
  Terminal,
  BadgeCheck,
  RefreshCw,
} from "lucide-react";
import { profile } from "@/lib/data";
import { awsProjects } from "@/lib/aws-data";
import AnimatedCounter from "./AnimatedCounter";

const pillars = [
  {
    icon: Cloud,
    label: "AWS Cloud & Infrastructure",
    skills: ["EC2", "S3", "VPC", "IAM", "RDS", "DynamoDB", "Lambda", "API Gateway", "CloudFront", "Route 53", "CloudTrail", "AWS Config"],
  },
  {
    icon: ShieldCheck,
    label: "Networking & Security",
    skills: ["CIDR", "Public/Private Subnets", "Multi-AZ", "Route Tables", "IGW", "NAT Gateway", "Security Groups", "VPC Endpoints", "VPC Peering", "Bastion Host", "WAF", "ACM"],
  },
  {
    icon: Layers,
    label: "Load Balancing & High Availability",
    skills: ["ALB", "Target Groups", "Health Checks", "Listener Rules", "Path-Based Routing", "Host-Based Routing", "Weighted Target Groups", "Sticky Sessions", "Cross-Zone Load Balancing", "ASG", "Launch Templates", "AMIs"],
  },
  {
    icon: GitBranch,
    label: "Infrastructure as Code & CI/CD",
    skills: ["Terraform", "Terraform Modules", "Variables", "Outputs", "Environment Configurations", "Jenkins", "GitHub Actions", "Maven", "CI/CD Pipelines", "Build Automation", "GitHub Actions OIDC"],
  },
  {
    icon: Container,
    label: "Containerization & Orchestration",
    skills: ["Docker", "Docker Images", "Docker Containers", "Dockerfile", "Kubernetes", "Kubernetes Deployments", "Kubernetes Services", "Container Orchestration"],
  },
  {
    icon: Activity,
    label: "Monitoring & Observability",
    skills: ["CloudWatch", "CloudWatch Logs", "CloudWatch Agent", "CloudWatch Alarms", "Prometheus", "Node Exporter", "Grafana", "Alertmanager", "PagerDuty", "Infrastructure Monitoring", "Alerting"],
  },
  {
    icon: BadgeCheck,
    label: "Code Quality",
    skills: ["SonarQube", "Static Code Analysis", "Code Quality Checks"],
  },
  {
    icon: RefreshCw,
    label: "GitOps & Continuous Delivery",
    skills: ["Argo CD", "GitOps"],
  },
  {
    icon: Zap,
    label: "Serverless & Cloud Automation",
    skills: ["AWS Lambda", "Python/Boto3", "EventBridge", "S3 Automation", "Automated Log Archival", "Event-Driven Workflows", "Serverless Automation"],
  },
  {
    icon: Terminal,
    label: "Linux & Deployment Operations",
    skills: ["Linux", "Amazon Linux", "Nginx", "systemd", "AWS CLI", "SSH", "EC2 Deployment", "Bastion Host", "AWS Systems Manager", "Linux Troubleshooting"],
  },
];

// Computed from the real project data in lib/aws-data.ts, so these numbers
// can never drift away from what the featured repositories actually show.
const awsServicesAcrossProjects = new Set(awsProjects.flatMap((p) => p.awsServices)).size;

const stats = [
  { value: 7, decimals: 0, label: "AWS Projects on GitHub" },
  { value: awsServicesAcrossProjects, decimals: 0, label: "AWS Services Used Across Projects" },
  { value: 8.18, decimals: 2, label: "CGPA" },
  { value: 2026, decimals: 0, label: "Graduation Year" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="container-px">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
          className="grid grid-cols-1 gap-16 lg:grid-cols-[0.9fr_1.1fr]"
        >
          <motion.div variants={fadeUp} transition={{ duration: 0.6 }}>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              About
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-secondary dark:text-white sm:text-4xl">
              AWS Cloud & DevOps Engineer.
            </h2>
            {profile.aboutParagraphs.map((para, i) => (
              <p
                key={i}
                className={`${i === 0 ? "mt-6" : "mt-4"} text-base leading-relaxed text-ink-soft dark:text-slate-400`}
              >
                {para}
              </p>
            ))}

            <div className="mt-10 grid grid-cols-2 gap-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-3xl font-semibold text-secondary dark:text-white">
                    <AnimatedCounter value={s.value} decimals={s.decimals} />
                  </div>
                  <p className="mt-1 text-xs text-ink-faint">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={{ show: { transition: { staggerChildren: 0.1 } } }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2"
          >
            {pillars.map((p) => (
              <motion.div
                key={p.label}
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="group h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-card transition-shadow hover:shadow-cardHover dark:border-slate-700 dark:bg-surface-cardDark"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <p.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-secondary dark:text-white">
                  {p.label}
                </h3>
                <p className="mt-1.5 text-sm text-ink-soft dark:text-slate-400">
                  {p.skills.join(", ")}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
