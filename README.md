# Ventrapragada Venkata Subbarao | Cloud & DevOps Portfolio

Personal portfolio showcasing hands-on AWS infrastructure, Terraform, CI/CD, and cloud monitoring projects. The site also documents my AWS labs, experience, education, and certifications.

[Live Portfolio](https://venkata-subbarao-portfolio.vercel.app) · [Resume](https://venkata-subbarao-portfolio.vercel.app/Resume_Bunny_AWS_.pdf) · [LinkedIn](https://www.linkedin.com/in/ventrapragada-venkata-subbarao/)

## Featured work

| Project | Focus |
| --- | --- |
| Modular Three-Tier AWS Infrastructure with Terraform | Reusable Terraform modules for AWS infrastructure |
| AWS E-Commerce Application Deployment | Application deployment, load balancing, and scaling on AWS |
| AWS EC2 Monitoring & Alerting | Instance metrics, dashboards, and alerts |
| Terraform CI/CD with GitHub Actions and AWS | Automated Terraform workflows for AWS infrastructure |

## Portfolio features

- Project and AWS lab sections with links to source repositories
- In-browser resume preview and PDF download
- Light and dark themes, reduced-motion support, and keyboard navigation with `Cmd+K` or `Ctrl+K`

## Tech stack

Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Framer Motion, and React-PDF. Hosted on Vercel.

## Run locally

With Node.js and npm installed, run:

```bash
git clone https://github.com/VENKATASUBBARAO13/venkata-subbarao-portfolio.git
cd venkata-subbarao-portfolio
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Content and assets

| Path | Contents |
| --- | --- |
| [`app/`](app/) | App Router pages, layout, global styles, and API routes |
| [`components/`](components/) | Portfolio sections and shared UI |
| [`lib/data.ts`](lib/data.ts) | Profile, experience, education, and certifications |
| [`lib/aws-data.ts`](lib/aws-data.ts) | AWS projects, labs, and skills |
| [`public/`](public/) | Resume PDF, images, and certificate assets |

To publish a new resume, replace [`public/Resume_Bunny_AWS_.pdf`](public/Resume_Bunny_AWS_.pdf) at the same path. The download filename is set by `profile.resumeFileName` in [`lib/data.ts`](lib/data.ts).
