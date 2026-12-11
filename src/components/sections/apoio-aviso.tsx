import { cn } from "@/lib/utils";
import styles from "./apoio-aviso.module.css";

/**
 * Aviso de emergência da abertura de /urgencia-odontologica: texto já publicado na página (sinais
 * que não esperam resposta de WhatsApp e o 192). Vai no `note` do PageHero. Servidor.
 */
export function ApoioAviso({ className }: { className?: string }) {
  return (
    <p className={cn("t-sm", styles.aviso, className)}>
      <strong>Emergência:</strong> dificuldade para respirar ou engolir, inchaço que cresce rápido
      no rosto ou no pescoço, febre alta com inchaço, desmaio ou trauma na cabeça. Esses sinais não
      esperam resposta de WhatsApp: ligue{" "}
      <a href="tel:192" className="link">
        192 (SAMU)
      </a>{" "}
      ou vá a um pronto-socorro agora.
    </p>
  );
}
