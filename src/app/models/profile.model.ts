export interface Experience {
  period: string;
  role: string;
  place: string;
  description: string;
  icon: string;
  link?: { label: string; url: string };
}

export interface Credential {
  title: string;
  detail: string;
}

export interface SkillGroup {
  title: string;
  skills: { name: string; logo: string }[];
}
