export interface Skill {
  name: string;
  proficiency?: number; // 1–5, only for languages
}

export interface SkillGroup {
  category: string;
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Container & Orchestration',
    skills: [
      { name: 'Kubernetes' },
      { name: 'OpenShift' },
      { name: 'Docker' },
      { name: 'Helm' },
      { name: 'ArgoCD' },
    ],
  },
  {
    category: 'Infrastructure & Automation',
    skills: [
      { name: 'Ansible' },
      { name: 'SaltStack' },
      { name: 'Proxmox' },
      { name: 'Linux' },
      { name: 'RKE2' },
    ],
  },
  {
    category: 'CI/CD & Cloud',
    skills: [
      { name: 'GitLab CI' },
      { name: 'GCP' },
      { name: 'Harbor' },
      { name: 'MinIO' },
      { name: 'NeuVector' },
    ],
  },
  {
    category: 'Observability',
    skills: [
      { name: 'Prometheus Operator' },
      { name: 'Kubernetes Operators' },
    ],
  },
];

export interface Language {
  name: string;
  proficiency: number; // 1–5
}

export const languages: Language[] = [
  { name: 'Python', proficiency: 5 },
  { name: 'Kubernetes / OpenShift', proficiency: 5 },
  { name: 'Ansible / IaC', proficiency: 5 },
  { name: 'Java / Spring Boot', proficiency: 4 },
  { name: 'Cloud Platforms (GCP)', proficiency: 4 },
  { name: 'CI/CD Pipelines', proficiency: 4 },
  { name: 'Go', proficiency: 3.5 },
  { name: 'Angular', proficiency: 3.5 },
];
