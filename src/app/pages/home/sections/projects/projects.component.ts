import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, NgZone, afterNextRender, inject, signal, viewChild,
} from '@angular/core';
import { PROJECTS } from '../../../../data/projects.data';
import { ProjectDialogComponent } from './project-dialog.component';
import { WorldsScene } from './worlds-scene';

@Component({
  selector: 'app-projects',
  imports: [ProjectDialogComponent],
  templateUrl: './projects.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsComponent {
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');
  private readonly zone = inject(NgZone);
  private scene?: WorldsScene;

  protected readonly projects = PROJECTS;
  protected readonly phoneProjects = PROJECTS.filter(({ device }) => device === 'phone');
  protected readonly laptopProjects = PROJECTS.filter(({ device }) => device === 'laptop');
  protected readonly activeIndex = signal(0);

  constructor() {
    afterNextRender(() => this.startScene());
    inject(DestroyRef).onDestroy(() => this.scene?.destroy());
  }

  protected goTo(index: number): void {
    this.scene?.scrollTo(index);
  }

  private startScene(): void {
    const track = this.track().nativeElement;
    const find = (selector: string) => track.querySelector<HTMLElement>(selector);
    const findAll = (selector: string) => Array.from(track.querySelectorAll<HTMLElement>(selector));
    // Le défilement ne doit pas relancer la détection de changements à chaque image.
    this.zone.runOutsideAngular(() => {
      this.scene = new WorldsScene(
        this.projects,
        {
          track,
          backdrops: findAll('.backdrop'),
          phone: find('.phone')!,
          laptop: find('.laptop')!,
          screens: this.projects.map(({ slug }) => findAll(`.screen [data-project="${slug}"]`)),
          objects: this.projects.map(({ slug }) => find(`.world-object[data-project="${slug}"]`)),
        },
        (index) => this.zone.run(() => this.activeIndex.set(index)),
      );
    });
  }
}
