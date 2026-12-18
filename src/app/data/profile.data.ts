import { Credential, Experience } from '../models/profile.model';

export const PROFILE = {
  name: 'Ibrahima Soly Coulibaly',
  firstName: 'Ibrahima',
  pitch: 'Ingénieur logiciel à Bamako. Je conçois des applications web et mobiles, du cahier des charges à la mise en production.',
  portrait: 'assets/images/profile/portrait.webp',
  email: 'coulibalyibrahimasoly@gmail.com',
  phone: '+223 72 97 61 35',
  phoneUrl: 'tel:+22372976135',
  whatsappUrl: 'https://wa.me/22372976135',
  linkedinUrl: 'https://www.linkedin.com/in/ibrahima-soly-coulibaly-5b598b284',
  githubUrl: 'https://github.com/ibrahimasoly',
} as const;

export const EXPERIENCES: Experience[] = [
  {
    period: 'Depuis octobre 2025',
    role: 'Enseignant vacataire en informatique',
    place: 'ISTAG, Bamako, à temps partiel',
    description: "Cours de programmation, d'algorithmique et de bases de données. Encadrement de projets de fin d'études.",
    icon: 'teaching',
  },
  {
    period: 'Depuis mars 2025',
    role: 'Ingénieur logiciel',
    place: 'Gaspar Consult, courtage et conseil en assurance, Bamako',
    description: 'Plateforme de souscription en ligne, du cahier des charges au développement. Lecture automatique des cartes grises, gestion documentaire, messagerie. Maintenance en production et formation des utilisateurs.',
    icon: 'shield',
  },
  {
    period: 'Juin à novembre 2024',
    role: 'Stagiaire en développement',
    place: 'Gaspar Consult, Bamako',
    description: "Conception et réalisation du site de l'entreprise.",
    icon: 'globe',
    link: { label: 'gasparconsult.com', url: 'https://gasparconsult.com/' },
  },
];

export const DIPLOMAS: Credential[] = [
  { title: 'Master en ingénierie logicielle', detail: 'Université Saad Dahlab Blida 1, Algérie, 2024' },
  { title: 'Licence en systèmes informatiques', detail: 'Université Saad Dahlab Blida 1, Algérie, 2022' },
];

export const CERTIFICATIONS: Credential[] = [
  { title: 'Développement web et mobile', detail: 'Orange Digital Center Mali, 2026' },
  { title: 'Certified Data Scientist', detail: 'GoMyCode, 2024' },
  { title: 'Conteneurs avec Kubernetes', detail: 'Huawei, 2024' },
];
