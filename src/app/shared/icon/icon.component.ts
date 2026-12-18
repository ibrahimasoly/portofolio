import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Icône décorative du fichier `assets/icons/ui.svg`. Le texte voisin porte le sens. */
@Component({
  selector: 'app-icon',
  template: `<svg class="icon" aria-hidden="true" focusable="false"><use [attr.href]="href()" /></svg>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconComponent {
  readonly name = input.required<string>();
  protected readonly href = computed(() => `assets/icons/ui.svg#${this.name()}`);
}
