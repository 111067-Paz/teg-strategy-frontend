/**
 * Interfaz que define los métodos en común que deben tener los jugadores en el juego,
 * ya sea bot o jugador real.
 */
export interface IJugador {
  atacar(): void;

  reagrupar(): void;

  agregarEjercito(): void;

  solicitarTarjeta(): void;

  canjearTarjetas(): void;

  pasarTurno(): void;

  abandonarPartida(): void;

  arrojarDados(): void;
}
