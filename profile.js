'use strict';
const labs=[
  ['Networking & security','VPC peering, routing, IAM and DNS',[
    ['Private connectivity','I set up peering for two VPCs with distinct address ranges during my internship. I updated routes on both sides and tested private IP connectivity between Amazon Linux hosts.'],
    ['DNS and HTTPS','I used Route 53, an ACM certificate and a load balancer to serve a storefront over HTTPS. Each security group limits traffic to the next application tier.','AWS_PROJECT_FLIPKART_APPLICATION_WITH_RDS'],
    ['IAM and private storage','I used an instance role to send logs to CloudWatch and set a bucket policy for S3 exports with Block Public Access enabled.','AWS-EC2-Log-Automation-and-S3-Archival-Project']
  ]],
  ['Compute & infrastructure','EC2, RDS, load balancing and Terraform',[
    ['The request path','I checked target health on each load balancer and tested the connection from the Flask backend to RDS MySQL.','AWS-Full-Stack-Web-Application-Project'],
    ['Seven days of Terraform','I practiced variables, outputs, modules and the steps from initialization through planning and applying changes.','Terraform-practice'],
    ['Scaling the application','I split the frontend and backend into separate launch templates and Auto Scaling groups behind load balancers.','Module-Three-Tier-Terraform-Project']
  ]],
  ['Build & delivery','Jenkins, GitHub Actions, Docker and GitOps',[
    ['Jenkins controller and agent','I practiced separating build execution from the Jenkins controller and using Maven in a pipeline.','Jenkins-controller-agent-practice'],
    ['Infrastructure approvals','My workflow validates Terraform and saves a plan for review. A reviewer approves the production environment before the plan can be applied.','github-actions-tf-testing'],
    ['Three paths to EC2','I compared deploying a Flask app over SSH, through a bastion host and via Systems Manager, then checked the health endpoint after deployment.','aws-python-app-github-actions-deployment'],
    ['Kubernetes practice','I worked with Deployments, Services and Ingress, then explored probes, autoscaling, role-based access and GitOps with Argo CD.','Kubernetes-practice']
  ]],
  ['Monitoring & serverless','Prometheus, CloudWatch, Lambda and S3',[
    ['From metrics to incidents','I compared Node Exporter data with CloudWatch in Grafana and tested the full alert and recovery path to PagerDuty.','AWS-EC2-Monitoring-and-Alerting-Project'],
    ['Scheduled log archival','I used an EventBridge schedule to run a Python Lambda function that exports CloudWatch logs to S3. I checked the archived files in the bucket.','AWS-EC2-Log-Automation-and-S3-Archival-Project'],
    ['A serverless API','I used API Gateway and Lambda to process cart requests, saved the data in DynamoDB and tested the shopping flow through checkout.','AWS-Serverless-Ecommerce-Project']
  ]]
];
const exercises=labs.flatMap(([category,terms,rows])=>rows.map(([title,body,repo])=>({category,terms,title,body,repo})));
all('details').forEach(d=>d.addEventListener('toggle',()=>{
  if(!d.open)return;
  tween(d.lastElementChild,[{opacity:0,transform:'translateY(-7px)'},{opacity:1,transform:'none'}],340);
  if(d.getBoundingClientRect().top<$('header').offsetHeight)d.scrollIntoView({block:'start'});
}));

const preview=$('#preview'),zoom=$('#zoom');
function zoomSheet(value){
  zoom.setAttribute('aria-label',value?'Zoom out':'Zoom in');
  zoom.setAttribute('aria-pressed',String(value));
}
let previewTrigger;
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-preview]');
  if(!t)return;
  previewTrigger=t;
  const [label,url,download]={
    resume:['Resume','media/resume.webp','Venkata-Subbarao-Resume.pdf'],
    internship:['Internship certificate','media/internship.jpg'],
    viz:['Data Visualisation · Tata','media/tata-data-visualisation.jpg'],
    genai:['GenAI Powered Data Analytics · Tata','media/tata-genai-analytics.jpg']
  }[t.dataset.preview];
  $('#preview-title').textContent=label;
  $('#sheet').alt=label+' — Venkata Subbarao Ventrapragada';
  $('#sheet').src=url;
  $('#save-file').href=download||url;
  $('#save-file').download=download||url.split('/').pop();
  zoomSheet(false);
  document.body.classList.add('modal');
  preview.showModal();
  preview.scrollTop=0;preview.scrollLeft=0;
});
zoom.addEventListener('click',event=>{
  const rect=zoom.getBoundingClientRect(),x=(event.clientX-rect.left)/rect.width,y=(event.clientY-rect.top)/rect.height;
  const growing=zoom.getAttribute('aria-pressed')==='false';
  zoomSheet(growing);
  preview.scrollLeft=growing?zoom.clientWidth*x-preview.clientWidth/2:0;
  preview.scrollTop=growing?zoom.clientHeight*y-preview.clientHeight/2:0;
});
$('#dismiss').addEventListener('click',()=>preview.close());
preview.addEventListener('click',event=>{if(event.target===preview)preview.close()});
preview.addEventListener('close',()=>{
  document.body.classList.remove('modal');
  previewTrigger?.focus({preventScroll:true});
});
const reveal=new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(!entry.isIntersecting)continue;
    tween(entry.target,[{opacity:.25,transform:'translateY(18px)'},{opacity:1,transform:'none'}],550);
    reveal.unobserve(entry.target);
  }
},{threshold:.07});
all('.band h2,.skill-group,.history article,.bio,.cert-list,.documents button,.contact-links').forEach(n=>reveal.observe(n));
currentSection();
