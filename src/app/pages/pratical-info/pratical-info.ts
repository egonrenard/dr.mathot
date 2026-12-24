import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService, SupportedLanguage } from '../../services/language';
import { PdfBox } from '../../components/pdf-box/pdf-box';
import { LinkBox } from '../../components/link-box/link-box';

@Component({
  selector: 'pratical-info',
  imports: [RouterLink, PdfBox, LinkBox],
  templateUrl: './pratical-info.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './pratical-info.css',
})
export class PraticalInfo {
  readonly languageService = inject(LanguageService);

  private readonly dpaUrls: Record<SupportedLanguage, string> = {
    nl: 'https://www.gegevensbeschermingsautoriteit.be/burger',
    fr: 'https://www.autoriteprotectiondonnees.be/citoyen',
    en: 'https://www.dataprotectionauthority.be/citizen',
  };

  getDataProtectionAuthorityUrl(): string {
    return this.dpaUrls[this.languageService.currentLanguage()];
  }

  scrollToSection(id: string): void {
    if (typeof document === 'undefined') return;

    const target = document.getElementById(id);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
