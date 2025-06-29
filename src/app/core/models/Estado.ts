
export interface EstadoDto {
  idEstado: number;
  descripcion: string;
}

export enum Estado {

  CREADA = 'CREADA',
  INICIADA = 'INICIADA',
  PRIMERA_RONDA = 'PRIMERA_RONDA',
  SEGUNDA_RONDA = 'SEGUNDA_RONDA',
  INICIO_HOSTILIDADES = 'INICIO_HOSTILIDADES',
  EN_CURSO = 'EN_CURSO',
  PAUSADA = 'PAUSADA',
  FINALIZADA = 'FINALIZADA',
}
