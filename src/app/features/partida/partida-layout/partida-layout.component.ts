import {Component, inject, OnDestroy, OnInit} from '@angular/core';
import {PartidaSidebarComponent} from '../partida-sidebar/partida-sidebar.component';
import {MapaComponent} from '../../mapa/mapa/mapa.component';
import {PartidaHeaderComponent} from '../partida-header/partida-header.component';
import {EMPTY, forkJoin, interval, map, of, startWith, Subscription, switchMap} from 'rxjs';
import {PartidaService} from '../../../core/services/partida.service';
import {Router} from '@angular/router';
import {VerObjetivoComponent} from '../../help/ver-objetivo/ver-objetivo.component';
import {JugadorService} from '../../../core/services/jugador.service';
import {TarjetaObjetivoDto} from '../../../core/models/TarjetaObjetivoDto';
import {PaisJugadorDto} from '../../../core/models/PaisJugadorDto';
import {PartidaDto} from '../../../core/models/Partida';
import {AuthService} from '../../../core/services/auth.service';
import {TarjetaPaisDto} from '../../../core/models/TarjetaPaisDto';
import {VerTarjetaPaisComponent} from '../../help/ver-tarjeta-pais/ver-tarjeta-pais.component';
import {AttackData, AttackModalComponent} from '../attack-modal/attack-modal.component';
import {GameManagmentService} from '../../../core/services/game-managment.service';
import {ModoReagruparComponent, ReagruparData} from '../modo-reagrupar/modo-reagrupar.component';
import {PaisService} from '../../../core/services/pais.service';
import {PaisResumenDto} from '../../../core/models/PaisResumenDto';
import {SolicitarTarjetaComponent} from '../solicitar-tarjeta/solicitar-tarjeta.component';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import Swal from 'sweetalert2';

type Phase = 'OBJETIVO' | 'PAISES' | 'EJERCITOS' | 'ACCIONES';

@Component({
  selector: 'app-partida-layout',
  imports: [
    PartidaSidebarComponent,
    MapaComponent,
    PartidaHeaderComponent,
    VerObjetivoComponent,
    VerTarjetaPaisComponent,
    AttackModalComponent,
    ModoReagruparComponent,
    SolicitarTarjetaComponent,
  ],
  templateUrl: './partida-layout.component.html',
  styleUrl: './partida-layout.component.css'
})
export class PartidaLayoutComponent implements OnInit, OnDestroy {

  // --- estado UI ---
  phase: Phase = 'OBJETIVO';
  paisesList: PaisJugadorDto[] = [];
  // bandera para controlar boton pausa y reanudar
  paused = false;
  // Para el modal de objetivo
  showObjetivo = false;
  objetivoTexto = '';
  ejercitosRestantes = 0;
  private ejercitosAgregados = new Map<number,number>();

  // Modals de acción
  showAttackModal = false;
  showRegroupModal = false;
  showDefensiveModal = false;
  showRequestCardModal = false;
  solicitarTarjeta = false;
  tarjetaRecibida!: TarjetaPaisDto;

  // “Mis Países”
  private previousPhase: Phase | null = null;   // guarda la fase anterior para volver
  // bandera: true mientras el jugador esté navegando en “PAISES”
  private manualMode = false;


  // Datos de quién juega
//currentPlayerId  viene del AuthService y es siempre el ID de quien está logueado.
  currentPlayerId!: number | null;
  currentPlayer!: string;
  myPlayerColor!: string;
  myPlayerName!: string;
  partidaId: number | undefined;
  partida :PartidaDto|null ;

  // Subscripciones
  private subscription: Subscription = new Subscription();
  private timerSub!: Subscription;

  private gamer = inject(GameManagmentService);
  authService: AuthService = inject(AuthService);
  paisesDestino: PaisResumenDto[] = [];
  private paisService = inject(PaisService)
  errorMessage: string = '';
  constructor(
    private partidaService: PartidaService,
    private jugadorService: JugadorService,
    private router: Router,
  ) {
    this.partidaId = this.authService.getCurrentPartida()?.id;
    this.currentPlayerId = this.authService.getJugadorId()!;
    this.openObjetivo();
    this.partida = this.authService.getCurrentPartida()!;
    this.currentPlayer = this.authService.getCurrentPartida()!.turnoActual.nombre.toUpperCase();
  }

  onPaisOrigenSeleccionado(idPaisOrigen: number) {
    // Obtengo los países limítrofes al país origen
    const limitrofes = this.paisService.buscarLimitrofesById(idPaisOrigen);

    // Filtrar solo los países que no pertenecen al jugador actual (enemigos)
    this.paisService.buscarLimitrofesById(idPaisOrigen).pipe(
      map(limitrofes => limitrofes.filter(pais => pais.id !== this.currentPlayerId))
    ).subscribe(filteredLimitrofes => {
      this.paisesDestino = filteredLimitrofes;
    });
  }

  ngOnInit(): void {
    const partida = this.authService.getCurrentPartida()!;
    this.partidaId = partida.id;
    this.currentPlayerId = this.authService.getJugadorId()!;
    const myPlayer = partida.jugadores.find(j => j.id === this.currentPlayerId);
    this.myPlayerName = myPlayer?.nombre ?? '';
    this.myPlayerColor = myPlayer?.color?.descripcion?.toLowerCase() ?? 'negro';
    // cargar el texto del objetivo y disparar el modal
    // this.openObjetivo();
    //refrescar inmediatamente y luego cada 2seg
    this.loadPaisesDelJugador();
    this.timerSub = interval(2000)
      .pipe(startWith(0),
        switchMap(() => {
          if (this.manualMode) {
            return EMPTY;
          }
          return this.partidaService.getPartida(this.partidaId!);
        }))
      .subscribe({
        next: (partida: PartidaDto) => {
          // asignar la fase según la descripción que viene del back
          this.phase = this.mapEstadoToPhase(partida.estado);
          // si entramos en PAISES, pedimos la lista de países
          if (this.phase === 'PAISES' && !this.manualMode) {
            this.manualMode = true;
            const me = partida.jugadores
              .find(j => j.id === this.currentPlayerId);
            this.paisesList = me?.paises ?? [];
          }
          this.currentPlayer = partida.turnoActual.nombre.toUpperCase();

          this.partidaService.finalizarPartidaPorId(this.partidaId!);

        },
        error: (err) => {
          Swal.fire({
            title: 'Error al obtener los Paises',
            //text: err,
            icon: 'warning',
            confirmButtonText: 'Aceptar',
            customClass: {
              popup: 'custom-modal-swal',
              title: 'custom-modal-title-swal',
              confirmButton: 'custom-modal-btn-swal'
            }
          });
        }
      });
  }

  private mapEstadoToPhase(estado: string): Phase {
    switch (estado) {
      case 'CREADA':
      case 'INICIADA':
        return 'OBJETIVO';
      default:
        return 'ACCIONES';
    }
  }

  onAbandonarPartida(): void {
    Swal.fire({
      title: '¿Confirma que desea abandonar la partida?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Sí, abandonar',
      cancelButtonText: 'No, continuar',
      customClass: {
        popup: 'custom-modal-swal',
        title: 'custom-modal-title-swal',
        confirmButton: 'custom-modal-btn-swal',
        cancelButton: 'custom-modal-cancel-btn-swal'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        this.jugadorService.abandonarPartida(this.currentPlayerId!, this.partidaId!)
          .subscribe({
            next: response => {
              this.router.navigate(['/menu_principal']);
            },
            error: err => {
              Swal.fire({
                title: 'Error al abandonar partida',
                //text: err,
                icon: 'warning',
                confirmButtonText: 'Aceptar',
                customClass: {
                  popup: 'custom-modal-swal',
                  title: 'custom-modal-title-swal',
                  confirmButton: 'custom-modal-btn-swal'
                }
              });
            }
          });
      }
    });
  }

  openObjetivo() {
    this.partidaService.getPartida(this.partidaId!)
      .subscribe({
        next: (partida) => {
          this.partida = partida;
          const jugadorEnTurno = partida.turnoActual.id;
          this.jugadorService.getObjetivoSecreto(jugadorEnTurno)
            .subscribe({
              next:(dto) => {
                this.objetivoTexto = dto.descripcion;
                this.showObjetivo = true;
              },
              error: (err) => {
                Swal.fire({
                  title: 'Error al abrir objetivo',
                  icon: 'warning',
                  confirmButtonText: 'Aceptar',
                  customClass: {
                    popup: 'custom-modal-swal',
                    title: 'custom-modal-title-swal',
                    confirmButton: 'custom-modal-btn-swal'
                  }
                });
              }
            })
        },
        error: (err) => {
          Swal.fire({
            title: 'Error al obtener la partida',
            //text: err,
            icon: 'warning',
            confirmButtonText: 'Aceptar',
            customClass: {
              popup: 'custom-modal-swal',
              title: 'custom-modal-title-swal',
              confirmButton: 'custom-modal-btn-swal'
            }
          });
        }
      });
  }

  onSecretClose(): void {
    this.showObjetivo = false;
    this.manualMode = false;
    this.phase = 'ACCIONES';
  }

  onTerritoryOk(): void {
    // Reenvía cada par (idPais,cant) al servicio
    for (const [idPais, cant] of this.ejercitosAgregados) {
      this.jugadorService.agregarEjercito(
        this.currentPlayerId!,
        idPais,
        cant
      ).subscribe();
    }
    this.manualMode = false;
    this.phase = 'ACCIONES';
  }
  onFinishTurn() {
    /*let partida = this.authService.getCurrentPartida();
    if (!partida) {
      return;
    }
    this.partidaService.obtenerPartidaPorId(partida.id).pipe(
      switchMap((parti: PartidaDto) =>
        this.jugadorService.finalizarTurno(parti.turnoActual.id).pipe(
          switchMap(() => this.partidaService.jugarTurno(parti.id)),
          switchMap(() => this.partidaService.obtenerPartidaPorId(parti.id))
        )
      )
    ).subscribe({
      next: (partidaActualizada: PartidaDto) => {
        this.authService.setCurrentPartida(partidaActualizada);
        console.log("Turno finalizado y cambiado correctamente", partidaActualizada);
      },
      error: (err) => {
        Swal.fire({
          title: 'Error al finalizar el turno',
          text: typeof err === 'string' ? err : err?.message || 'Ocurrió un error inesperado.',
          icon: 'error',
          confirmButtonText: 'Aceptar',
          customClass: {
            popup: 'custom-modal-swal',
            title: 'custom-modal-title-swal',
            confirmButton: 'custom-modal-btn-swal'
          }
        });
      }
    });*/
    if (!this.partida!.turnoActual.esBot) {
      this.jugarTurno();
    }
    this.partidaService.cambiarTurno(this.partida?.id!).subscribe({
      next: response => {
        this.partida = response;
        this.authService.setCurrentPartida(response);
        this.currentPlayer = response.turnoActual.nombre.toUpperCase();
        if (this.partida.turnoActual.esBot) {
          this.jugarTurno();
        }
        console.log(response);
      },
      error: err => {
        this.errorMessage = "Error al cambiar el turno" + err.message;
      }
    })

  }
  //Todo: Probar finalizar turnos hasta que de error en esta línea
  jugarTurno(): void {
    this.partidaService.jugarTurno(this.partidaId!).subscribe({
      next: () => {
        if (this.partida!.turnoActual.esBot) {
          this.onFinishTurn();
        }
      },
      error: err => {
        this.errorMessage = "Error al intentar jugar" + err.message;
      }
    })
  }


  handleCountryClick(pais: PaisJugadorDto) {
    if (this.phase !== 'EJERCITOS' || this.ejercitosRestantes <= 0) return;

    const prev = this.ejercitosAgregados.get(pais.id) ?? 0;
    this.ejercitosAgregados.set(pais.id, prev + 1);   // acumula

    // Actualiza la UI sumando el ejército en la lista
    this.paisesList = this.paisesList.map(p =>
      p.id === pais.id
        ? { ...p, ejercitos: p.ejercitos + 1 }
        : p
    );

    this.ejercitosRestantes--;
  }

  /** Al click “Mis Países” guardo la fase actual y paso a PAISES */
  onMisPaises(): void {
    this.previousPhase = this.phase;
    this.manualMode = true;
    this.phase = 'PAISES';
    this.loadPaisesDelJugador();  // recarga la lista real
  }

  /** OK de “Mis Países” vuelve a ACCIONES */
  onPaisOk(): void {
    this.manualMode = false;
    this.phase = 'ACCIONES';
  }

  /** OK de “Incorporar Ejército” guarda y vuelve a ACCIONES */
  onEjercitoOk(): void {

    if (this.ejercitosAgregados.size === 0) {
      this.manualMode = false;
      this.phase = 'ACCIONES';
      return;
    }

    this.partidaService.getPartida(this.partidaId!)
      .pipe(
        switchMap(partida => {
          this.partida = partida;
          const jugadorEnTurnoId = partida.turnoActual.id;

          const requests = Array.from(this.ejercitosAgregados.entries()).map(
            ([idPais, cantidad]) =>
              this.jugadorService.agregarEjercito(
                jugadorEnTurnoId,
                idPais,
                cantidad
              )
          );
          if (requests.length === 0){
            return of([] as number[]);
          }
          // forkJoin para ejecutar en paralelo y esperar a todas
          return forkJoin(requests);
        }),
    switchMap(() => this.partidaService.getPartida(this.partidaId!))
  ).subscribe({
        next: partidaActualizada => {
          this.partida = partidaActualizada;
          this.paisesList = partidaActualizada.turnoActual.paises;
          this.ejercitosAgregados.clear();
          this.manualMode = false;
          this.phase = 'ACCIONES';
        },
        error: err => {
          Swal.fire({
            title: 'Error al guardar los ejércitos',
            icon: 'warning',
            confirmButtonText: 'Aceptar',
            customClass: {
              popup: 'custom-modal-swal',
              title: 'custom-modal-title-swal',
              confirmButton: 'custom-modal-btn-swal'
            }
          });
          this.phase = 'EJERCITOS';
        }
      });
  }

  private loadPaisesDelJugador() {
    this.partidaService.getPartida(this.partidaId!)
      .subscribe({
        next: (partida: PartidaDto) => {
          this.partida = partida;
          this.paisesList = partida.jugadores.find(j=> j.id === this.currentPlayerId!)!.paises;
        },
        error: (err: any) => {
          Swal.fire({
            title: 'Error al cargar los paises del jugador',
            //text: err,
            icon: 'warning',
            confirmButtonText: 'Aceptar',
            customClass: {
              popup: 'custom-modal-swal',
              title: 'custom-modal-title-swal',
              confirmButton: 'custom-modal-btn-swal'
            }
          });
          this.paisesList = [];
        }
      });
  }

  onTogglePause(): void {
    if (!this.paused) {
      this.partidaService.pausarPartida(this.partidaId!)
        .subscribe({
          next: () => {
            this.paused = true;
          },
          error: err => {
            Swal.fire({
              title: 'No se pudo cargar la partida',
              //text: err,
              icon: 'warning',
              confirmButtonText: 'Aceptar',
              customClass: {
                popup: 'custom-modal-swal',
                title: 'custom-modal-title-swal',
                confirmButton: 'custom-modal-btn-swal'
              }
            });
          }
        });
    } else {
      this.partidaService.reanudarPartida(this.partidaId!)
        .subscribe({
          next: response => {
            this.authService.setCurrentPartida(response);
            this.paused = false;
          },
          error: err => {
            Swal.fire({
              title: 'No se pudo renaudar la partida',
              //text: err,
              icon: 'warning',
              confirmButtonText: 'Aceptar',
              customClass: {
                popup: 'custom-modal-swal',
                title: 'custom-modal-title-swal',
                confirmButton: 'custom-modal-btn-swal'
              }
            });
          }
        });
    }
  }

  onIncorporarEjercito() {
    this.manualMode = true;
    this.phase = 'EJERCITOS';

    this.partidaService.getPartida(this.partidaId!)
      .subscribe({
        next: partida => {
          const jugadorLogueado = partida.jugadores
            .find(jugador => jugador.id === this.currentPlayerId!);

          this.paisesList = jugadorLogueado?.paises ?? [];
          this.ejercitosRestantes = jugadorLogueado?.ejercitosAAgregar ?? 0;

          this.ejercitosAgregados.clear();
        },
        error: err => {
          Swal.fire({
            title: 'Error al obtener ejércitos',
            icon: 'warning',
            confirmButtonText: 'Aceptar',
            customClass: {
              popup: 'custom-modal-swal',
              title: 'custom-modal-title-swal',
              confirmButton: 'custom-modal-btn-swal'
            }
          });
          this.phase = 'ACCIONES';
          this.manualMode = false;
        }
      });
  }


  onAtacar() {
    this.showAttackModal = true;
  }
  closeAttackModal() {
    this.showAttackModal = false;
  }

  onReagrupar() {
    this.showRegroupModal = true;
  }
  cerrarReagruparModal() {
    this.showRegroupModal = false;
  }
  onReagruparConfirmado(reagruparData: ReagruparData) {
    this.jugadorService.reagrupar(
      this.currentPlayerId!,
      reagruparData.paisOrigen,
      reagruparData.paisDestino,
      reagruparData.ejercitos,
    ).subscribe({
      next: () => {
        alert('Reagrupación realizada');
        this.cerrarReagruparModal();
      },
      error: (error) => {
        console.error('Error al reagrupar:', error);
        Swal.fire({
          title: 'Error en el reagrupamiento',
          //text: error,
          icon: 'warning',
          confirmButtonText: 'Aceptar',
          customClass: {
            popup: 'custom-modal-swal',
            title: 'custom-modal-title-swal',
            confirmButton: 'custom-modal-btn-swal'
          }
        });
      }
    });
  }
  onAttackConfirmed(attackData: AttackData) {
    this.jugadorService.atacar(
      this.currentPlayerId!,
      attackData.paisOrigen,
      attackData.paisDestino,
      attackData.ejercitoAtaque,
      attackData.jugadorDefensor.id
    ).subscribe({
      next: () => {
        console.log('Ataque realizado exitosamente');
        this.closeAttackModal();
      },
      error: (error) => {
        console.error('Error al atacar:', error);
        Swal.fire({
          title: 'Error al realizar ataque',
          //text: error,
          icon: 'warning',
          confirmButtonText: 'Aceptar',
          customClass: {
            popup: 'custom-modal-swal',
            title: 'custom-modal-title-swal',
            confirmButton: 'custom-modal-btn-swal'
          }
        });
      }
    });
  }

  onCanjeDefensivo() {
    this.showDefensiveModal = true;
  }

  onSolicitarTarjeta() {
    this.jugadorService.solicitarTarjeta(this.currentPlayerId!)
      .subscribe({
        next: (tarjeta: TarjetaPaisDto) => {
          this.tarjetaRecibida = tarjeta;
          this.showRequestCardModal = true;
        },
        error: err => {
          Swal.fire({
            title: 'Error al solicitar tarjeta',
            //text: err,
            icon: 'warning',
            confirmButtonText: 'Aceptar',
            customClass: {
              popup: 'custom-modal-swal',
              title: 'custom-modal-title-swal',
              confirmButton: 'custom-modal-btn-swal'
            }
          });
        }
      });
  }

  onTarjetaClose(): void {
    this.showRequestCardModal = false;
  }

  private onPhaseChange(newPhase: Phase) {
    this.phase = newPhase;
    if (newPhase === 'PAISES') {
      this.loadPaisesDelJugador();
    }
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    this.timerSub.unsubscribe();
  }
}
