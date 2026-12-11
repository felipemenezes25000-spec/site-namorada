export interface RailStop {
  /** id da seção na página (âncora). */
  id: string;
  /** Nome curto do ponto. */
  label: string;
}

/**
 * Trilho de losangos: APOSENTADO no redesenho 2026-12 (a direção visual tirou o trilho lateral).
 * O componente continua exportado, sem renderizar nada, para as páginas que ainda o montam não
 * quebrarem; a classe `has-rail` já não tem efeito no CSS. As páginas devem parar de usá-lo.
 */
export function FioRail(props: { stops: RailStop[] }) {
  void props;
  return null;
}
