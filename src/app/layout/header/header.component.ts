import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE } from '../../data/profile.data';
import { IconComponent } from '../../shared/icon/icon.component';
import { ThemeService } from '../../shared/theme/theme.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, IconComponent],
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(keydown.escape)': 'menuOpen.set(false)' },
})
export class HeaderComponent {
  protected readonly themeService = inject(ThemeService);
  protected readonly profile = PROFILE;
  protected readonly menuOpen = signal(false);
  protected readonly isDark = computed(() => this.themeService.theme() === 'dark');
  protected readonly links = [
    { label: 'Projets', fragment: 'projets' },
    { label: 'Expériences', fragment: 'experiences' },
    { label: 'Compétences', fragment: 'competences' },
    { label: 'Formation', fragment: 'formation' },
  ];
}
