import { siteConfig } from "@/lib/site-config";
import { waMessages } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { PhoneCTA, WhatsAppCTA } from "@/components/ui/cta";
import { TrackedLink } from "@/components/ui/tracked-link";
import { EnderecoLinha } from "./contato-endereco";
import styles from "./contato-sections.module.css";

/**
 * Canais de contato em cartões leves (redesenho 2026-12): rótulo, valor em destaque e, no WhatsApp,
 * o botão. Nos cartões de telefone, e-mail e Instagram o link estica sobre o cartão inteiro (alvo de
 * toque grande, um só link por cartão). Servidor; só os links medidos (`TrackedLink`, `WhatsAppCTA`,
 * `PhoneCTA`) são ilhas.
 * Eventos: whatsapp_click, phone_click, instagram_click e email_click (o e-mail virou canal medido;
 * o endereço nunca vai no evento), todos com location="contact_page". O horário só aparece se
 * `siteConfig.hours` estiver preenchido. Valores longos (e-mail) quebram com overflow-wrap: anywhere
 * e min-width: 0 (sem rolagem a 320px).
 */
const [emailUser, emailDomain] = siteConfig.email.split("@");

export function ContactMethods({ className }: { className?: string }) {
  return (
    <ul className={cn(styles.list, className)}>
      <li className={cn(styles.card, styles.cardWide)}>
        <p className={styles.label}>WhatsApp</p>
        <p className={cn("t-d3", styles.val)}>Tire dúvidas ou agende em poucos toques</p>
        <div className={styles.action}>
          <WhatsAppCTA location="contact_page" message={waMessages.default} />
        </div>
      </li>

      <li className={styles.card}>
        <p className={styles.label}>Telefone</p>
        <PhoneCTA as="texto" location="contact_page" className={cn(styles.big, styles.stretch)} />
      </li>

      <li className={styles.card}>
        <p className={styles.label}>E-mail</p>
        <TrackedLink
          href={`mailto:${siteConfig.email}`}
          event="email_click"
          eventParams={{ location: "contact_page" }}
          className={styles.valLink}
        >
          <span className={cn(styles.mid, styles.valText)}>
            {emailUser}
            <wbr />@{emailDomain}
          </span>
        </TrackedLink>
      </li>

      <li className={styles.card}>
        <p className={styles.label}>Instagram</p>
        <TrackedLink
          href={siteConfig.instagramUrl}
          event="instagram_click"
          eventParams={{ location: "contact_page" }}
          external
          className={styles.valLink}
        >
          <span className={cn(styles.mid, styles.valText)}>{siteConfig.instagram}</span>
        </TrackedLink>
      </li>

      {siteConfig.hours ? (
        <li className={styles.card}>
          <p className={styles.label}>Horário</p>
          <p className={cn("t-d3", styles.val)}>{siteConfig.hours}</p>
        </li>
      ) : null}

      <li className={cn(styles.card, styles.cardWide)}>
        <p className={styles.label}>Endereço</p>
        <p className={cn("t-d3", styles.addr)}>{siteConfig.address.street}</p>
        <p className={cn("t-body", styles.addrSub)}>
          <EnderecoLinha />
        </p>
      </li>
    </ul>
  );
}
