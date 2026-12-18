import { ChangeDetectionStrategy, Component } from '@angular/core';
import { OTHER_SKILLS, SKILL_GROUPS } from '../../../../data/skills.data';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsComponent {
  protected readonly groups = SKILL_GROUPS;
  protected readonly otherSkills = OTHER_SKILLS;
}
