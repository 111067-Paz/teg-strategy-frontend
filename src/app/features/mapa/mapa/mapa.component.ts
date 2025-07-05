import {Component, ElementRef, inject, OnInit, ViewChild} from '@angular/core';
import {PaisDto} from '../../../core/models/PaisDto';
import {PaisService} from '../../../core/services/pais.service';
import {AuthService} from '../../../core/services/auth.service';
import {PartidaDto} from '../../../core/models/Partida';
import {PartidaService} from '../../../core/services/partida.service';
import {PaisPartidaDto} from '../../../core/models/PaisJugadorDto';
import {JugadorPartidaDto} from '../../../core/models/JugadorDto';
import {Router, RouterLink, RouterModule} from '@angular/router';
import Swal from 'sweetalert2';
import {CommonModule, NgClass} from '@angular/common';

@Component({
  selector: 'app-mapa',
  templateUrl: './mapa.component.html',
  imports: [
    NgClass, CommonModule
  ],
  styleUrls: ['./mapa.component.css']
})
export class MapaComponent implements OnInit {
  jugadores: JugadorPartidaDto[] = [];
  paises: PaisPartidaDto[] = [];
  paisSeleccionado: PaisPartidaDto | null = null;
  paisSeleccionadoId: string | null = null;
  errorMessage: string | null = null;
  authService = inject(AuthService);
  partida: PartidaDto | null;
  usuarioId: number | null;
  idJugador: number = 0;
  router: Router = inject(Router);

  infoBoxData: {
    nombre: string;
    ejercitos: number;
    dueno: string;
  } | null = null;
  infoBoxPosition: { x: number; y: number } | null = null;

  @ViewChild('mapSvg', { static: true }) mapRef!: ElementRef<SVGSVGElement>;

  constructor() {
    this.partida = this.authService.getCurrentPartida();
    this.usuarioId = this.authService.getUserId();
    this.idJugador = this.authService.getJugadorId()!;
  }

  ngOnInit(): void {
    if (!this.partida || !this.usuarioId) {
      this.router.navigate(['/menu_principal']);
      Swal.fire({
        title: 'No hay partidas en curso',
        //text: err,
        icon: 'warning',
        confirmButtonText: 'Aceptar',
        customClass: {
          popup: 'custom-modal-swal',
          title: 'custom-modal-title-swal',
          confirmButton: 'custom-modal-btn-swal'
        }
      });
      this.router.navigate(['/login']);
      //alert("No hay partidas en curso");
      return;
    }
    this.listarPaises();
  }

  listarPaises(): void {
    if (this.partida){
      this.jugadores = this.partida.jugadores;
      this.obtenerPaises(this.jugadores);
      this.setupSvgClickListeners();
    }
  }
  obtenerPaises(jugadores: JugadorPartidaDto[]): void {
    this.paises = [];

    jugadores.forEach(jugador => {
      jugador.paises.forEach(paisJugador => {
        const paisPartida: PaisPartidaDto = {
          pais: paisJugador,
          id: jugador.id
        };
        this.paises.push(paisPartida);
      });
    });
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
      this.seleccionarPais(countryId, target);
    }
  }

  seleccionarPais(id: number, svgElement: SVGElement): void {
    // --- CAMBIO AQUÍ: Verificar si paisSeleccionado existe antes de acceder a .pais ---
    if (this.paisSeleccionado && this.paisSeleccionado.pais.id === id) {
      this.paisSeleccionado = null;
      this.paisSeleccionadoId = null;
      this.infoBoxData = null;
      this.infoBoxPosition = null;
      console.log('País deseleccionado.');
      return;
    }

    const paisEncontrado = this.paises.find((paisPartida) => paisPartida.pais.id === id);

    if (paisEncontrado) {
      this.paisSeleccionado = paisEncontrado;
      this.paisSeleccionadoId = id.toString();

      const dueno = this.jugadores.find(j => j.id === paisEncontrado.id)?.nombre || 'Sin Dueño';
      this.infoBoxData = {
        nombre: paisEncontrado.pais.nombre,
        ejercitos: paisEncontrado.pais.ejercitos,
        dueno: dueno
      };

      const bbox = svgElement.getBoundingClientRect();
      this.infoBoxPosition = {
        x: bbox.right + 10,
        y: bbox.top - 50
      };
      if (this.infoBoxPosition.y < 0) this.infoBoxPosition.y = 10;
      if (this.infoBoxPosition.x + 200 > window.innerWidth) this.infoBoxPosition.x = window.innerWidth - 210;

      console.log('País seleccionado y datos para cartelito:', this.infoBoxData);
    } else {
      console.warn(`No se encontró el país con ID ${id} en los datos de la partida.`);
      this.paisSeleccionado = null;
      this.paisSeleccionadoId = null;
      this.infoBoxData = null;
      this.infoBoxPosition = null;
    }
  }

  estaSeleccionado(paisId: string): boolean {
    return this.paisSeleccionadoId === paisId;
  }

  esPaisEnTurno(paisId: string): boolean {
    return !!this.partida
      && !!this.idJugador
      && this.partida.jugadores.find(j=> j.id === this.idJugador)!.paises
        .some(p => p.id.toString() === paisId);
  }
  closeInfoBox(): void {
    this.infoBoxData = null;
    this.infoBoxPosition = null;
    this.paisSeleccionado = null; // Deseleccionar el país también
    this.paisSeleccionadoId = null;
  }
}
