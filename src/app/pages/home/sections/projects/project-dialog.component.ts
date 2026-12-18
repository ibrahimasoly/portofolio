import { ChangeDetectionStrategy, Component, ElementRef, computed, signal, viewChild } from '@angular/core';
import { Project } from '../../../../models/project.model';
import { IconComponent } from '../../../../shared/icon/icon.component';

/** Fiche d'un projet. `<dialog>` gère Échap, le focus et son retour au bouton d'origine. */
@Component({
  selector: 'app-project-dialog',
  imports: [IconComponent],
  templateUrl: './project-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectDialogComponent {
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  protected readonly project = signal<Project | null>(null);
  protected readonly images = computed(() => {
    const project = this.project();
    return project ? [...project.screens, ...project.extraImages] : [];
  });

  open(project: Project): void {
    this.project.set(project);
    const dialog = this.dialog().nativeElement;
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  protected closeOnBackdrop(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) {
      this.close();
    }
  }
}
