/* eslint-disable @next/next/no-img-element -- Os arquivos locais já vêm nas dimensões de exibição ou com variantes AVIF e WebP. */
import { TreatmentArt } from "./treatment-art";
import { Invite } from "./sections";
import { Icon } from "@/components/experience/icon";
import { formatDatePtBR } from "@/lib/content";
import { parseCorpo } from "@/lib/editorial";
import {
  destinoLabel,
  DUVIDAS_PATH,
  duvidaIndexavel,
  fontesPublicas,
  relacionadas,
  type DuvidaPublicada,
} from "@/lib/duvidas";
import { alcance, localeTexto, PAGINA_ALCANCE, siteConfig } from "@/lib/site-config";
import { waMessages, whatsappLink } from "@/lib/whatsapp";
import { filmes, grupoGuia, midiaDoGuia } from "./guias";

function ContatoGuia({ rotulo }: { rotulo: string }) {
  return (
    <a
      className="btn primary"
      href={whatsappLink(waMessages.questions)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon name="wa" />
      {rotulo}
    </a>
  );
}

function LinkGuia({ item }: { item: DuvidaPublicada }) {
  return (
    <a href={`${DUVIDAS_PATH}/${item.conteudo.slug}`}>
      {item.conteudo.pergunta}
      <Icon name="next" />
    </a>
  );
}

export function IndiceGuias({ lista }: { lista: readonly DuvidaPublicada[] }) {
  const grupos = new Map<string, { titulo: string; itens: DuvidaPublicada[] }>();
  for (const item of lista) {
    const { id, titulo } = grupoGuia(item);
    const grupo = grupos.get(id) ?? { titulo, itens: [] };
    grupo.itens.push(item);
    grupos.set(id, grupo);
  }
  const assuntos = [...grupos].sort(([a], [b]) => a.localeCompare(b, "pt-BR"));
  const destaque = lista.filter(duvidaIndexavel);
  return (
    <>
      <section className="wrap searchtop">
        <span className="tag">Central de dúvidas</span>
        <h1>
          Dúvidas sobre <em>saúde bucal</em>
        </h1>
        <p>Pesquise entre {lista.length} respostas da Dra. Ana ou escolha um assunto.</p>
        <div className="filters">
          <label className="search">
            <Icon name="search" />
            <input
              type="search"
              id="query"
              autoComplete="off"
              aria-label="Pesquisar dúvidas"
              placeholder="Buscar por palavra ou assunto"
            />
          </label>
          <div className="select">
            <select aria-label="Assunto" id="category">
              <option value="">Todos os assuntos</option>
              {assuntos.map(([id, grupo]) => (
                <option key={id} value={id}>
                  {grupo.titulo}
                </option>
              ))}
            </select>
            <Icon name="down" />
          </div>
        </div>
        <div className="count">
          <p id="amount" role="status">
            {destaque.length} perguntas em destaque
          </p>
          <button type="button" className="textlink" id="reset" hidden>
            Limpar filtros
          </button>
        </div>
      </section>
      <div className="wrap topics">
        <div className="empty" hidden>
          <h2>Não encontrei essa pergunta.</h2>
          <p>Tente um termo mais curto ou escolha outro assunto.</p>
          <ContatoGuia rotulo="Perguntar no WhatsApp" />
        </div>
        {assuntos.map(([id, { titulo, itens }]) => {
          const selecionados = itens.filter(duvidaIndexavel);
          // O índice de busca local só precisa da pergunta e do caminho, sem dados de revisão.
          const demais = itens
            .filter((item) => !duvidaIndexavel(item))
            .map(({ conteudo }) => [conteudo.pergunta, `${DUVIDAS_PATH}/${conteudo.slug}`]);
          return (
            <section
              className="topic related"
              id={id}
              key={id}
              aria-labelledby={`${id}-titulo`}
              hidden={!selecionados.length}
              data-search={JSON.stringify(demais)}
            >
              <h2 id={`${id}-titulo`}>{titulo}</h2>
              <div>
                {selecionados.map((item) => (
                  <LinkGuia key={item.id} item={item} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
      <Invite />
    </>
  );
}

function ProximoPasso({ guia }: { guia: DuvidaPublicada }) {
  const { slug } = midiaDoGuia(guia);
  const url = guia.conteudo.destino_url;
  const nome = destinoLabel(url);
  if (!nome) return null;
  if (!slug)
    return (
      <a href={url} className="btn outline">
        {nome}
      </a>
    );
  return (
    <a className="treatment-link" href={url}>
      <TreatmentArt slug={slug} />
      <span>
        <small>Conheça o tratamento</small>
        <strong>{nome}</strong>
      </span>
    </a>
  );
}

function GuiaLateral({ guia }: { guia: DuvidaPublicada }) {
  const { filme } = midiaDoGuia(guia);
  return (
    <aside aria-label="Atendimento">
      <div className="guide-rail">
        {filme && (
          <button
            className="side-film"
            type="button"
            aria-haspopup="dialog"
            aria-controls="studio"
            data-film={filme}
          >
            <img
              src={`/assets/filmes/${filme}.webp`}
              width={384}
              height={240}
              alt=""
              loading="lazy"
            />
            <span>
              <Icon name="play" />
              <span>
                <small>Filme 3D</small>
                {filmes[filme]}
              </span>
            </span>
          </button>
        )}
        <div className="mini">
          <img src="/dra-ana-retrato.jpg" alt="" height={78} width={78} />
          <h3>{siteConfig.doctorFirstName}</h3>
          <span>
            {siteConfig.title} · {siteConfig.cro}
          </span>
          <p>Consultas particulares na {localeTexto("bairroRegiaoCidade")}.</p>
          <ContatoGuia rotulo="Falar pelo WhatsApp" />
        </div>
      </div>
    </aside>
  );
}

export function CorpoGuia({ guia, data }: { guia: DuvidaPublicada; data: string }) {
  const { conteudo, revisao_clinica } = guia;
  const grupo = grupoGuia(guia);
  const { slug } = midiaDoGuia(guia);
  const agendamento = slug ? `/agendamento?tratamento=${slug}` : "/agendamento";
  const blocos = parseCorpo(conteudo.resposta_completa);
  // A maioria das respostas aprovadas repete a abertura como primeiro parágrafo.
  if (!blocos[0]?.titulo && blocos[0]?.texto === conteudo.resposta_direta) blocos.shift();
  const fontes = fontesPublicas(conteudo.fontes);
  const perguntas = relacionadas(guia);
  const minutos = Math.max(1, Math.round(conteudo.resposta_completa.split(/\s+/).length / 190));

  return (
    <>
      <div className="wrap article">
        <article>
          <a className="category" href={`${DUVIDAS_PATH}#${grupo.id}`}>
            <Icon name="book" />
            {grupo.titulo}
          </a>
          <h1>{conteudo.pergunta}</h1>
          <p className="lead" id="duvida-resposta">
            {conteudo.resposta_direta}
          </p>
          <div className="byline">
            <img src="/dra-ana-retrato.jpg" width={40} height={40} alt="" />
            <div>
              <a href="/sobre">
                {revisao_clinica
                  ? `Revisão clínica da ${revisao_clinica.nome}`
                  : `Consultório da ${siteConfig.doctorName}`}
              </a>
              <span>
                {siteConfig.title} · {revisao_clinica?.registro ?? siteConfig.cro}
              </span>
              <span>
                Revisado em <time dateTime={data}>{formatDatePtBR(data)}</time>
              </span>
            </div>
          </div>
          <div className="article-tools">
            <small>{minutos} min de leitura</small>
            <button type="button" className="copy textlink" data-copy="" data-page="">
              <Icon name="copy" />
              <span>Copiar link</span>
            </button>
          </div>
          {guia.cluster === "urgencia" && (
            <div className="warning">
              <h2>Quando procurar um pronto-socorro</h2>
              <p>
                Se houver dificuldade para respirar ou engolir, inchaço rápido no rosto ou pescoço,
                febre alta com inchaço, desmaio, trauma na cabeça ou sangramento intenso que não
                para, procure um pronto-socorro agora ou <a href="tel:192">ligue para o SAMU 192</a>
                . Não espere resposta pelo WhatsApp.
              </p>
            </div>
          )}
          {blocos.map((bloco, i) =>
            bloco.titulo ? (
              <section key={i}>
                <h2>{bloco.titulo}</h2>
                <p>{bloco.texto}</p>
              </section>
            ) : (
              <p key={i}>{bloco.texto}</p>
            ),
          )}
          {fontes.length > 0 && (
            <>
              <h2 className="source-heading" id="duvida-fontes">
                Fontes de consulta
              </h2>
              <ul className="sources">
                {fontes.map(({ href, label }) => (
                  <li key={href}>
                    <a href={href} target="_blank" rel="noopener noreferrer">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
          <p className="credit">
            Orientação geral. A indicação depende de uma avaliação individual.{" "}
            <a href="/politica-editorial">Conheça a política editorial</a>.
          </p>
          <div className="case-note">
            <h2>Quer entender o seu caso?</h2>
            <p>
              Informação geral, para ajudar a entender o assunto: só a avaliação mostra o que vale
              para você. A {siteConfig.doctorFirstName} faz atendimento particular no consultório da{" "}
              {siteConfig.address.neighborhood} e <a href={PAGINA_ALCANCE}>{alcance.frase}</a>.
            </p>
            <div className="actions">
              <ContatoGuia rotulo="Tirar dúvidas no WhatsApp" />
            </div>
          </div>
          <div className="actions">
            <ProximoPasso guia={guia} />
            <a href={DUVIDAS_PATH} className="btn outline">
              <Icon name="search" />
              Outras dúvidas
            </a>
            <a href={agendamento} className="btn primary">
              <Icon name="calendar" />
              Agendar consulta
            </a>
          </div>
        </article>
        <GuiaLateral guia={guia} />
      </div>
      {perguntas.length > 0 && (
        <div className="wrap relatedwrap">
          <nav className="related" aria-labelledby="duvida-relacionadas">
            <h2 id="duvida-relacionadas">Perguntas relacionadas</h2>
            {perguntas.map((item) => (
              <LinkGuia key={item.id} item={item} />
            ))}
          </nav>
        </div>
      )}
      <Invite message={waMessages.questions} treatment={slug} />
    </>
  );
}
