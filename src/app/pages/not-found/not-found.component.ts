import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="not-found wrap">
      <h1>Cette page n'existe pas</h1>
      <p class="soft">L'adresse a peut-être changé. Les projets et les coordonnées sont sur l'accueil.</p>
      <a class="btn" routerLink="/">Revenir à l'accueil</a>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundComponent {}
