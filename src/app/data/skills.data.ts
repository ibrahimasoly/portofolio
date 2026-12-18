import { SkillGroup } from '../models/profile.model';

const group = (title: string, skills: [name: string, logo: string][]): SkillGroup => ({
  title,
  skills: skills.map(([name, logo]) => ({ name, logo: `assets/icons/skills/${logo}.png` })),
});

export const SKILL_GROUPS: SkillGroup[] = [
  group('Langages', [['Java', 'java'], ['Python', 'python'], ['TypeScript', 'typescript'], ['JavaScript', 'javascript'], ['Dart', 'dart'], ['HTML', 'html'], ['CSS', 'css']]),
  group('Web, mobile et backend', [['Spring', 'spring'], ['Angular', 'angular'], ['Flutter', 'flutter'], ['FastAPI', 'fastapi'], ['Flask', 'flask'], ['Java EE', 'java-ee'], ['Tailwind', 'tailwind'], ['Bootstrap', 'bootstrap']]),
  group('Données', [['MySQL', 'mysql'], ['Oracle', 'oracle'], ['MongoDB', 'mongodb']]),
  group('Conception et déploiement', [['Docker', 'docker'], ['Kubernetes', 'kubernetes'], ['Git', 'git'], ['GitHub', 'github'], ['GitHub Actions', 'github-actions'], ['AWS', 'aws'], ['Figma', 'figma'], ['UML', 'uml']]),
];

export const OTHER_SKILLS = 'React, Firebase, PostgreSQL, Kafka, RabbitMQ, GraphQL, JUnit, SonarQube, GitLab CI, Agile et Scrum';
