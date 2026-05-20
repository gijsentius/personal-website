export interface ExperienceEntry {
  company: string;
  team: string;
  role: string;
  period: string;
  current: boolean;
  bullets: string[];
  stack: string[];
}

export const experience: ExperienceEntry[] = [
  {
    company: 'DUO',
    team: 'CD Platform Team',
    role: 'DevOps Engineer',
    period: '2023 – present',
    current: true,
    bullets: [
      'Managing and evolving the Linux and OpenShift landscape',
      'Writing Ansible playbooks for Harbor, MinIO, and NeuVector',
      'Refactoring Prometheus Operator and rebuilding operator for multi-DC traffic',
      'On-call operations and platform engineering',
    ],
    stack: ['Linux', 'OpenShift', 'Ansible', 'ArgoCD', 'GitLab CI', 'Kubernetes Operators', 'Harbor', 'MinIO', 'NeuVector', 'Prometheus'],
  },
  {
    company: 'Automatrix',
    team: 'Own Company',
    role: 'DevOps Engineer',
    period: '2024 – present',
    current: true,
    bullets: [
      'Infrastructure analysis and improvement plan for Marksmen',
      'Configured GCP cluster and updated cluster architecture',
      'Updated Helm charts and images for ISO 27001 audit',
    ],
    stack: ['GCP', 'Kubernetes', 'Helm', 'Docker'],
  },
  {
    company: 'DUO',
    team: 'Cloud Migration Team',
    role: 'DevOps Engineer',
    period: '2021 – 2023',
    current: false,
    bullets: [
      'Delivered training and guidance for teams migrating Java applications to cloud',
      'Developed shared Java components to simplify cloud migrations',
      'Promoted cloud-native architectural patterns across development teams',
    ],
    stack: ['Java', 'Spring Boot', 'OpenShift', 'Cloud-native'],
  },
  {
    company: 'DUO',
    team: 'DevOps Team',
    role: 'Software Engineer',
    period: '2020 – 2023',
    current: false,
    bullets: [
      'Migrated monolithic Spring JSF application to Spring Boot microservices with Angular frontend',
      'Made application OpenShift-ready: DB & MQ components rebuilt, Helm charts and pipelines created',
      'Full-stack delivery from backend services to cloud deployment',
    ],
    stack: ['Spring Boot', 'JSF', 'Angular', 'JBoss', 'OpenShift', 'Helm', 'Docker', 'MQ', 'CI/CD'],
  },
];
