export interface MovimientoResponseDto {
  id: number;
  tipoMovimiento: string;
  paisOrigen: string;
  paisDestino:string
  jugador:string;
  fechaHora: Date;
  tropasInvolucradas: number;
  partida:string;
  tarjetasPais: string[];
}

export interface MovimientoCreateDto{
  tipoMovimientoId:number;
  paisJugadorId:number;
  paisAtacadoId:number;
  jugadorId:number;
  fechaHora:Date;
  tropasInvolucradas:number;
  partidaId:number;
  tarjetaPaisIds:number[];
}
