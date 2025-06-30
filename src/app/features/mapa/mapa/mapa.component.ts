import {Component, ElementRef, inject, OnInit, ViewChild} from '@angular/core';
import {PaisDto} from '../../../core/models/PaisDto';
import {PaisService} from '../../../core/services/pais.service';

@Component({
  selector: 'app-mapa',
  templateUrl: './mapa.component.html',
  styleUrls: ['./mapa.component.css']
})
export class MapaComponent implements OnInit {
  paises: PaisDto[] = [];
  paisSeleccionado: PaisDto | null = null;
  paisSeleccionadoId: string | null = null;
  paisService = inject(PaisService);
  errorMessage: string | null = null;

  @ViewChild('mapSvg', { static: true }) mapRef!: ElementRef<SVGSVGElement>;

  ngOnInit(): void {
    this.listarPaises();
  }

  listarPaises(): void {
    this.paisService.listarPaises().subscribe({
      next: response => {
        this.paises = response;
        this.setupSvgClickListeners();
      },
      error: err => {
        console.log(err);
        this.errorMessage = "Ocurrio un error al obtener los paises";
      }
    })
  }
  // Metodo para adjuntar los listeners de clic a los elementos SVG de los países
  private setupSvgClickListeners(): void {
    if (!this.mapRef || !this.mapRef.nativeElement) {
      console.warn('SVG del mapa no disponible para configurar listeners.');
      return;
    }
    const countryElements = this.mapRef.nativeElement.querySelectorAll('.country');
    countryElements.forEach(countryEl => {
      // Remover el listener anterior para evitar duplicados si se llama varias veces (ej. en hot-reload)
      countryEl.removeEventListener('click', this.handleCountryClick);
      // Adjuntar el listener de clic. Usamos .bind(this) para mantener el contexto del componente.
      countryEl.addEventListener('click', this.handleCountryClick.bind(this));
    });
  }

  // Manejador de evento para el clic en un país SVG
  private handleCountryClick(event: Event): void {
    const target = event.currentTarget as SVGElement;
    const countryIdStr = target.getAttribute('id');

    if (countryIdStr) {
      const countryId = parseInt(countryIdStr, 10); // Convertir ID de string a número
      this.seleccionarPais(countryId);
    }
  }

  /**
   * Selecciona un país, haciendo una llamada al servicio para obtener su DTO completo.
   * @param id El ID numérico del país.
   */
  seleccionarPais(id: number): void {
    if (this.paisSeleccionado?.id === id) {
      this.paisSeleccionado = null;
      this.paisSeleccionadoId = null; // Para actualizar el estilo del SVG
      console.log('País deseleccionado.');
      return;
    }

    this.paisService.buscarPorId(id).subscribe({
      next: response => {
        this.paisSeleccionado = response;
        this.paisSeleccionadoId = id.toString();
        console.log('País seleccionado y datos cargados:', this.paisSeleccionado);
      },
      error: err => {
        console.error(`Error al obtener información del país con ID ${id}:`, err);
        this.errorMessage = "No se pudo cargar la información del país.";
        this.paisSeleccionado = null;
        this.paisSeleccionadoId = null;
      }
    });
  }

  estaSeleccionado(paisId: string): boolean {
    return this.paisSeleccionadoId === paisId;
  }
}
