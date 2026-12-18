import { TestBed } from '@angular/core/testing';
import { emailUrl, whatsappUrl } from './contact-links';
import { ContactComponent } from './contact.component';

describe('ContactComponent', () => {
  it('prépare un message WhatsApp avec le nom et le texte', () => {
    const open = spyOn(window, 'open');
    const fixture = TestBed.createComponent(ContactComponent);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    element.querySelector('input')!.value = 'Awa';
    element.querySelector('textarea')!.value = 'Bonjour & merci';

    element.querySelector<HTMLButtonElement>('button[value="whatsapp"]')!.click();

    expect(open).toHaveBeenCalledOnceWith('https://wa.me/22372976135?text=Bonjour%20%26%20merci%0A%0AAwa', '_blank', 'noopener');
  });

  it("n'envoie rien tant que le message est vide", () => {
    const open = spyOn(window, 'open');
    const fixture = TestBed.createComponent(ContactComponent);
    fixture.detectChanges();

    fixture.nativeElement.querySelector('button[value="whatsapp"]').click();

    expect(open).not.toHaveBeenCalled();
  });

  it('encode le sujet et le texte des liens', () => {
    expect(emailUrl('Awa & Cie', 'Bonjour')).toBe(
      "mailto:coulibalyibrahimasoly@gmail.com?subject=Message%20de%20Awa%20%26%20Cie%2C%20depuis%20le%20portfolio&body=Bonjour%0A%0AAwa%20%26%20Cie",
    );
    expect(whatsappUrl('A', 'b?')).toContain('text=b%3F');
  });
});
