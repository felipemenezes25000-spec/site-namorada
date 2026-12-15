/* As âncoras abrem documentos completos para preservar transições nativas entre páginas.
   Os retratos e as ilustrações têm formatos, cortes e tamanhos próprios em picture. */

/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages */
import { Icon } from "@/components/experience/icon";
import { siteConfig } from "@/lib/site-config";
import { whatsappLink } from "@/lib/whatsapp";
export function Opening() {
  return (
    <>
      <nav className="shortcut-treatments" aria-label="Tratamentos em destaque">
        <a href="/tratamentos/avaliacao-odontologica">Avaliação</a>
        <a href="/tratamentos/clareamento-dental">Clareamento</a>
        <a href="/tratamentos/limpeza-dental">Limpeza</a>
      </nav>
      <section
        className="cinema"
        data-index="0"
        id="inicio"
        aria-label="Destaques do consultório"
        aria-roledescription="carrossel"
      >
        <div className="scenery">
          <div className="still s0 shown">
            <picture>
              <source
                type="image/avif"
                media="(max-width: 640px)"
                srcSet="/assets/atelier-small.avif"
              />
              <source type="image/avif" srcSet="/assets/atelier.avif" />
              <img
                width="1796"
                height="876"
                alt=""
                src="/assets/atelier.webp"
                className="atelier"
                fetchPriority="high"
                draggable="false"
              />
            </picture>
            <div className="portrait-plane">
              <svg className="arc" aria-hidden="true" viewBox="0 0 640 790" fill="none">
                <defs>
                  <linearGradient id="sunline" x2="1" y2=".5">
                    <stop stopColor="#fff0be" stopOpacity=".1" />
                    <stop offset=".48" stopColor="#fff4cd" />
                    <stop offset="1" stopColor="#ffde89" stopOpacity=".45" />
                  </linearGradient>
                </defs>
                <path
                  pathLength={1}
                  d="M6 755V322a313 313 0 0 1 626 0v429"
                  stroke="url(#sunline)"
                  strokeWidth="1.15"
                />
                <path
                  pathLength={1}
                  d="M16 729V324a303 303 0 1 1 606 0v412"
                  stroke="url(#sunline)"
                  opacity=".55"
                  strokeWidth=".65"
                />
              </svg>
              <picture>
                <source
                  type="image/avif"
                  media="(max-width: 640px)"
                  srcSet="/assets/dra-ana-small.avif"
                />
                <source type="image/avif" srcSet="/assets/dra-ana.avif" />
                <img
                  width="1014"
                  height="1184"
                  alt={`${siteConfig.doctorName}, cirurgiã-dentista, de jaleco branco`}
                  src="/assets/dra-ana-recorte.webp"
                  srcSet="/assets/dra-ana-small.webp 630w, /assets/dra-ana-recorte.webp 1014w"
                  sizes="(max-width:640px) 92vw, 52vw"
                  className="doctor-main"
                  fetchPriority="high"
                  draggable="false"
                />
              </picture>
            </div>
          </div>
          <div className="still s1" aria-hidden="true">
            <picture>
              <source
                type="image/avif"
                media="(max-width: 640px)"
                srcSet="/assets/sorriso-small.avif"
              />
              <source type="image/avif" srcSet="/assets/sorriso.avif" />
              <img
                width="1672"
                height="941"
                alt="Sorriso ao sol em imagem ilustrativa"
                src="/assets/sorriso.webp"
                className="dolly"
                fetchPriority="low"
                draggable="false"
              />
            </picture>
          </div>
          <div className="still s2" aria-hidden="true">
            <div className="vignette shot3"></div>
          </div>
        </div>
        <div className="veil"></div>
        <div className="dust" aria-hidden="true"></div>
        <svg
          className="goldwave"
          viewBox="0 0 1200 340"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="linegold">
              <stop offset="0" stopColor="#ffe7b5" stopOpacity="0" />
              <stop offset=".37" stopColor="#ffeab7" stopOpacity=".62" />
              <stop offset=".75" stopColor="#ffeacb" />
              <stop offset="1" stopColor="#f9db96" stopOpacity=".4" />
            </linearGradient>
          </defs>
          <g stroke="url(#linegold)">
            <path id="wavepath" d="M0 350C292 60 500 475 899 234C1040 149 1103 75 1220 73" />
            <path
              d="M0 365C246 68 565 510 916 215C1040 111 1125 94 1220 113"
              opacity=".73"
              strokeWidth=".7"
            />
          </g>
          <g className="glint">
            <path d="M-14 0Q0 0 0-14Q0 0 14 0Q0 0 0 14Q0 0-14 0" fill="#fff8d7" />
            <circle r="2" fill="white" />
            <animateMotion
              dur="11s"
              repeatCount="indefinite"
              keyPoints="0;0.82;1"
              keyTimes="0;0.8;1"
              calcMode="linear"
            >
              <mpath href="#wavepath" />
            </animateMotion>
          </g>
        </svg>
        <div className="wrap director">
          <div className="practice-line">
            Clínica geral
            <br />
            {siteConfig.cro}
          </div>
          <small className="scene-label">Cena ilustrativa</small>
          <div className="chapters">
            <div className="chapter ch0 shown" role="group" aria-label="Destaque 1 de 3">
              {/* O H1 diz o que a página é (busca e IA); a frase grande segue como destaque visual. */}
              <h1 className="eyeline">
                <Icon name="pin" />
                Dentista particular na {siteConfig.neighborhood}, São Paulo
              </h1>
              <div className="display">
                <span>
                  <b>Antes de tudo,</b>
                </span>
                <span>
                  <em>eu te escuto.</em>
                </span>
              </div>
              <p>
                Sou a <strong>{siteConfig.doctorName}.</strong> Atendo pacientes de toda São Paulo e
                explico o que precisa de atenção primeiro.
              </p>
              <div className="actions">
                <a
                  className="btn primary"
                  href={whatsappLink(
                    "Olá, Dra. Ana! Vim pelo site e gostaria de agendar uma consulta particular. Quais horários estão disponíveis?",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="wa" />
                  <span className="normalwa">Agendar pelo WhatsApp</span>
                  <span className="mobwa">Agendar consulta</span>
                  <span className="smallwa">WhatsApp</span>
                </a>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-controls="studio"
                  className="film-peek"
                  data-film="espelho"
                  data-mode="video"
                >
                  <span className="teaser">
                    <img
                      src="/assets/filmes/previa.webp"
                      width="96"
                      height="60"
                      alt=""
                      decoding="async"
                      fetchPriority="low"
                    />
                    <video muted loop playsInline preload="none" aria-hidden="true"></video>
                    <Icon name="play" />
                  </span>
                  <span>Ver filmes em 3D</span>
                </button>
              </div>
            </div>
            <div className="chapter ch1" inert role="group" aria-label="Destaque 2 de 3">
              <div className="eyeline">
                <Icon name="spark" />
                Atendimento particular
              </div>
              <h2 className="display">
                <span>
                  <b>Seu sorriso,</b>
                </span>
                <span>
                  <em>suas escolhas.</em>
                </span>
              </h2>
              <p>
                Quer voltar a cuidar dos dentes ou conversar sobre estética? Conheça as opções antes
                de marcar sua avaliação.
              </p>
              <div className="actions">
                <a className="btn primary" href="#tratamentos">
                  Ver tratamentos
                </a>
                <a className="btn outline" href="/primeira-consulta">
                  Primeira consulta
                </a>
              </div>
            </div>
            <div className="chapter ch2" inert role="group" aria-label="Destaque 3 de 3">
              <div className="eyeline">
                <Icon name="spark" />
                Consulta com pausas
              </div>
              <h2 className="display">
                <span>
                  <b>Podemos ir</b>
                </span>
                <span>
                  <em>com calma.</em>
                </span>
              </h2>
              <p>
                Se a consulta traz receio, podemos começar só conversando e combinar um gesto para
                fazer uma pausa.
              </p>
              <div className="actions">
                <a className="btn primary" href="/medo-de-dentista">
                  Como funciona
                </a>
                <a className="btn outline" href="/medo-de-dentista#respirar">
                  <Icon name="play" />
                  Pausa guiada
                </a>
              </div>
            </div>
          </div>
          <div className="deck">
            <button className="round previousSlide" aria-label="Destaque anterior">
              <Icon name="back" />
            </button>
            <button className="round nextSlide" aria-label="Próximo destaque">
              <Icon name="next" />
            </button>
            <div className="timeline">
              <span className="cursorNumber">01</span>
              <div className="timestops">
                <button aria-pressed="true" aria-label="Mostrar a doutora">
                  <span></span>
                </button>
                <button aria-pressed="false" aria-label="Mostrar tratamentos">
                  <span></span>
                </button>
                <button aria-pressed="false" aria-label="Mostrar consulta com pausas">
                  <span></span>
                </button>
              </div>
              <span>03</span>
            </div>
            <button className="autoplay" aria-label="Pausar destaques">
              <Icon name="pause" />
              <Icon name="play" />
            </button>
          </div>
          <a
            className="explore"
            href="#situacao"
            aria-label="Explorar orientações para a primeira visita"
          >
            <Icon name="scroll" />
          </a>
          <a className="endorsement" href="/sobre">
            <span>Ana Beatriz</span>
            <svg viewBox="0 0 250 18" fill="none" aria-hidden="true">
              <path
                d="M4 16 Q 79 -2 245 6 Q 198 6 182 12"
                pathLength={1}
                stroke="currentColor"
                strokeWidth="1.1"
              />
            </svg>
            <small>Cirurgiã-dentista · {siteConfig.cro}</small>
          </a>
        </div>
      </section>
      <dialog id="story" aria-label="Conheça a Dra. Ana Beatriz">
        <div className="storyShell">
          <div className="scene" data-scene="0" inert>
            <div className="storyphoto">
              <img
                className="real"
                src="/dra-ana-retrato.jpg"
                loading="lazy"
                width="600"
                height="800"
                alt={`${siteConfig.doctorName}`}
              />
            </div>
            <div className="script">
              <h2>
                Sou a Dra. Ana <em>Beatriz.</em>
              </h2>
              <p>
                Cirurgiã-dentista na {siteConfig.neighborhood}, em São Paulo. {siteConfig.cro}.
              </p>
            </div>
          </div>
          <div className="scene" data-scene="1" inert>
            <div className="storyphoto">
              <span aria-hidden="true" className="vignette shot1"></span>
            </div>
            <small className="story-label">Cena ilustrativa</small>
            <div className="script">
              <h2>
                Primeiro, <em>eu escuto.</em>
              </h2>
              <p>Quero saber como você se sente, o que te incomoda e o que espera da consulta.</p>
            </div>
          </div>
          <div className="scene" data-scene="2" inert>
            <div className="storyphoto">
              <span aria-hidden="true" className="vignette shot0"></span>
            </div>
            <small className="story-label">Cena ilustrativa</small>
            <div className="script">
              <h2>
                Você entende <em>o que eu vejo.</em>
              </h2>
              <p>
                Depois do exame, explico minhas observações e apresento as opções de tratamento.
              </p>
            </div>
          </div>
          <div className="scene" data-scene="3" inert>
            <div className="storyphoto">
              <span aria-hidden="true" className="vignette shot2"></span>
            </div>
            <small className="story-label">Cena ilustrativa</small>
            <div className="script">
              <h2>
                O plano é <em>seu.</em>
              </h2>
              <p>
                Conversamos sobre prioridades, tempo e orçamento. Você pode levar o plano para casa
                antes de decidir.
              </p>
            </div>
          </div>
          <div className="scene" data-scene="4" inert>
            <div className="storyphoto">
              <div className="sdoctor">
                <img
                  src="/assets/dra-ana-recorte.webp"
                  alt="Dra. Ana Beatriz"
                  width="1014"
                  height="1184"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="script">
              <h2>
                Vamos <em>conversar?</em>
              </h2>
              <p>
                Meu consultório fica na {siteConfig.address.street}, na{" "}
                {siteConfig.address.neighborhood}.
              </p>
            </div>
          </div>
          <div className="storytop">
            <div className="storyticks">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div className="storynav">
              <span className="storyname">
                Dra. Ana Beatriz<small>{siteConfig.cro}</small>
              </span>
              <button className="hold" aria-label="Pausar apresentação">
                <Icon name="pause" />
                <Icon name="play" />
              </button>
              <button className="dismiss" aria-label="Fechar apresentação">
                <Icon name="close" />
              </button>
            </div>
          </div>
          <button className="storyprev" aria-label="Cena anterior">
            <Icon name="back" />
          </button>
          <button className="storynext" aria-label="Próxima cena">
            <Icon name="next" />
          </button>
          <div className="scenelinks">
            <a className="btn outline" href="/sobre#formacao">
              Ver formação
            </a>
            <a className="btn primary" href="/agendamento">
              <Icon name="calendar" />
              Agendar
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
