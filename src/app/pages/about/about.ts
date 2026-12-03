import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { LanguageService } from '../../services/language';

@Component({
  selector: 'about-page',
  imports: [],
  templateUrl: './about.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './about.css',
})
export class About {
  readonly languageService = inject(LanguageService);
}
