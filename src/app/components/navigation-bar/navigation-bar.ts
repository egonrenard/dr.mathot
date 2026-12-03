import { Component, Input, inject, ChangeDetectionStrategy } from '@angular/core';
import { NavigationButton } from '../navigation-button/navigation-button';
import { LanguageService } from '../../services/language';

@Component({
  selector: 'navigation-bar',
  imports: [NavigationButton],
  templateUrl: './navigation-bar.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './navigation-bar.css',
})
export class NavigationBar {
  readonly languageService = inject(LanguageService);
  @Input() navButtons!: { id: number; label: string; routerLink?: string; icon?: string; isDarkRed?: boolean }[];
  @Input() theme?: string;
}
