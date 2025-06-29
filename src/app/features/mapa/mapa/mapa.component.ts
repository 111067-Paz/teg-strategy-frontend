import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';

@Component({
  selector: 'app-mapa',
  templateUrl: './mapa.component.html',
  styleUrls: ['./mapa.component.css']
})
export class MapaComponent implements OnInit {


  ngOnInit(): void {
  }


  /*selectedCountry: string | null = null;
  selectCountry(country: string) {
    this.selectedCountry = country;
  }
  troopCounts: Record<string, number> = {
    argentina: 5,
    brasil: 2,
    canada: 0,
    china: 3
  };

  @ViewChild('mapSvg', { static: true }) mapRef!: ElementRef<SVGSVGElement>;

  ngOnInit(): void {
    const countries = this.mapRef.nativeElement.querySelectorAll('.country');

    countries.forEach(country => {
      country.addEventListener('click', (e: Event) => {
        e.preventDefault();
        const id = country.getAttribute('id') || '';
        this.onCountrySelect(id);
      });

      country.addEventListener('contextmenu', (e: Event) => {
        e.preventDefault();
        const id = country.getAttribute('id') || '';
        this.onCountryRightClick(id);
      });
    });
  }

  onCountrySelect(id: string): void {
    this.selectedCountry = id;
  }

  onCountryRightClick(id: string): boolean {
    alert(`Right-clicked on ${id}`);
    return false;
  }

  getTroopPosition(countryId: string): { x: number; y: number } | null {
    const el = this.mapRef.nativeElement.querySelector(`#${countryId}`) as SVGGraphicsElement;
    if (!el) return null;

    const bbox = el.getBBox();
    return { x: bbox.x + bbox.width / 2, y: bbox.y + bbox.height / 2 };
  }

  get troopEntries(): [string, number][] {
    return Object.entries(this.troopCounts).filter(([_, count]) => count > 0);
  }*/
}
