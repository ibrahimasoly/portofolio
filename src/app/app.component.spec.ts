import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { AppComponent } from './app.component';
import { routes } from './app.routes';

describe('AppComponent', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter(routes)] }));

  it('affiche la barre de navigation et un lien vers le contenu', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;

    element.querySelector<HTMLAnchorElement>('.skip-link')!.click();

    expect(element.querySelector('app-header')).not.toBeNull();
    expect(element.querySelector('main')!.id).toBe('contenu');
  });

  const redirects: Record<string, string> = {
    '/home': '/',
    '/acceuil/competence': '/#competences',
    '/cabinet': '/#projets',
    '/busTransport': '/#projets',
    '/myLogoment': '/#projets',
    '/ecommerce': '/#projets',
  };
  for (const [from, to] of Object.entries(redirects)) {
    it(`redirige l'ancienne adresse ${from} vers ${to}`, async () => {
      await RouterTestingHarness.create(from);
      expect(TestBed.inject(Router).url).toBe(to);
    });
  }

  it('affiche une page dédiée pour une adresse inconnue', async () => {
    const harness = await RouterTestingHarness.create('/inconnue');
    expect(harness.routeNativeElement!.querySelector('h1')!.textContent).toContain("n'existe pas");
  });
});
