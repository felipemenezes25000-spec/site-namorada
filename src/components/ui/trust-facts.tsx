import { siteConfig, locale } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import styles from "./trust-facts.module.css";

/**
 * Faixa de confiança (briefing 6.3): quatro fatos curtos e verificáveis, já publicados no site.
 * Identificação profissional, atendimento particular, avaliação individual e o bairro.
 * Sem selo, sem estrela, sem número inventado. Servidor.
 */
export function TrustFacts({ className }: { className?: string }) {
  const fatos = [
    { k: "Registro", v: siteConfig.cro },
    { k: "Atendimento", v: "Particular, sem convênios" },
    { k: "Primeira consulta", v: "Avaliação individual" },
    { k: "Consultório", v: `${locale.bairro}, ${locale.regiao}` },
  ];
  return (
    <dl className={cn(styles.root, className)}>
      {fatos.map((f) => (
        <div key={f.k} className={styles.item}>
          <dt className={styles.k}>{f.k}</dt>
          <dd className={cn(styles.v, "nums")}>{f.v}</dd>
        </div>
      ))}
    </dl>
  );
}
