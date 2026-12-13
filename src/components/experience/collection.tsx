/* As âncoras abrem documentos completos para preservar transições nativas entre páginas.
   Os retratos e as ilustrações têm formatos, cortes e tamanhos próprios em picture. */
/* eslint-disable @next/next/no-html-link-for-pages */
/* eslint-disable @next/next/no-img-element */
import { Icon } from "@/components/experience/icon";
import { JsonLd } from "@/components/seo/json-ld";
import { absoluteUrl } from "@/lib/seo";
const films = [
  {
    "@type": "VideoObject",
    "@id": absoluteUrl("/#filme-espelho"),
    name: "Espelho de exame em 3D",
    description:
      "Um espelho odontológico gira sob a luz, revelando a inclinação entre o cabo e o disco.",
    inLanguage: "pt-BR",
    thumbnailUrl: absoluteUrl("/assets/filmes/espelho.webp"),
    contentUrl: absoluteUrl("/assets/filmes/espelho.mp4"),
    encodingFormat: "video/mp4",
    duration: "PT8S",
    uploadDate: "2026-12-13",
  },
  {
    "@type": "VideoObject",
    "@id": absoluteUrl("/#filme-cor"),
    name: "Escala de cores em 3D",
    description:
      "Sete amostras em diferentes tons de esmalte se abrem em leque para comparar as nuances.",
    inLanguage: "pt-BR",
    thumbnailUrl: absoluteUrl("/assets/filmes/cor.webp"),
    contentUrl: absoluteUrl("/assets/filmes/cor.mp4"),
    encodingFormat: "video/mp4",
    duration: "PT8S",
    uploadDate: "2026-12-13",
  },
  {
    "@type": "VideoObject",
    "@id": absoluteUrl("/#filme-implante"),
    name: "Partes do implante em 3D",
    description: "Uma coroa, um pilar e um implante de titânio se separam e voltam a se encaixar.",
    inLanguage: "pt-BR",
    thumbnailUrl: absoluteUrl("/assets/filmes/implante.webp"),
    contentUrl: absoluteUrl("/assets/filmes/implante.mp4"),
    encodingFormat: "video/mp4",
    duration: "PT7S",
    uploadDate: "2026-12-13",
  },
];
export function Collection() {
  return (
    <>
      <JsonLd data={films} />
      <section className="collection" id="filmes" aria-labelledby="collection-title">
        <div className="wrap collection-head">
          <span className="tag">Série em 3D</span>
          <h2 id="collection-title">
            Odontologia <em>de perto.</em>
          </h2>
        </div>
        <div className="wrap collection-body">
          <div className="projector">
            <div className="film-frame">
              <div className="cuts" aria-hidden="true">
                <div className="cut" data-cut="espelho">
                  <img
                    loading="lazy"
                    width="960"
                    height="600"
                    alt=""
                    src="/assets/filmes/espelho.webp"
                  />
                  <video loop muted playsInline preload="none"></video>
                </div>
                <div className="cut" data-cut="cor">
                  <img
                    loading="lazy"
                    width="960"
                    height="600"
                    alt=""
                    src="/assets/filmes/cor.webp"
                  />
                  <video loop muted playsInline preload="none"></video>
                </div>
                <div className="cut" data-cut="implante">
                  <img
                    loading="lazy"
                    width="960"
                    height="600"
                    alt=""
                    src="/assets/filmes/implante.webp"
                  />
                  <video loop muted playsInline preload="none"></video>
                </div>
              </div>
              <button aria-label="Pausar filme" className="round pause-film">
                <Icon name="pause" />
                <Icon name="play" />
              </button>
              <button
                aria-label="Ampliar vídeo"
                className="round full-film"
                data-film="espelho"
                aria-haspopup="dialog"
                aria-controls="studio"
              >
                <Icon name="expand" />
              </button>
            </div>
            <div className="film-bar">
              <span>Ilustração em 3D</span>
              <div>
                <a href="#filme-espelho" aria-label="01 · Espelho de exame">
                  <span>01</span>
                  <i></i>
                </a>
                <a href="#filme-cor" aria-label="02 · Escala de cores">
                  <span>02</span>
                  <i></i>
                </a>
                <a href="#filme-implante" aria-label="03 · Partes do implante">
                  <span>03</span>
                  <i></i>
                </a>
              </div>
            </div>
          </div>
          <div className="chapters-film">
            <div className="film-chapter" id="filme-espelho" data-chapter="espelho">
              <div>
                <span className="tag">Filme 01 &nbsp; / &nbsp; 03</span>
                <h3>Espelho de exame</h3>
                <p>
                  O espelho ajuda a observar superfícies dos dentes que ficam fora do campo de visão
                  direta.
                </p>
                <div className="film-ctas">
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-controls="studio"
                    className="btn"
                    data-film="espelho"
                    data-mode="model"
                  >
                    <Icon name="cube" />
                    <span>Explorar em 3D</span>
                  </button>
                  <a href="/tratamentos/avaliacao-odontologica">Como é a avaliação</a>
                </div>
              </div>
            </div>
            <div className="film-chapter" id="filme-cor" data-chapter="cor">
              <div>
                <span className="tag">Filme 02 &nbsp; / &nbsp; 03</span>
                <h3>Escala de cores</h3>
                <p>
                  Antes do clareamento, comparar a cor dos dentes com as amostras ajuda a registrar
                  o tom inicial.
                </p>
                <div className="film-ctas">
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-controls="studio"
                    className="btn"
                    data-film="cor"
                    data-mode="model"
                  >
                    <Icon name="cube" />
                    <span>Explorar em 3D</span>
                  </button>
                  <a href="/tratamentos/clareamento-dental">Entenda o clareamento</a>
                </div>
              </div>
            </div>
            <div className="film-chapter" id="filme-implante" data-chapter="implante">
              <div>
                <span className="tag">Filme 03 &nbsp; / &nbsp; 03</span>
                <h3>Partes do implante</h3>
                <p>
                  Na ilustração, o pilar faz a ligação entre o implante e a coroa, a parte que
                  aparece no sorriso.
                </p>
                <div className="film-ctas">
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-controls="studio"
                    className="btn"
                    data-film="implante"
                    data-mode="model"
                  >
                    <Icon name="cube" />
                    <span>Explorar em 3D</span>
                  </button>
                  <a href="/tratamentos/implante">Conheça o implante</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
