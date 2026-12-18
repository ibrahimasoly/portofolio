import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, NgZone, afterNextRender, inject } from '@angular/core';
import { ContactComponent } from './sections/contact/contact.component';
import { EducationComponent } from './sections/education/education.component';
import { ExperienceComponent } from './sections/experience/experience.component';
import { HeroComponent } from './sections/hero/hero.component';
import { ProjectsComponent } from './sections/projects/projects.component';
import { SkillsComponent } from './sections/skills/skills.component';

@Component({
  selector: 'app-home',
  imports: [HeroComponent, ProjectsComponent, ExperienceComponent, SkillsComponent, EducationComponent, ContactComponent],
  template: `
    <app-hero />
    <app-projects />
    <app-experience />
    <app-skills />
    <app-education />
    <app-contact />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly zone = inject(NgZone);
  private engine?: ScrollCraftInstance;
  private destroyed = false;

  constructor() {
    afterNextRender(() => void this.zone.runOutsideAngular(() => this.startEngine()));
    inject(DestroyRef).onDestroy(() => {
      this.destroyed = true;
      this.engine?.destroy();
    });
  }

  private async startEngine(): Promise<void> {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.useStaticLayout();
    }
    try {
      await import('../../../vendor/scrollcraft/scrollcraft.js');
      if (this.destroyed) return;
      this.engine = window.ScrollCraft?.mount(this.host);
    } catch {
      this.useStaticLayout();
    }
  }

  /** Sans mouvement, tout le contenu doit rester accessible : voir `.is-static` dans sections.css. */
  private useStaticLayout(): void {
    this.host.classList.add('is-static');
  }
}
