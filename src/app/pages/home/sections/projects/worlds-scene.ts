import { Project } from '../../../../models/project.model';

export interface WorldsElements {
  track: HTMLElement;
  backdrops: HTMLElement[];
  phone: HTMLElement;
  laptop: HTMLElement;
  /** Un tableau d'écrans par projet. */
  screens: HTMLElement[][];
  /** Un objet par projet, ou `null`. */
  objects: (HTMLElement | null)[];
}

/** Part d'un univers pendant laquelle le suivant entre en scène. */
const ENTRY = 0.24;
/** Longueur de défilement après le dernier univers, en nombre d'univers. */
const TAIL = 0.55;
const MOBILE_WIDTH = 860;
const SHORT_HEIGHT = 720;

const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));

/**
 * Immersion des projets : traduit le défilement en images.
 * `x` va de 0 au nombre de projets, une unité par univers.
 */
export class WorldsScene {
  private readonly listeners = new AbortController();
  private readonly reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  private frame = 0;
  private active = -1;

  constructor(
    private readonly projects: Project[],
    private readonly elements: WorldsElements,
    private readonly onActiveChange: (index: number) => void,
  ) {
    const { signal } = this.listeners;
    const schedule = () => (this.frame ||= requestAnimationFrame(() => this.render()));
    addEventListener('scroll', schedule, { passive: true, signal });
    addEventListener('resize', schedule, { signal });
    this.reducedMotion.addEventListener('change', schedule, { signal });
    this.render(true);
  }

  destroy(): void {
    this.listeners.abort();
    cancelAnimationFrame(this.frame);
  }

  scrollTo(index: number): void {
    const top = this.elements.track.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + (index + 0.2) * this.step(), behavior: this.reducedMotion.matches ? 'auto' : 'smooth' });
  }

  /** Hauteur de défilement d'un univers. */
  private step(): number {
    return this.elements.track.offsetHeight / (this.projects.length + TAIL);
  }

  private ease(value: number): number {
    const v = clamp01(value);
    return this.reducedMotion.matches ? Number(v > 0.5) : v * v * (3 - 2 * v);
  }

  /** 0 : l'univers est caché. 1 : il est en place. */
  private entry(index: number, x: number): number {
    if (index === 0) return 1;
    if (index >= this.projects.length) return 0;
    return this.ease((x - (index - ENTRY)) / ENTRY);
  }

  private render(force = false): void {
    this.frame = 0;
    const bounds = this.elements.track.getBoundingClientRect();
    if (!force && (bounds.top > innerHeight || bounds.bottom < -50)) return;

    const x = Math.min(this.projects.length - 0.001, Math.max(0, -bounds.top / this.step()));
    const mobile = innerWidth <= MOBILE_WIDTH;
    this.renderBackdrops(x, mobile);
    this.renderDevices(x, mobile);
    this.renderScreens(x);
    this.renderObjects(x, mobile);

    const active = Math.floor(Math.min(this.projects.length - 1, x + ENTRY * 0.16));
    if (active !== this.active) {
      this.active = active;
      this.onActiveChange(active);
    }
  }

  /** Avancement d'un univers, de son entrée à sa sortie. */
  private progress(index: number, x: number): number {
    return clamp01((x - index + ENTRY) / (1 + ENTRY));
  }

  private renderBackdrops(x: number, mobile: boolean): void {
    this.elements.backdrops.forEach((backdrop, index) => {
      const entry = this.entry(index, x);
      const visible = entry > 0 && this.entry(index + 1, x) < 1;
      backdrop.style.visibility = visible ? 'visible' : 'hidden';
      if (!visible) return;

      backdrop.style.clipPath = entry < 1 ? `circle(${entry * 125}% at ${mobile ? '50% 35%' : '69% 49%'})` : 'none';
      const t = this.reducedMotion.matches ? 0.5 : this.progress(index, x);
      const image = backdrop.firstElementChild as HTMLElement;
      if (this.projects[index].device) {
        image.style.transform = `scale(${1.16 - t * 0.12}) translateY(${(t - 0.5) * -3}%)`;
      } else {
        // Sans appareil, le décor est le sujet : il laisse la place au texte.
        image.style.transform = mobile
          ? `translateY(-14%) scale(${1.1 + t * 0.12})`
          : `translateX(${18 - t * 2}%) scale(${0.84 + t * 0.08})`;
      }
    });
  }

  private renderDevices(x: number, mobile: boolean): void {
    const presence = (device: Project['device']) =>
      this.projects.reduce(
        (sum, project, index) => (project.device === device ? sum + this.entry(index, x) - this.entry(index + 1, x) : sum),
        0,
      );
    // L'appareil tourne pendant l'univers, puis revient pendant l'entrée du suivant : l'angle reste continu.
    const fraction = x - Math.floor(x);
    const local = fraction <= 1 - ENTRY ? fraction / (1 - ENTRY) : (1 - fraction) / ENTRY;
    const turn = this.reducedMotion.matches ? 0 : (local - 0.5) * (mobile ? 10 : 17);
    const { phone, laptop } = this.elements;

    const phonePresence = presence('phone');
    phone.style.visibility = phonePresence > 0.001 ? '' : 'hidden';
    phone.style.transform = `translateY(${(1 - phonePresence) * -112}vh) rotateY(${-turn - 5}deg) rotateZ(${turn * 0.12}deg)`;

    const laptopPresence = presence('laptop');
    laptop.style.visibility = laptopPresence > 0.001 ? '' : 'hidden';
    laptop.style.transform = `translateY(${(1 - laptopPresence) * 112}vh) rotateY(${-turn * 0.7 - 4}deg)`;
  }

  private renderScreens(x: number): void {
    this.elements.screens.forEach((screens, index) => {
      const isFirstOnDevice = this.projects.findIndex(({ device }) => device === this.projects[index].device) === index;
      screens.forEach((screen, position) => {
        let shown: number;
        if (position > 0) {
          shown = this.ease((x - index - (position / screens.length) * (1 - ENTRY) + 0.03) / 0.14);
        } else {
          shown = isFirstOnDevice ? 1 : this.entry(index, x);
        }
        screen.style.transform = `translateY(${(1 - shown) * 101}%)`;
      });
    });
  }

  private renderObjects(x: number, mobile: boolean): void {
    const calm = this.reducedMotion.matches;
    const short = innerHeight <= SHORT_HEIGHT;
    this.elements.objects.forEach((element, index) => {
      const object = this.projects[index].object;
      if (!element || !object) return;
      const entry = this.entry(index, x);
      const exit = this.entry(index + 1, x);
      const visible = entry > 0 && exit < 1;
      element.style.visibility = visible ? '' : 'hidden';
      if (!visible) return;

      const t = this.progress(index, x);
      const width = mobile ? object.width * (short ? 1.1 : 1.5) : object.width;
      const base = innerHeight * (mobile ? (short ? 0.43 : 0.5) : object.baseY - 0.06);
      const center = innerWidth * (mobile ? 0.24 + object.offsetX * 1.9 : 0.69 + object.offsetX);
      let left = center - (innerWidth * width) / 200;
      let lift = 0;
      if (object.motion === 'drive') {
        left = innerWidth * (calm ? 0.22 : 1.04 - Math.min(1, t / 0.74) * (mobile ? 1.2 : 0.86));
      } else if (!calm) {
        if (object.motion === 'drift') left += (0.5 - t) * innerWidth * 0.26;
        else lift = (0.5 - t) * innerHeight * 0.1;
      }
      element.style.width = `${width}vw`;
      element.style.left = `${left}px`;
      element.style.bottom = `${innerHeight - base}px`;
      element.style.transform = `translateY(${lift + (1 - entry) * innerHeight * 0.5 + exit * innerHeight * 0.6}px)`;
    });
  }
}
