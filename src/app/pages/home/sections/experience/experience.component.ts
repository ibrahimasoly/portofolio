import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EXPERIENCES } from '../../../../data/profile.data';
import { IconComponent } from '../../../../shared/icon/icon.component';

@Component({
  selector: 'app-experience',
  imports: [IconComponent],
  templateUrl: './experience.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceComponent {
  protected readonly experiences = EXPERIENCES;
}
