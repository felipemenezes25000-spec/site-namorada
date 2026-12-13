/* As âncoras abrem documentos completos para preservar transições nativas entre páginas.
   Os retratos e as ilustrações têm formatos, cortes e tamanhos próprios em picture. */
/* eslint-disable @next/next/no-html-link-for-pages */
import { Icon } from "@/components/experience/icon";
import { TreatmentArt } from "@/components/experience/treatment-art";
export function Cards() {
  return (
    <>
      <a
        className="tcard"
        href="/tratamentos/avaliacao-odontologica"
        aria-label="Avaliação odontológica"
      >
        <TreatmentArt slug="avaliacao-odontologica" />
        <span className="cap">
          <span>
            Avaliação odontológica<small>Exame e plano de cuidado</small>
          </span>
          <span className="more">
            <Icon name="plus" />
          </span>
        </span>
      </a>
      <a className="tcard" href="/tratamentos/clareamento-dental" aria-label="Clareamento dental">
        <TreatmentArt slug="clareamento-dental" />
        <span className="cap">
          <span>
            Clareamento dental<small>Planejamento da cor</small>
          </span>
          <span className="more">
            <Icon name="plus" />
          </span>
        </span>
      </a>
      <a className="tcard" href="/tratamentos/limpeza-dental" aria-label="Limpeza dental">
        <TreatmentArt slug="limpeza-dental" />
        <span className="cap">
          <span>
            Limpeza dental<small>Placa, tártaro e polimento</small>
          </span>
          <span className="more">
            <Icon name="plus" />
          </span>
        </span>
      </a>
      <a className="tcard" href="/tratamentos/restauracoes" aria-label="Restaurações">
        <TreatmentArt slug="restauracoes" />
        <span className="cap">
          <span>
            Restaurações<small>Reconstrução em resina</small>
          </span>
          <span className="more">
            <Icon name="plus" />
          </span>
        </span>
      </a>
      <a className="tcard" href="/tratamentos/prevencao" aria-label="Prevenção odontológica">
        <TreatmentArt slug="prevencao" />
        <span className="cap">
          <span>
            Prevenção odontológica<small>Cuidados de rotina</small>
          </span>
          <span className="more">
            <Icon name="plus" />
          </span>
        </span>
      </a>
      <a className="tcard" href="/tratamentos/cirurgia-oral" aria-label="Cirurgia oral">
        <TreatmentArt slug="cirurgia-oral" />
        <span className="cap">
          <span>
            Cirurgia oral<small>Extrações e sisos</small>
          </span>
          <span className="more">
            <Icon name="plus" />
          </span>
        </span>
      </a>
      <a className="tcard" href="/tratamentos/implante" aria-label="Implante dentário">
        <TreatmentArt slug="implante" />
        <span className="cap">
          <span>
            Implante dentário<small>Reposição de dentes</small>
          </span>
          <span className="more">
            <Icon name="plus" />
          </span>
        </span>
      </a>
      <a
        className="tcard"
        href="/tratamentos/cirurgia-buco-maxilo-facial"
        aria-label="Dentes inclusos"
      >
        <TreatmentArt slug="cirurgia-buco-maxilo-facial" />
        <span className="cap">
          <span>
            Dentes inclusos<small>Posição do siso</small>
          </span>
          <span className="more">
            <Icon name="plus" />
          </span>
        </span>
      </a>
    </>
  );
}
export function Gallery() {
  return (
    <section className="pad care rise" id="tratamentos">
      <div className="wrap">
        <div className="sectionhead">
          <div>
            <span className="tag">Clínica geral</span>
            <h2>
              Tratamentos <em>em detalhe.</em>
            </h2>
          </div>
          <div className="tools">
            <a className="textlink" href="/tratamentos">
              Ver todos os tratamentos
            </a>
            <button className="round prev" aria-label="Tratamentos anteriores">
              <Icon name="back" />
            </button>
            <button className="round next" aria-label="Próximos tratamentos">
              <Icon name="next" />
            </button>
          </div>
        </div>
        <div className="slider" tabIndex={0} role="region" aria-label="Galeria dos tratamentos">
          <Cards />
        </div>
        <div className="scrolltrack">
          <span></span>
        </div>
        <div className="gallery-caption">Ilustrações dos procedimentos</div>
        <a className="textlink mobile-link" href="/tratamentos">
          Ver todos os tratamentos
        </a>
      </div>
    </section>
  );
}
