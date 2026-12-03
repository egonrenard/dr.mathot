import { Component, ElementRef, OnDestroy, afterNextRender, inject, ChangeDetectionStrategy } from '@angular/core';
import { LanguageService, SupportedLanguage } from '../../services/language';
import { PdfBox } from '../../components/pdf-box/pdf-box';
import { LinkBox } from '../../components/link-box/link-box';

@Component({
  selector: 'pratical-info',
  imports: [PdfBox, LinkBox],
  templateUrl: './pratical-info.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './pratical-info.css',
})
export class PraticalInfo implements OnDestroy {
  readonly languageService = inject(LanguageService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly onResize = () => this.updateHeroOffset();

  constructor() {
    // Alleen in de browser: meet hoe ver de pagina onder de bovenkant begint
    // (= hoogte van de header), zodat foto + knoppenband samen precies het
    // resterende scherm vullen.
    afterNextRender(() => {
      this.updateHeroOffset();
      window.addEventListener('resize', this.onResize);
    });
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', this.onResize);
    }
  }

  private updateHeroOffset(): void {
    const el = this.host.nativeElement;
    const top = el.getBoundingClientRect().top + window.scrollY;
    el.style.setProperty('--pi-hero-offset', `${Math.max(0, Math.round(top))}px`);
  }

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
