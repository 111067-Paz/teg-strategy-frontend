
export interface EstadoDto {
  idEstado: number;
  descripcion: string;
}

export enum Estado {

  Creada = 'creada',
  Iniciada = 'iniciada',
  PrimeraRonda = 'primeraRonda',
  SegundaRonda = 'segundaRonda',
  InicioHostilidades = 'inicioHostilidades',
  EnCurso = 'enCurso',
  Pausada = 'pausada',
  Finalizada = 'finalizada',
}
