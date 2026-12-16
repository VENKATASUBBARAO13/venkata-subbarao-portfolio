// The three résumé projects lead, followed by four from the GitHub profile and READMEs.
const projects = [
  {
    "id": "eks",
    "title": "Kubernetes Microservices Deployment on AWS",
    "repo": "https://github.com/VENKATASUBBARAO13/kubernetes-ecommerce-microservices-deployment",
    "groups": [
      "Containers",
      "Infrastructure",
      "CI/CD",
      "Monitoring"
    ],
    "tags": [
      "Kubernetes",
      "Amazon EKS",
      "Terraform",
      "Argo CD",
      "Docker",
      "GitHub Actions"
    ],
    "desc": "Deployed a containerized e-commerce microservices application on Amazon EKS using Terraform for infrastructure provisioning, GitHub Actions for CI/CD, and Argo CD for GitOps delivery. Integrated Amazon ECR, RDS MySQL, Prometheus, Grafana, and the EFK stack for monitoring and centralized logging.",
    "detail": "I used GitOps to manage an e-commerce stack on AWS. Argo CD reported all 20 applications as healthy during the deployment.",
    "stages": [
      [
        "Provision",
        "GitHub Actions runs Terraform to provision the EKS cluster and its network. The microservices run on EKS and store application data in a separate Amazon RDS for MySQL database.",
        [
          "Terraform",
          "AWS",
          "Amazon EKS",
          "Amazon RDS",
          "GitHub Actions"
        ]
      ],
      [
        "Deploy",
        "GitHub Actions builds the service images and pushes them to Amazon ECR. Argo CD reconciles the EKS workloads with the manifests in Git, and Ingress NGINX routes requests to each service.",
        [
          "Docker",
          "Kubernetes",
          "Argo CD",
          "Amazon ECR"
        ]
      ],
      [
        "Observe",
        "Prometheus collects cluster metrics for Grafana dashboards. Fluent Bit forwards container logs to Elasticsearch so a change in a metric can be investigated in Kibana.",
        [
          "Prometheus",
          "Grafana",
          "EFK stack"
        ]
      ]
    ],
    "area": "KUBERNETES & GITOPS",
    "alt": "A Kubernetes helm over an array of connected worker nodes"
  },
  {
    "id": "food",
    "title": "AWS DevOps & Deployment Automation",
    "repo": "https://github.com/VENKATASUBBARAO13/AWS-DevOps-Deployment-Automation",
    "groups": [
      "CI/CD",
      "Containers",
      "Monitoring"
    ],
    "tags": [
      "Terraform",
      "Docker",
      "GitHub Actions",
      "SonarQube",
      "Amazon ECR",
      "AWS SSM"
    ],
    "desc": "Automated the deployment of a three-tier food ordering application on AWS using Terraform, GitHub Actions, Docker, and Amazon ECR. Integrated SonarQube quality gates, AWS Systems Manager for deployment automation, RDS MySQL, and Prometheus and Grafana for infrastructure monitoring.",
    "detail": "The CI run passed all 11 React tests and the SonarQube quality gate, with 96.55% frontend line coverage. I also tested deployment recovery in an AWS sandbox.",
    "stages": [
      [
        "Test",
        "GitHub Actions runs the React and backend test suites. The pipeline publishes container images only after the tests and the SonarQube quality gate pass.",
        [
          "GitHub Actions",
          "SonarQube"
        ]
      ],
      [
        "Release",
        "Terraform provisions EC2 and RDS. Systems Manager initializes the MySQL database and runs Docker Compose on EC2 to deploy the versioned images from Amazon ECR.",
        [
          "AWS",
          "Terraform",
          "Docker",
          "Amazon ECR",
          "Amazon EC2",
          "Amazon RDS",
          "Docker Compose",
          "AWS Systems Manager"
        ]
      ],
      [
        "Recover",
        "After an interrupted release, Systems Manager reruns Docker Compose to restore the application. CloudWatch and Grafana show whether host and service metrics have returned to normal.",
        [
          "CloudWatch",
          "Prometheus",
          "Grafana"
        ]
      ]
    ],
    "area": "DEVOPS & CI/CD AUTOMATION",
    "alt": "A burger with a passing quality check and database"
  },
  {
    "id": "infra",
    "title": "Modular AWS Three-Tier Infrastructure Automation",
    "repo": "https://github.com/VENKATASUBBARAO13/Module-Three-Tier-Terraform-Project",
    "groups": [
      "Infrastructure"
    ],
    "tags": [
      "Terraform",
      "Amazon VPC",
      "Amazon EC2",
      "ALB",
      "Auto Scaling",
      "Amazon RDS"
    ],
    "desc": "Designed modular three-tier AWS infrastructure using reusable Terraform modules, multi-AZ VPC networking, public and private subnets, Application Load Balancers, Auto Scaling Groups, and Amazon RDS. Organized infrastructure configurations into separate development, testing, and production environments.",
    "detail": "I separated networking, compute and database configuration so development, test and production could each use the same Terraform modules.",
    "stages": [
      [
        "Network",
        "Terraform creates separate public, application and database subnets in two Availability Zones. Each subnet uses a route table that defines which networks it can reach through the available gateways.",
        [
          "AWS",
          "Amazon VPC",
          "Terraform"
        ]
      ],
      [
        "Scale",
        "The frontend and backend each have a load balancer, an EC2 launch template and an Auto Scaling group. This lets either tier add capacity independently as demand changes.",
        [
          "Amazon EC2",
          "Auto Scaling",
          "ALB"
        ]
      ],
      [
        "Store",
        "RDS runs MySQL in private database subnets. Security groups restrict inbound connections to the application tier and the bastion host used for administration.",
        [
          "Amazon RDS"
        ]
      ]
    ],
    "area": "INFRASTRUCTURE AS CODE",
    "alt": "The Terraform mark above three server layers and a database"
  },
  {
    "id": "watch",
    "title": "AWS EC2 Monitoring & Alerting",
    "repo": "https://github.com/VENKATASUBBARAO13/AWS-EC2-Monitoring-and-Alerting-Project",
    "groups": [
      "Monitoring"
    ],
    "tags": [
      "Prometheus",
      "Grafana",
      "CloudWatch",
      "PagerDuty",
      "Node Exporter",
      "Amazon EC2"
    ],
    "desc": "Implemented an AWS infrastructure monitoring and alerting solution using Prometheus, Node Exporter, Grafana, and CloudWatch. Integrated Alertmanager and PagerDuty for incident notifications, with failure simulation and recovery testing to validate the monitoring workflow.",
    "detail": "I ran a failure drill against the monitored host. Stopping Node Exporter raised an InstanceDown alert and restoring the service resolved the incident in PagerDuty.",
    "stages": [
      [
        "Collect",
        "Node Exporter exposes CPU, memory, disk and network metrics on the application host. Prometheus scrapes that endpoint from a separate EC2 instance, so it can detect when the host stops responding.",
        [
          "AWS",
          "Amazon EC2",
          "Prometheus",
          "Node Exporter",
          "Linux"
        ]
      ],
      [
        "Visualize",
        "Grafana queries both Prometheus and CloudWatch. Comparing their CPU charts over the same time interval shows how resource usage inside Linux relates to the EC2 metrics that AWS reports.",
        [
          "Grafana",
          "CloudWatch"
        ]
      ],
      [
        "Alert",
        "When Prometheus loses contact with Node Exporter, the InstanceDown rule fires. Alertmanager routes the alert to PagerDuty, which resolves the incident once Prometheus can scrape the target again.",
        [
          "PagerDuty",
          "Alertmanager"
        ]
      ]
    ],
    "area": "MONITORING & OBSERVABILITY",
    "alt": "EC2 metrics plotted above a monitoring host"
  },
  {
    "id": "cart",
    "title": "CloudCart — AWS Serverless E-Commerce Application",
    "repo": "https://github.com/VENKATASUBBARAO13/AWS-Serverless-Ecommerce-Project",
    "groups": [
      "Infrastructure",
      "CI/CD"
    ],
    "tags": [
      "AWS Lambda",
      "API Gateway",
      "DynamoDB",
      "CloudFront",
      "Terraform",
      "AWS WAF"
    ],
    "desc": "Built and deployed a cloud-native serverless e-commerce application using AWS Lambda, API Gateway, DynamoDB, S3, and CloudFront. Automated infrastructure provisioning and application deployment with Terraform and GitHub Actions, while integrating AWS WAF for storefront security.",
    "detail": "I tested the shopping flow from changing cart quantities to placing an order in a temporary AWS sandbox.",
    "stages": [
      [
        "Deliver",
        "CloudFront serves the storefront over HTTPS. AWS WAF inspects incoming requests, and CloudFront uses origin access control to retrieve files from a private S3 bucket.",
        [
          "AWS",
          "CloudFront",
          "Amazon S3",
          "AWS WAF"
        ]
      ],
      [
        "Process",
        "API Gateway routes product, cart and order requests to Lambda functions. Each function uses its IAM role to read or update the corresponding DynamoDB table.",
        [
          "AWS Lambda",
          "DynamoDB",
          "API Gateway",
          "AWS IAM"
        ]
      ],
      [
        "Automate",
        "GitHub Actions runs Terraform to provision the AWS resources, then deploys the storefront to S3 and loads product records into DynamoDB. This makes the catalog and site reproducible in a fresh environment.",
        [
          "Terraform",
          "GitHub Actions"
        ]
      ]
    ],
    "area": "SERVERLESS AWS",
    "alt": "A storefront with the Lambda symbol next to a database"
  },
  {
    "id": "build",
    "title": "Maven & Docker Multi-Stage Deployment on AWS EC2",
    "repo": "https://github.com/VENKATASUBBARAO13/maven-docker-multistage-aws-ec2",
    "groups": [
      "Containers",
      "CI/CD"
    ],
    "tags": [
      "Maven",
      "Docker",
      "Spring Boot",
      "Amazon EC2",
      "Amazon RDS",
      "MySQL"
    ],
    "desc": "Implemented Maven-based build automation and Docker multi-stage builds for a Spring Boot and Streamlit application. Containerized the frontend and backend, configured deployment on Amazon EC2, and integrated Amazon RDS MySQL for persistent database storage.",
    "detail": "I adapted an existing student management application to practice repeatable Java builds and container deployment. The final runtime image leaves Maven behind.",
    "stages": [
      [
        "Package",
        "The first Docker stage runs Maven to resolve dependencies, compile the Spring Boot application and package it as an executable JAR.",
        [
          "Maven"
        ]
      ],
      [
        "Containerize",
        "The second stage copies the JAR into a Java runtime image, leaving Maven and the build files behind. A separate image packages the Streamlit frontend with its Python dependencies.",
        [
          "Docker"
        ]
      ],
      [
        "Connect",
        "The Streamlit container calls the Spring Boot API on EC2. The API stores student records in RDS for MySQL, so replacing either container preserves the data.",
        [
          "Amazon EC2",
          "Amazon RDS",
          "AWS"
        ]
      ]
    ],
    "area": "BUILD AUTOMATION & CONTAINERIZATION",
    "alt": "A stack of blue shipping containers bearing a Docker whale"
  },
  {
    "id": "shop",
    "title": "AWS E-Commerce Application Deployment",
    "area": "AWS CLOUD INFRASTRUCTURE",
    "alt": "An e-commerce storefront connected to a database",
    "repo": "https://github.com/VENKATASUBBARAO13/AWS_PROJECT_FLIPKART_APPLICATION_WITH_RDS",
    "groups": [
      "Infrastructure"
    ],
    "tags": [
      "Amazon EC2",
      "Amazon RDS",
      "Nginx",
      "ALB",
      "Route 53",
      "ACM"
    ],
    "desc": "Deployed a three-tier e-commerce application on AWS using separate EC2 instances for frontend and backend services, with Amazon RDS MySQL for database storage. Configured Nginx reverse proxy, Application Load Balancer, Route 53, ACM-based HTTPS, and security groups for controlled network access.",
    "detail": "I configured the path from the domain name through the load balancer and application to MySQL. Each tier allows connections from the one that needs it.",
    "stages": [
      [
        "Route",
        "A Route 53 alias directs the storefront domain to the public Application Load Balancer. Its HTTPS listener uses an ACM certificate to terminate TLS before forwarding requests to EC2.",
        [
          "AWS",
          "Route 53",
          "ACM",
          "ALB"
        ]
      ],
      [
        "Serve",
        "Nginx serves the frontend and proxies API calls to the backend on a separate EC2 instance. Security groups limit which hosts can reach each application port.",
        [
          "Amazon EC2",
          "Amazon VPC",
          "Nginx"
        ]
      ],
      [
        "Store",
        "The backend writes application data to RDS for MySQL. Only the backend needs database access, and the records persist when the application server is replaced.",
        [
          "Amazon RDS"
        ]
      ]
    ]
  }
];

// Additional work stays available in the skill examples and the GitHub directory.
const portfolioWork = [...projects,
  {
    "id": "full",
    "title": "AWS Full-Stack Web Application Deployment",
    "area": "Application infrastructure",
    "alt": "A code window with an application server and database",
    "repo": "https://github.com/VENKATASUBBARAO13/AWS-Full-Stack-Web-Application-Project",
    "groups": [
      "Infrastructure"
    ],
    "tags": [
      "Flask",
      "EC2",
      "ALB",
      "RDS"
    ],
    "desc": "I deployed a web application across three AWS tiers and tested creating, reading, updating and deleting records through the frontend and Flask API.",
    "detail": "The frontend and Flask backend run on EC2 behind separate load balancers. The API stores user records in an RDS MySQL database.",
    "stages": [
      [
        "Network",
        "The VPC separates application and database traffic into distinct subnets. Security groups define the permitted connections between the web tier, Flask API and MySQL database.",
        [
          "Amazon VPC",
          "AWS"
        ]
      ],
      [
        "Serve",
        "Separate load balancers route frontend and API requests to their respective EC2 target groups. Health checks determine which instances can receive traffic.",
        [
          "Amazon EC2",
          "ALB"
        ]
      ],
      [
        "Verify",
        "After the schema is imported into RDS, a create, read, update and delete test exercises the full request path. Comparing API responses with MySQL records confirms that each change reaches the database.",
        [
          "Amazon RDS",
          "Flask"
        ]
      ]
    ]
  }
];
const skillGroups = [
  [
    "Cloud & infrastructure",
    [
      "AWS",
      "Terraform",
      "Amazon EC2",
      "Amazon VPC",
      "AWS IAM",
      "Amazon RDS",
      "Auto Scaling",
      "Amazon S3",
      "CloudFront",
      "AWS Lambda",
      "DynamoDB",
      "API Gateway",
      "ALB",
      "Route 53",
      "ACM",
      "AWS WAF"
    ]
  ],
  [
    "Containers & CI/CD",
    [
      "Kubernetes",
      "Amazon EKS",
      "Docker",
      "Docker Compose",
      "GitHub Actions",
      "Argo CD",
      "Amazon ECR",
      "SonarQube",
      "Maven",
      "Linux",
      "Nginx",
      "AWS Systems Manager"
    ]
  ],
  [
    "Monitoring & logging",
    [
      "Prometheus",
      "Grafana",
      "CloudWatch",
      "Node Exporter",
      "PagerDuty",
      "EFK stack",
      "Alertmanager"
    ]
  ]
];

// Instructor-led material is kept separate from the featured project carousel.
const practiceURL=name=>'https://github.com/VENKATASUBBARAO13/'+name;
const cloudPractice=[
 ['gke-terraform-deployment','GKE · Terraform · Cloud NAT','I traced the VPC, secondary pod and service ranges, and Cloud NAT in a Terraform configuration for private worker nodes. I also reviewed node pool autoscaling and the sample LoadBalancer Service.'],
 ['aks-terraform-deployment','AKS · Terraform · Linux','I followed the Terraform setup for a subnet, Linux administration VM and AKS cluster, then reviewed the sample Deployment and LoadBalancer Service.'],
 ['gcp-iam-practice','IAM · Compute Engine · Cloud Storage','I compared predefined and custom roles and practiced checking which Cloud Storage objects a VM could access through its service account.'],
 ['azure-app-service-deployment','App Service · Flask · GitHub Actions','I traced the home and syllabus routes in a sample Flask app and followed the GitHub Actions workflow that builds and deploys it to App Service.'],
 ['gcp-cloud-run-deployment','Cloud Run · Docker · Flask','I prepared a Flask container for a Cloud Run lab using Python 3.12 and Gunicorn on port 8080.'],
 ['azure-function-practice','Functions · Python · GitHub Actions','I practiced handling HTTP requests and JSON responses in Python functions and reviewed how GitHub Actions packages the function app for deployment.'],
 ['gcp-terraform-practice','Terraform · Compute Engine · Cloud Storage','I worked through two Terraform exercises, one for a Compute Engine VM and another for hosting a static website in a Cloud Storage bucket.'],
 ['azure-terraform-practice','VM Scale Sets · Application Gateway','I used Terraform to configure network security groups for a Linux VM and explored how Application Gateway routes requests to an autoscaling VM scale set.']
];
const guidedSkills={
 'Google Cloud Platform (GCP)':{
  GCP:[0,2,4,6], 'VPC & subnets':[0], 'Compute Engine':[6,2],
  'Firewall policies':'I configured firewall rules to restrict incoming traffic to the ports my application needed on a Compute Engine VM.',
  'Cloud SQL (MySQL)':'I practiced connecting a MySQL client to a Cloud SQL instance over a private network.',
  'Application Load Balancing':'I configured an Application Load Balancer and checked how it routed HTTP requests to healthy backends.',
  'Cloud Storage':[6,2], 'Object versioning':'I practiced enabling object versioning in Cloud Storage and recovering a previous version of an overwritten file.',
  'Identity and Access Management (IAM)':[2], 'Cloud Run':[4], 'GCP Terraform':[6,0], 'Google Kubernetes Engine (GKE)':[0]
 },
 'Microsoft Azure':{
  Azure:[1,3,5,7],'Azure Virtual Machines':[7,1],'Virtual Networks & Network Security Groups':[7],
  'Azure App Service':[3],'Azure Functions':[5],'Azure Kubernetes Service (AKS)':[1],
  'Virtual Machine Scale Sets':[7],'Application Gateway & autoscaling':[7],'Azure Terraform':[7,1],'GitHub Actions CI/CD':[3,5]
 }
};
skillGroups[0][0]='AWS infrastructure';
skillGroups.splice(1,0,...Object.entries(guidedSkills).map(([group,map])=>[group,Object.keys(map)]));
const practiceBySkill=Object.assign({},...Object.values(guidedSkills));
