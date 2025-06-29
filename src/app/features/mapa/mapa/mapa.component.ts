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
  pais: PaisDto | null = null;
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
      },
      error: err => {
        console.log(err);
        this.errorMessage = "Ocurrio un error al obtener los paises";
      }
    })
  }
}
