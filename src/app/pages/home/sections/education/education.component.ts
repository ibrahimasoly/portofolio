import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CERTIFICATIONS, DIPLOMAS } from '../../../../data/profile.data';
import { IconComponent } from '../../../../shared/icon/icon.component';

@Component({
  selector: 'app-education',
  imports: [IconComponent],
  templateUrl: './education.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EducationComponent {
  protected readonly columns = [
    { title: 'Diplômes', icon: 'graduation', items: DIPLOMAS },
    { title: 'Certifications', icon: 'award', items: CERTIFICATIONS },
  ];
}
