/* As âncoras abrem documentos completos para preservar transições nativas entre páginas.
   Os retratos e as ilustrações têm formatos, cortes e tamanhos próprios em picture. */
/* eslint-disable @next/next/no-html-link-for-pages */
/* eslint-disable @next/next/no-img-element */
import { WA_LABELS } from "@/components/ui/cta";
import { Icon } from "@/components/experience/icon";
import { TreatmentArt } from "@/components/experience/treatment-art";
import { siteConfig } from "@/lib/site-config";
import { whatsappLink } from "@/lib/whatsapp";
import { waMessages, waIntentForMessage } from "@/lib/whatsapp";
export function Guide() {
  return (
    <section id="situacao" className="guide" aria-labelledby="guia-title">
      <div className="wrap guide-grid">
        <div className="journey">
          <span className="tag">O primeiro passo</span>
          <h2 id="guia-title">
            O que trouxe <em>você aqui?</em>
          </h2>
          <div className="path-options">
            <a className="journey-tab" data-choice="0" href="/primeira-consulta">
              <span>Quero voltar ao dentista</span>
              <Icon name="plus" />
            </a>
            <a className="journey-tab" data-choice="1" href="/medo-de-dentista">
              <span>Tenho medo da consulta</span>
              <Icon name="plus" />
            </a>
            <a className="journey-tab" data-choice="2" href="/valores">
              <span>Quero entender os valores</span>
              <Icon name="plus" />
            </a>
            <a className="journey-tab" data-choice="3" href="/tratamentos">
              <span>Quero cuidar do meu sorriso</span>
              <Icon name="plus" />
            </a>
            <a className="journey-tab" data-choice="4" href="/urgencia-odontologica">
              <span>Estou com dor ou sofri uma batida</span>
              <Icon name="plus" />
            </a>
          </div>
        </div>
        <div className="path-stage">
          <div id="caminho-0" className="path-panel">
            <div className="path-image">
              <span className="vignette shot1" aria-hidden="true"></span>
            </div>
            <div className="path-text">
              <h3>A primeira conversa</h3>
              <p>
                Faz tempo desde a última consulta? Conte o que mudou e o que você quer retomar. Se
                tiver exames anteriores, pode trazê-los.
              </p>
              <a href="/primeira-consulta" className="textlink">
                Como é a primeira consulta
              </a>
            </div>
          </div>
          <div id="caminho-1" className="path-panel" hidden>
            <div className="path-image">
              <span className="vignette shot3" aria-hidden="true"></span>
            </div>
            <div className="path-text">
              <h3>Uma pausa combinada</h3>
              <p>
                Você pode explicar o que costuma incomodar e combinar um gesto para interromper o
                exame. Há tempo para conversar antes de começar.
              </p>
              <a href="/medo-de-dentista" className="textlink">
                Conhecer o atendimento
              </a>
            </div>
          </div>
          <div id="caminho-2" className="path-panel" hidden>
            <div className="path-image">
              <span className="vignette shot2" aria-hidden="true"></span>
            </div>
            <div className="path-text">
              <h3>Um plano por prioridades</h3>
              <p>
                Pergunte o valor da consulta antes de marcar. Depois do exame, você recebe as opções
                de cuidado e pode discutir o orçamento por etapas.
              </p>
              <a href="/valores" className="textlink">
                Entender o orçamento
              </a>
            </div>
          </div>
          <div id="caminho-3" className="path-panel" hidden>
            <div className="path-image">
              <span className="vignette shot0" aria-hidden="true"></span>
            </div>
            <div className="path-text">
              <h3>Cuidados de rotina e estética</h3>
              <p>
                Uma limpeza e um clareamento têm objetivos diferentes. Conheça as opções e leve suas
                perguntas para a avaliação.
              </p>
              <a href="/tratamentos" className="textlink">
                Explorar tratamentos
              </a>
            </div>
          </div>
          <div id="caminho-4" className="path-panel" hidden>
            <div className="path-image">
              <TreatmentArt slug="avaliacao-odontologica" />
            </div>
            <div className="path-text">
              <h3>Quando procurar atendimento</h3>
              <p>
                Traumas e dor intensa podem precisar de atenção imediata. Consulte os sinais de
                urgência e saiba onde buscar ajuda. O consultório não oferece plantão.
              </p>
              <a href="/urgencia-odontologica" className="textlink">
                Ver orientações de urgência
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Emergency() {
  return (
    <div className="wrap urgent">
      <div>
        <Icon name="cross" />
        <div>
          <h2>Dor de dente ou imprevisto?</h2>
          <p>Veja quando buscar ajuda e como consultar a disponibilidade de encaixe.</p>
        </div>
      </div>
      <a className="btn outline" href="/urgencia-odontologica">
        Urgência odontológica
      </a>
    </div>
  );
}
export function Location() {
  return (
    <section id="localizacao" className="where rise">
      <div className="wrap cols">
        <div>
          <span className="tag">Como chegar</span>
          <h2>
            Na Freguesia <em>do Ó</em>
          </h2>
          <p className="address">
            {siteConfig.address.street}
            <br />
            {siteConfig.address.neighborhood}, São Paulo · SP
            <br />
            CEP {siteConfig.address.zip}
          </p>
          <p>
            Travessa da Av. Edgar Facó, na Zona Norte de São Paulo. Atendimento particular com hora
            marcada.
          </p>
          <div className="actions">
            <a
              href={siteConfig.address.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn primary"
            >
              <Icon name="pin" /> Traçar rota
            </a>
            <button className="textlink copy" data-copy={siteConfig.address.full}>
              <Icon name="copy" />
              <span>Copiar endereço</span>
            </button>
          </div>
        </div>
        <div className="mapbox">
          <div className="mapinner">
            <Icon name="pin" />
            <h3>{siteConfig.address.neighborhood}</h3>
            <button
              data-embed={siteConfig.address.mapsEmbedUrl}
              data-location={siteConfig.address.street}
              className="btn outline loadmap"
            >
              Ver mapa do Google
            </button>
            <p>O mapa será carregado ao tocar.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Calm() {
  return (
    <section className="rest" id="acolhimento">
      <div className="restpic">
        <span aria-hidden="true" className="vignette shot3"></span>
      </div>
      <div className="wrap restbody">
        <span className="tag">Para quem sente ansiedade</span>
        <h2>
          Uma pausa para <em>respirar.</em>
        </h2>
        <p>
          Se a ida ao dentista traz ansiedade, comece com uma pausa de 30 segundos. Na consulta,
          você também pode parar quando quiser.
        </p>
        <a className="btn primary" href="/medo-de-dentista#respirar">
          <Icon name="play" />
          Iniciar pausa guiada
        </a>
      </div>
    </section>
  );
}
export function Visit({ dedicated = false }: { dedicated?: boolean }) {
  return (
    <section className="wrap pad yourvisit rise" id="como-funciona">
      <div className="visitimage">
        <div className="stepimage chosen">
          <span aria-hidden="true" className="vignette shot1"></span>
        </div>
        <div className="stepimage">
          <span aria-hidden="true" className="vignette shot0"></span>
        </div>
        <div className="stepimage">
          <span aria-hidden="true" className="vignette shot2"></span>
        </div>
        <span>
          <Icon name="clock" /> 40 a 60 minutos, em média
        </span>
      </div>
      <div className="moments">
        <span className="tag">Primeira consulta</span>
        <h2>
          Como é a <em>primeira visita?</em>
        </h2>
        <div className="rows">
          <details name="moment" open>
            <summary>
              A conversa
              <Icon name="plus" />
            </summary>
            <p>
              Você conta o que sente, o que já viveu no dentista e o que espera dessa visita. Se
              quiser, combinamos um sinal para fazer pausas.
            </p>
          </details>
          <details name="moment">
            <summary>
              O exame
              <Icon name="plus" />
            </summary>
            <p>
              A Dra. Ana examina os dentes, a gengiva e a mordida. Se houver necessidade de uma
              radiografia, ela explica o motivo.
            </p>
          </details>
          <details name="moment">
            <summary>
              O seu plano
              <Icon name="plus" />
            </summary>
            <p>
              Você entende as opções, as prioridades e o orçamento. Pode fazer perguntas e levar o
              plano para decidir em casa.
            </p>
          </details>
        </div>
        <a className="btn outline" href={dedicated ? "/agendamento" : "/primeira-consulta"}>
          <Icon name="calendar" />
          {dedicated ? "Solicitar horário" : "Prepare sua primeira consulta"}
        </a>
      </div>
    </section>
  );
}
export function Implant() {
  return (
    <section className="modelview" id="implante">
      <div className="wrap modelgrid">
        <div className="modeltitle">
          <span className="tag">Implante dentário</span>
          <h2>
            Um implante <em>por dentro.</em>
          </h2>
        </div>
        <div className="exhibit">
          <div className="aura" aria-hidden="true"></div>
          <div className="modelFallback">
            <img
              width="744"
              height="744"
              loading="lazy"
              alt="Modelo de implante"
              src="/assets/implant/0.webp"
            />
          </div>
          <div
            className="modelstage"
            role="group"
            aria-label="Modelo ilustrativo das partes do implante"
          ></div>
          <div className="modelhint">
            <Icon name="rotate" />
            <span>Arraste para girar</span>
          </div>
        </div>
        <div className="parts">
          <div className="partlist" role="group" aria-label="Explorar as partes do implante">
            <button className="part" aria-pressed="true" data-part="0">
              Visão geral
            </button>
            <button className="part" aria-pressed="false" data-part="1">
              Coroa
            </button>
            <button className="part" aria-pressed="false" data-part="2">
              Pilar
            </button>
            <button className="part" aria-pressed="false" data-part="3">
              Implante
            </button>
          </div>
          <div className="partcopy" aria-live="polite">
            <p>
              O implante substitui a raiz do dente perdido. Sobre ele, um conector sustenta a coroa
              que aparece no sorriso.
            </p>
            <p hidden>
              É a parte visível. O formato e a tonalidade são planejados para combinar com os dentes
              vizinhos e com a mordida.
            </p>
            <p hidden>
              Essa peça conecta a coroa ao implante. O tipo e a posição do pilar dependem do
              planejamento de cada caso.
            </p>
            <p hidden>
              A peça de titânio é instalada no osso. O tempo até receber a coroa varia conforme a
              cicatrização e a avaliação da dentista.
            </p>
          </div>
          <div className="implant-actions">
            <a className="btn primary" href="/agendamento#interesse=implante">
              <Icon name="calendar" />
              Agendar avaliação
            </a>
            <button
              type="button"
              aria-haspopup="dialog"
              aria-controls="studio"
              className="film-link"
              data-film="implante"
              data-mode="video"
            >
              <Icon name="play" />
              <span>Ver montagem</span>
            </button>
          </div>
          <small>Ilustração educativa. A indicação depende de avaliação individual.</small>
        </div>
      </div>
    </section>
  );
}
export function Invite({
  message = waMessages.default,
  treatment,
}: {
  message?: string;
  treatment?: string;
}) {
  const appointment = treatment
    ? "/agendamento?tratamento=" + encodeURIComponent(treatment)
    : "/agendamento";
  return (
    <section className="invite" id="agendar">
      <div className="wrap rise">
        <img src="/assets/simbolo.svg" width="83" height="68" alt="" loading="lazy" />
        <h2>
          Quer conversar com a <em>Dra. Ana?</em>
        </h2>
        <p>Solicite um horário ou tire uma dúvida antes de marcar.</p>
        <div className="actions">
          <a
            className="btn primary"
            target="_blank"
            rel="noopener noreferrer"
            href={whatsappLink(message)}
          >
            <Icon name="wa" />
            {WA_LABELS[waIntentForMessage(message)]}
          </a>
          <a className="btn outline" href={appointment}>
            <Icon name="calendar" />
            Solicitar horário
          </a>
        </div>
      </div>
    </section>
  );
}
export function VisitFAQ({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <section className="pad qa rise" id="faq">
      <div className="wrap cols">
        <div>
          <span className="tag">Dúvidas frequentes</span>
          <h2>
            Antes de <em>agendar</em>
          </h2>
          <a className="textlink" href="/duvidas">
            <Icon name="search" /> Pesquisar outras dúvidas
          </a>
        </div>
        <div className="rows">
          {items.map(({ q, a }) => (
            <details key={q}>
              <summary>
                {q}
                <Icon name="plus" />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
