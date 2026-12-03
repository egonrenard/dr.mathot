import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { LanguageService } from '../../services/language';

@Component({
  selector: 'app-disclaimer',
  imports: [],
  templateUrl: './disclaimer.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './disclaimer.css',
})
export class Disclaimer {
  readonly languageService = inject(LanguageService);
}
