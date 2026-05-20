export interface EducationEntry {
  institution: string;
  degree: string;
  field: string;
  period: string;
  inProgress?: boolean;
  grade?: string;
  courses?: string[];
}

export const education: EducationEntry[] = [
  {
    institution: 'Open Universiteit',
    degree: 'Master',
    field: 'Software Engineering',
    period: '2021 – present',
    inProgress: true,
  },
  {
    institution: 'Hanze University of Applied Sciences',
    degree: 'HBO-ICT',
    field: 'Bachelor of ICT',
    period: '2016 – 2020',
    grade: '9.0',
  },
  {
    institution: 'Rijksuniversiteit Groningen',
    degree: 'Pre-Master',
    field: 'Computing Science',
    period: '2018 – 2019',
  },
  {
    institution: 'Rijksuniversiteit Groningen',
    degree: 'Propaedeutics',
    field: 'Computer Science',
    period: '2015 – 2016',
    courses: [
      'Imperative Programming',
      'Introduction to Computer Science',
      'Discrete Structures',
      'Introduction to Logic',
    ],
  },
];
