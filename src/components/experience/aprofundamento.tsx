import { Icon } from "@/components/experience/icon";
import { fontesPublicas } from "@/lib/duvidas";
import { fusoes } from "@/lib/fusoes";

/** O conteúdo das respostas juntadas a esta página. Sem fusão para o caminho, não mostra nada. */
export function Aprofundamento({ path }: { path: string }) {
  const fusao = fusoes[path];
  if (!fusao) return null;
  const fontes = fontesPublicas(fusao.fontes.join(" "));
  return (
    <section className="pad qa" id="aprofundamento" aria-labelledby="aprofundamento-titulo">
      <div className="wrap cols">
        <div>
          <span className="tag">{fusao.tag}</span>
          <h2 id="aprofundamento-titulo">{fusao.titulo}</h2>
        </div>
        <div className="rows">
          {fusao.blocos.map((bloco) => (
            <details key={bloco.id} id={bloco.id}>
              <summary>
                {bloco.titulo}
                <Icon name="plus" />
              </summary>
              <div>
                {bloco.paragrafos.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {bloco.guia && (
                  <a className="textlink" href={`/duvidas/${bloco.guia}`}>
                    Ler a resposta completa
                  </a>
                )}
              </div>
            </details>
          ))}
          {fontes.length > 0 && (
            <p>
              Fontes:{" "}
              {fontes.map((f, i) => (
                <span key={f.href}>
                  {i > 0 && "; "}
                  <a href={f.href} target="_blank" rel="noopener noreferrer">
                    {f.label}
                  </a>
                </span>
              ))}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
