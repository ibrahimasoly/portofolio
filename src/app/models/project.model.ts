export interface Screenshot {
  src: string;
  alt: string;
}

export interface Technology {
  name: string;
  logo?: string;
}

export interface ProjectLink {
  label: string;
  url: string;
  icon: 'github' | 'external';
}

/** Objet posé devant l'appareil. Positions en proportion de l'écran, largeur en vw. */
export interface ProjectObject {
  src: string;
  offsetX: number;
  baseY: number;
  width: number;
  motion: 'float' | 'drift' | 'drive';
}

export interface Project {
  slug: string;
  name: string;
  shortName: string;
  summary: string;
  device: 'phone' | 'laptop' | null;
  textTone: 'light' | 'dark';
  baseColor: string;
  backdrop: string;
  object?: ProjectObject;
  technologies: Technology[];
  /** Écrans affichés dans l'appareil, dans l'ordre du défilement. */
  screens: Screenshot[];
  /** Images montrées seulement dans la fiche. */
  extraImages: Screenshot[];
  details: { title: string; text: string }[];
  links: ProjectLink[];
}
