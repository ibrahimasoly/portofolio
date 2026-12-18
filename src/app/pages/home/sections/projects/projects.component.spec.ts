import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PROJECTS } from '../../../../data/projects.data';
import { ProjectsComponent } from './projects.component';

describe('ProjectsComponent', () => {
  let fixture: ComponentFixture<ProjectsComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(ProjectsComponent);
    element = fixture.nativeElement;
    fixture.autoDetectChanges();
    await fixture.whenStable();
  });

  it('présente tous les projets, avec un seul actif', () => {
    const names = Array.from(element.querySelectorAll('.story h3'), (title) => title.textContent);
    expect(names).toEqual(PROJECTS.map(({ name }) => name));
    expect(element.querySelectorAll('.story.is-active').length).toBe(1);
    expect(element.querySelectorAll('[aria-current="true"]').length).toBe(1);
  });

  it('ouvre la fiche du projet choisi puis la ferme', async () => {
    const project = PROJECTS[2];
    element.querySelectorAll<HTMLButtonElement>('.story .btn')[2].click();
    await fixture.whenStable();
    const dialog = element.querySelector('dialog')!;

    expect(dialog.open).toBeTrue();
    expect(dialog.querySelector('h2')!.textContent).toBe(project.name);
    expect(dialog.querySelectorAll('.gallery img').length).toBe(project.screens.length + project.extraImages.length);
    expect(Array.from(dialog.querySelectorAll('a'), (link) => link.href)).toEqual(project.links.map(({ url }) => url));

    dialog.querySelector<HTMLButtonElement>('button')!.click();
    expect(dialog.open).toBeFalse();
  });
});
