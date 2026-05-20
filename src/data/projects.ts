export interface Project {
  kind: string;
  name: string;
  title: string;
  description: string;
  stack: string[];
  link?: string;
}

export const projects: Project[] = [
  {
    kind: 'Homelab',
    name: 'homelab-rke2',
    title: 'Homelab RKE2 Cluster',
    description:
      'Self-hosted Kubernetes cluster running on Proxmox VMs. VM provisioning automated with Ansible. Runs personal workloads and serves as a sandbox for experimenting with new tooling before recommending it in production.',
    stack: ['RKE2', 'Kubernetes', 'Proxmox', 'Ansible', 'Linux'],
    link: 'https://github.com/gijsentius',
  },
  {
    kind: 'Automation',
    name: 'python-automation',
    title: 'Python Automation',
    description:
      'Personal collection of automation scripts and tooling. Automates repetitive infrastructure tasks, homelab management, and general productivity workflows.',
    stack: ['Python', 'Ansible', 'Linux'],
    link: 'https://github.com/gijsentius',
  },
  {
    kind: 'Client',
    name: 'automatrix-marksmen',
    title: 'Automatrix — Marksmen',
    description:
      'Cloud infrastructure analysis and improvement plan for Marksmen via own company Automatrix. Reconfigured GCP cluster and updated Helm charts and container images to achieve ISO 27001 audit compliance.',
    stack: ['GCP', 'Kubernetes', 'Helm', 'Docker', 'ISO 27001'],
  },
];
