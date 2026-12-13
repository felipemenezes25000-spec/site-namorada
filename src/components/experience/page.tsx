/* As âncoras abrem documentos completos para preservar transições nativas entre páginas.
   Os retratos e as ilustrações têm formatos, cortes e tamanhos próprios em picture. */
/* eslint-disable @next/next/no-html-link-for-pages */
/* eslint-disable @next/next/no-img-element */
import { WA_LABELS } from "@/components/ui/cta";
import { Icon } from "@/components/experience/icon";
import { siteConfig } from "@/lib/site-config";
import { whatsappLink } from "@/lib/whatsapp";
import { waContextForPath } from "@/lib/whatsapp";
import { treatments } from "@/lib/treatments";

import type { ReactNode } from "react";
import { ExperienceTracking } from "./tracking";
import { ExperienceMotion } from "./motion";
import "./experience.css";

const treatmentNames = Object.fromEntries(treatments.map(({ slug, name }) => [slug, name]));
const navigation = [
  ["Início", "/"],
  ["A doutora", "/sobre"],
  ["Tratamentos", "/tratamentos"],
  ["Primeira consulta", "/primeira-consulta"],
  ["Dúvidas", "/duvidas"],
  ["Contato", "/contato"],
] as const;

function NavLinks({ path }: { path: string }) {
  return navigation.map(([label, href]) => (
    <a
      key={href}
      href={href}
      aria-current={path === href ? "page" : undefined}
      className={href !== "/" && path.startsWith(href + "/") ? "current" : undefined}
    >
      {label}
    </a>
  ));
}

export function Trail({ path, title }: { path: string; title: string }) {
  return (
    <>
      <nav className="wrap crumbs" aria-label="Caminho da página">
        <a href="/">Início</a>
        {path.startsWith("/duvidas/") && (
          <>
            <span>/</span>
            <a href="/duvidas">Dúvidas</a>
          </>
        )}
        {path.startsWith("/tratamentos/") && (
          <>
            <span>/</span>
            <a href="/tratamentos">Tratamentos</a>
          </>
        )}
        <span>/</span>
        <span aria-current="page">{title}</span>
      </nav>
      <div className="wrap licence">
        {siteConfig.doctorName} <span>·</span> {siteConfig.title} <span>·</span> Clínica geral{" "}
        <span>·</span> {siteConfig.cro}
      </div>
    </>
  );
}

type ExperienceProps = {
  path: string;
  title?: string;
  children: ReactNode;
  bare?: boolean;
  film?: "implante" | "espelho" | "cor";
};
export function Experience({
  path,
  children,
  film,
  title = "Agendamento",
  bare = false,
}: ExperienceProps) {
  const context = waContextForPath(path, treatmentNames);
  const appointment =
    path === "/agendamento"
      ? "#formulario"
      : context.treatmentSlug
        ? "/agendamento?tratamento=" + context.treatmentSlug
        : "/agendamento";
  const zone = path.startsWith("/tratamentos/")
    ? "treatment"
    : path === "/tratamentos"
      ? "index"
      : path.startsWith("/duvidas/")
        ? "guide"
        : "general";
  const initial = film ?? (path === "/" || path === "/tratamentos" ? "implante" : "espelho");
  return (
    <div
      className={path === "/" ? "experience home" : "experience inside"}
      data-zone={zone}
      data-study-first={initial}
    >
      <header className="bar">
        <div className="wrap navrow">
          <a className="brand" href="/">
            <img src="/assets/monograma.svg" alt="" width="52" height="52" />
            <span>
              Dra. Ana Beatriz<small>Cirurgiã-dentista</small>
            </span>
          </a>
          <nav className="mainnav" aria-label="Principal">
            <NavLinks path={path} />
            <button
              type="button"
              aria-haspopup="dialog"
              aria-controls="studio"
              className="film-link"
              data-film=""
              data-mode="video"
            >
              <Icon name="play" />
              <span>Filmes 3D</span>
            </button>
          </nav>
          <a href={appointment} className="btn primary navcta">
            <Icon name="calendar" />
            <span>
              Agendar<span className="desk"> consulta</span>
            </span>
          </a>
          <a
            href={whatsappLink(context.message)}
            className="round navwa"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={WA_LABELS[context.intent]}
          >
            <Icon name="wa" />
          </a>
          <button
            className="hamb round"
            aria-label="Abrir menu"
            aria-controls="mobile"
            aria-expanded="false"
          >
            <Icon name="menu" />
          </button>
        </div>
        <div className="reading"></div>
      </header>
      <dialog id="mobile" aria-label="Menu">
        <div className="navrow">
          <a className="brand" href="/">
            <img src="/assets/monograma.svg" alt="" width="52" height="52" />
            <span>
              Dra. Ana Beatriz<small>Cirurgiã-dentista</small>
            </span>
          </a>
          <button className="close round" aria-label="Fechar menu">
            <Icon name="close" />
          </button>
        </div>
        <nav aria-label="Menu do celular">
          <NavLinks path={path} />
          <button
            type="button"
            aria-haspopup="dialog"
            aria-controls="studio"
            className="film-link"
            data-film=""
            data-mode="video"
          >
            <Icon name="play" />
            <span>Filmes 3D</span>
          </button>
        </nav>
        <div className="minor">
          <a href="/urgencia-odontologica">Urgência odontológica</a>
          <a href="/medo-de-dentista">Medo de dentista</a>
          <a href="/valores">Valores e pagamento</a>
          <a href="/dentista-particular-sao-paulo">Atendimento em São Paulo</a>
        </div>
        <a
          className="btn primary"
          target="_blank"
          rel="noopener noreferrer"
          href={whatsappLink(context.message)}
        >
          <Icon name="wa" />
          {WA_LABELS[context.intent]}
        </a>
        <a className="btn outline" href={appointment}>
          <Icon name="calendar" />
          Solicitar horário
        </a>
      </dialog>
      <main id="conteudo" tabIndex={-1}>
        {!bare && path !== "/" && <Trail path={path} title={title} />}
        {children}
      </main>
      <footer>
        <div className="wrap">
          <div className="footgrid">
            <div>
              <a className="brand" href="/">
                <img src="/assets/monograma-claro.svg" alt="" width="52" height="52" />
                <span>
                  Dra. Ana Beatriz<small>Cirurgiã-dentista</small>
                </span>
              </a>
              <p>
                {siteConfig.doctorName}
                <br />
                Cirurgiã-dentista · {siteConfig.cro}
              </p>
              <p>
                {siteConfig.address.street} · {siteConfig.address.neighborhood}
                <br />
                São Paulo, SP · CEP 02934-201
              </p>
              <a
                className="ig"
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="ig" /> {siteConfig.instagram}
              </a>
            </div>
            <div>
              <b>Consultório</b>
              <button
                type="button"
                aria-haspopup="dialog"
                aria-controls="studio"
                className="film-link"
                data-film=""
                data-mode="video"
              >
                <Icon name="play" />
                <span>Filmes 3D</span>
              </button>
              <a href="/sobre">A doutora</a>
              <a href="/tratamentos">Tratamentos</a>
              <a href="/primeira-consulta">Primeira consulta</a>
              <a href="/duvidas">Dúvidas</a>
              <a href="/contato">Contato</a>
              <a href={appointment}>Agendamento</a>
            </div>
            <div>
              <b>Tratamentos</b>
              <a href="/tratamentos/avaliacao-odontologica">Avaliação odontológica</a>
              <a href="/tratamentos/clareamento-dental">Clareamento dental</a>
              <a href="/tratamentos/limpeza-dental">Limpeza dental</a>
              <a href="/tratamentos/restauracoes">Restaurações</a>
              <a href="/tratamentos/prevencao">Prevenção odontológica</a>
              <a href="/tratamentos/cirurgia-oral">Cirurgia oral</a>
              <a href="/tratamentos/implante">Implante dentário</a>
              <a href="/tratamentos/cirurgia-buco-maxilo-facial">Dentes inclusos</a>
            </div>
            <div>
              <b>Para você</b>
              <a href="/urgencia-odontologica">Urgência odontológica</a>
              <a href="/medo-de-dentista">Medo de dentista</a>
              <a href="/valores">Valores e pagamento</a>
              <a href="/dentista-particular-sao-paulo">Atendimento em São Paulo</a>
              <a href={"tel:+" + siteConfig.phone}>{siteConfig.phoneDisplay}</a>
              <a href={"mailto:" + siteConfig.email}>{siteConfig.email}</a>
            </div>
          </div>
          <div className="fin">
            <button type="button" data-consent="">
              Gerenciar cookies
            </button>
            <span>© 2026 {siteConfig.doctorName}</span>
            <a href="/politica-de-privacidade">Política de privacidade</a>
            <a href="/termos-de-uso">Termos de uso</a>
            <a href="/politica-editorial">Política editorial</a>
          </div>
          <p className="note">
            As informações deste site não substituem a consulta odontológica. Os retratos da Dra.
            Ana são reais. As demais pessoas e os cenários são ilustrações criadas com IA. Os
            modelos e filmes em 3D são ilustrativos. Cada caso requer avaliação individual.
          </p>
        </div>
      </footer>
      {path !== "/obrigado" && (
        <a
          href={whatsappLink(context.message)}
          className="float"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={WA_LABELS[context.intent]}
        >
          <Icon name="wa" />
        </a>
      )}
      <FilmRoom />
      <ExperienceMotion />
      <ExperienceTracking path={path} />
    </div>
  );
}
function FilmRoom() {
  return (
    <dialog id="studio" aria-labelledby="study-name" aria-describedby="study-alt">
      <div className="player">
        <div className="play-head">
          <div>
            <small>Odontologia em 3D</small>
            <h2 id="study-name" aria-live="polite">
              Filmes
            </h2>
          </div>
          <button className="round quit-film" aria-label="Fechar galeria">
            <Icon name="close" />
          </button>
        </div>
        <div className="play-visual">
          <video
            muted
            loop
            playsInline
            controls
            preload="none"
            aria-describedby="study-alt"
            aria-label="Animação ilustrativa"
          ></video>
          <div className="object-room" role="group" aria-label="Modelo interativo" hidden></div>
          <div className="film-scrub" hidden></div>
          <span className="play-note" role="status" hidden></span>
        </div>
        <div className="play-data">
          <div className="mode-switch" role="group" aria-label="Modo de visualização">
            <button data-switch="video" aria-pressed="true">
              <Icon name="play" />
              Ver vídeo
            </button>
            <button data-switch="model" aria-pressed="false">
              <Icon name="cube" />
              Explorar em 3D
            </button>
          </div>
          <div className="object-controls" hidden>
            <button aria-label="Girar à esquerda" className="round">
              <Icon name="back" />
            </button>
            <button className="object-action"></button>
            <button aria-label="Girar à direita" className="round">
              <Icon name="next" />
            </button>
          </div>
          <p id="study-alt"></p>
          <div className="play-choices" role="group" aria-label="Escolher ilustração">
            <button
              type="button"
              data-study="espelho"
              data-title="Espelho de exame"
              data-alt="Um espelho odontológico gira sob a luz, revelando a inclinação entre o cabo e o disco."
              aria-pressed="false"
            >
              <img src="/assets/filmes/espelho.webp" width="88" height="55" alt="" loading="lazy" />
              <span>Espelho</span>
            </button>
            <button
              type="button"
              data-study="cor"
              data-title="Escala de cores"
              data-alt="Sete amostras em diferentes tons de esmalte se abrem em leque para comparar as nuances."
              aria-pressed="false"
            >
              <img src="/assets/filmes/cor.webp" width="88" height="55" alt="" loading="lazy" />
              <span>Cores</span>
            </button>
            <button
              type="button"
              data-study="implante"
              data-title="Partes do implante"
              data-alt="Uma coroa, um pilar e um implante de titânio se separam e voltam a se encaixar."
              aria-pressed="false"
            >
              <img
                src="/assets/filmes/implante.webp"
                width="88"
                height="55"
                alt=""
                loading="lazy"
              />
              <span>Implante</span>
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
