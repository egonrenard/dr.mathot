import { LanguageService } from '../../services/language';
import { Component, ElementRef, OnDestroy, afterNextRender, inject, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'home-page',
  imports: [RouterLink],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home.css',
})
export class Home implements OnDestroy {
  readonly languageService = inject(LanguageService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly onResize = () => this.updateHeroOffset();

  constructor() {
    // Alleen in de browser: meet hoe ver de pagina onder de bovenkant begint
    // (= hoogte van de header), zodat foto + band samen precies het
    // resterende scherm vullen. Zelfde aanpak als op Praktische info.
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
    el.style.setProperty('--home-hero-offset', `${Math.max(0, Math.round(top))}px`);
  }
}
