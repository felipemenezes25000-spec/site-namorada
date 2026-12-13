import { dentistSchema, personSchema, websiteSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";

/**
 * Layout das páginas públicas (marketing).
 * O painel /admin fica FORA deste grupo e não herda header/rodapé/WhatsApp.
 */
export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <JsonLd data={[dentistSchema(), personSchema(), websiteSchema()]} />
      {children}
    </>
  );
}
