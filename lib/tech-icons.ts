// Official technology logos (Devicon, MIT) self-hosted in /public/icons.
// Keys are lower-cased display names; only names with a real logo are mapped.
const icon = (file: string, invertInDark = false) => ({ src: `/icons/${file}.svg`, invertInDark });

const map: Record<string, ReturnType<typeof icon>> = {
  aws: icon("amazonwebservices", true),
  terraform: icon("terraform"),
  "terraform modules": icon("terraform"),
  docker: icon("docker"),
  "docker compose": icon("docker"),
  kubernetes: icon("kubernetes"),
  "amazon eks": icon("kubernetes"),
  jenkins: icon("jenkins"),
  "github actions": icon("githubactions"),
  "github actions oidc": icon("githubactions"),
  linux: icon("linux", true),
  "amazon linux": icon("linux", true),
  git: icon("git"),
  github: icon("github", true),
  maven: icon("maven"),
  sonarqube: icon("sonarqube"),
  grafana: icon("grafana"),
  prometheus: icon("prometheus"),
  "node exporter": icon("prometheus"),
  alertmanager: icon("prometheus"),
  nginx: icon("nginx"),
  "ingress-nginx": icon("nginx"),
  python: icon("python"),
  "python/boto3": icon("python"),
  "argo cd": icon("argocd"),
  flask: icon("flask", true),
  mysql: icon("mysql"),
  react: icon("react"),
  "node.js": icon("nodejs"),
  express: icon("express", true),
  bash: icon("bash"),
  vite: icon("vitejs"),
  javascript: icon("javascript"),
  helm: icon("helm"),
  elasticsearch: icon("elasticsearch"),
  kibana: icon("kibana"),
};

export function techIcon(name: string) {
  return map[name.toLowerCase()];
}
