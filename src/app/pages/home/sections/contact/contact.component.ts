import { ChangeDetectionStrategy, Component, DOCUMENT, inject } from '@angular/core';
import { PROFILE } from '../../../../data/profile.data';
import { IconComponent } from '../../../../shared/icon/icon.component';
import { emailUrl, whatsappUrl } from './contact-links';

@Component({
  selector: 'app-contact',
  imports: [IconComponent],
  templateUrl: './contact.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent {
  private readonly window = inject(DOCUMENT).defaultView!;
  protected readonly profile = PROFILE;
  protected readonly year = new Date().getFullYear();
  protected readonly channels = [
    { icon: 'mail', label: 'E-mail', text: PROFILE.email, url: `mailto:${PROFILE.email}`, external: false },
    { icon: 'whatsapp', label: 'WhatsApp', text: 'Écrire sur WhatsApp', url: PROFILE.whatsappUrl, external: true },
    { icon: 'phone', label: 'Téléphone', text: PROFILE.phone, url: PROFILE.phoneUrl, external: false },
    { icon: 'linkedin', label: 'LinkedIn', text: 'Voir mon profil', url: PROFILE.linkedinUrl, external: true },
  ];

  /** Le site n'a pas de serveur : le message s'ouvre, déjà écrit, dans l'application du visiteur. */
  protected send(event: SubmitEvent, name: string, message: string): void {
    event.preventDefault();
    if ((event.submitter as HTMLButtonElement | null)?.value === 'email') {
      this.window.location.href = emailUrl(name, message);
    } else {
      this.window.open(whatsappUrl(name, message), '_blank', 'noopener');
    }
  }
}
