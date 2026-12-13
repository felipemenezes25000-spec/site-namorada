/** JSON-LD e metadados: autoria, perguntas exclusivas, pagamento fora do FAQPage, imagem versionada. */
import { describe, expect, it } from "vitest";
import { homeFaqs } from "./content";
import { alcance } from "./site-config";
import { treatments } from "./treatments";
import {
  breadcrumbSchema,
  buildMetadata,
  dentistSchema,
  exclusiveFaqs,
  faqSchema,
  medicalWebPageSchema,
  ogImageUrl,
  personSchema,
  servicesSchema,
  websiteSchema,
} from "./seo";

describe("medicalWebPageSchema", () => {
  it("tem @id, isPartOf e publisher, e nunca a doutora como author", () => {
    const s = medicalWebPageSchema({
      path: "/valores",
      name: "Valores",
      description: "d",
    }) as Record<string, unknown>;
    expect(s["@id"]).toMatch(/\/valores#webpage$/);
    expect(s.isPartOf).toBeTruthy();
    expect(s.publisher).toBeTruthy();
    expect("author" in s).toBe(false);
    expect("reviewedBy" in s).toBe(false);
  });

  it("com `about`, descreve o procedimento como MedicalProcedure do consultório", () => {
    const s = medicalWebPageSchema({
      path: "/tratamentos/implante",
      name: "Implante dentário",
      description: "d",
      about: {
        name: "Implante dentário",
        description: "o que é",
        extra: { bodyLocation: "Cavidade oral" },
      },
    }) as unknown as { about: Record<string, unknown> };
    expect(s.about["@type"]).toBe("MedicalProcedure");
    expect(s.about.bodyLocation).toBe("Cavidade oral");
    expect("provider" in s.about).toBe(false);
  });
});

describe("FAQ", () => {
  it("a pergunta de formas de pagamento nunca vai ao FAQPage", () => {
    const s = faqSchema(homeFaqs);
    const nomes = s.mainEntity.map((q) => q.name);
    expect(nomes.some((n) => /pagamento/i.test(n))).toBe(false);
    expect(nomes.length).toBe(homeFaqs.length - 1);
  });

  it("exclusiveFaqs tira as perguntas que já estão na home", () => {
    const itens = [
      { q: homeFaqs[0].q, a: "x" },
      { q: "Pergunta só desta página?", a: "y" },
    ];
    expect(exclusiveFaqs(itens).map((i) => i.q)).toEqual(["Pergunta só desta página?"]);
  });

  it("a home não tem pergunta sobre estacionamento (fato não confirmado)", () => {
    expect(homeFaqs.some((f) => /estacionamento/i.test(f.q + f.a))).toBe(false);
  });
});

describe("profissional e consultório", () => {
  it("knowsAbout não atribui implante nem cirurgia sem registro de especialidade", () => {
    for (const s of [dentistSchema(), personSchema()]) {
      expect(s.knowsAbout.some((k: string) => /implante|cirurgia/i.test(k))).toBe(false);
    }
  });

  it("medicalSpecialty usa a URL do schema.org", () => {
    expect(dentistSchema().medicalSpecialty).toBe("https://schema.org/Dentistry");
  });
});

describe("imagem de compartilhamento", () => {
  it("og:image e twitter:image são a mesma URL, versionada, com tipo JPEG", () => {
    const m = buildMetadata({ title: "Teste", description: "d", path: "/" });
    const og = (m.openGraph?.images as { url: string; type: string }[])[0];
    const tw = (m.twitter?.images as string[])[0];
    expect(og.url).toBe(ogImageUrl());
    expect(tw).toBe(ogImageUrl());
    expect(og.url).toMatch(/\?v=/);
    expect(og.type).toBe("image/jpeg");
  });
});

/** @id definidos (nós com @type) e citados (objetos só com @id) em uma lista de nós JSON-LD. */
function ids(nodes: unknown[]) {
  const defined = new Set<string>();
  const cited = new Set<string>();
  const visit = (n: unknown, top: boolean) => {
    if (Array.isArray(n)) return n.forEach((x) => visit(x, false));
    if (!n || typeof n !== "object") return;
    const o = n as Record<string, unknown>;
    const id = o["@id"];
    if (typeof id === "string") {
      if (top || "@type" in o) defined.add(id);
      else cited.add(id);
    }
    for (const v of Object.values(o)) visit(v, false);
  };
  nodes.forEach((n) => visit(n, true));
  return { defined, cited };
}

function semProp(nodes: unknown[], tipo: string, prop: string): boolean {
  let achou = false;
  const visit = (n: unknown) => {
    if (Array.isArray(n)) return n.forEach(visit);
    if (!n || typeof n !== "object") return;
    const o = n as Record<string, unknown>;
    if (o["@type"] === tipo && prop in o) achou = true;
    Object.values(o).forEach(visit);
  };
  nodes.forEach(visit);
  return !achou;
}

const global = () => [dentistSchema(), personSchema(), websiteSchema()];
const t0 = treatments[0];
const paginas: Record<string, () => unknown[]> = {
  home: () => [...global(), faqSchema(homeFaqs)],
  sobre: () => [
    ...global(),
    breadcrumbSchema([{ name: "Sobre", path: "/sobre" }]),
    personSchema({ alumniOf: ["Universidade"] }),
  ],
  tratamentos: () => [
    ...global(),
    breadcrumbSchema([{ name: "Tratamentos", path: "/tratamentos" }]),
    servicesSchema(treatments),
  ],
  tratamento: () => [
    ...global(),
    medicalWebPageSchema({
      path: `/tratamentos/${t0.slug}`,
      name: t0.name,
      description: t0.excerpt,
      about: { name: t0.name, description: t0.excerpt },
    }),
    faqSchema(exclusiveFaqs(t0.faqs)),
    breadcrumbSchema([
      { name: "Tratamentos", path: "/tratamentos" },
      { name: t0.name, path: `/tratamentos/${t0.slug}` },
    ]),
  ],
  apoio: () => [
    ...global(),
    medicalWebPageSchema({ path: "/valores", name: "Valores", description: "d" }),
    breadcrumbSchema([{ name: "Valores", path: "/valores" }]),
  ],
};

describe("grafo JSON-LD", () => {
  it("a Person está definida no grafo global, com o mesmo @id que /sobre usa", () => {
    const { defined } = ids(global());
    const person = personSchema()["@id"];
    expect(defined.has(person)).toBe(true);
    expect(personSchema({ alumniOf: ["X"] })["@id"]).toBe(person);
    expect(dentistSchema().founder).toEqual({ "@id": person });
    expect(personSchema().worksFor).toEqual({ "@id": dentistSchema()["@id"] });
  });

  for (const [nome, monta] of Object.entries(paginas)) {
    it(`nenhum @id citado fica sem definição (${nome})`, () => {
      const { defined, cited } = ids(monta());
      const soltos = [...cited].filter((id) => !defined.has(id));
      expect(soltos).toEqual([]);
    });
  }

  it("não emite Dentist.employee, MedicalProcedure.provider nem EntryPoint.inLanguage", () => {
    const todos = Object.values(paginas).flatMap((m) => m());
    expect(semProp(todos, "Dentist", "employee")).toBe(true);
    expect(semProp(todos, "MedicalProcedure", "provider")).toBe(true);
    expect(semProp(todos, "EntryPoint", "inLanguage")).toBe(true);
  });

  it("o Dentist usa o logo como image e logo, e o description não afirma cirurgia oral", () => {
    const d = dentistSchema();
    expect(d.image).toMatch(/\/brand\/logo-512\.png$/);
    expect(d.logo).toBe(d.image);
    expect(d.description).not.toMatch(/cirurgia/i);
    expect("alternateName" in d).toBe(false);
    expect("openingHoursSpecification" in d).toBe(false);
  });

  it("Dentist e Person dizem atendimento particular para toda a cidade, sem inventar unidade", () => {
    const d = dentistSchema();
    expect(d.description).toMatch(/particular/);
    expect(d.description).toMatch(/todas as regiões/);
    expect(d.isAcceptingNewPatients).toBe(true);
    const areas = d.areaServed.map((a) => a.name);
    for (const r of ["Zona Norte", "Zona Sul", "Zona Leste", "Zona Oeste", "Centro"])
      expect(areas).toContain(`${r}, São Paulo`);
    expect(areas).toContain("São Paulo - SP");
    expect(new Set(areas).size).toBe(areas.length);
    // endereço continua um só (nenhuma "unidade" nova)
    expect(d.address.streetAddress).toBe("R. Rio Verde, 1029");
    const p = personSchema();
    expect(p.description).toMatch(/particular/);
    expect(p.description).toMatch(/todas as regiões/);
  });

  it("outros consultórios aparecem sem falar em aluguel ou sala reservada, e sem domicílio", () => {
    expect(dentistSchema().description).toMatch(/consultórios de outras regiões/);
    const publicos = [alcance.resumo, alcance.outrosLocais, alcance.domicilio];
    for (const t of publicos) expect(t).not.toMatch(/alug|reservad|\bsalas?\b/i);
    expect(alcance.domicilio).toMatch(/^Não\./);
  });

  it("o BreadcrumbList tem @id estável e o FAQPage não leva forma de pagamento", () => {
    const b = breadcrumbSchema([{ name: "Valores", path: "/valores" }]);
    expect(b["@id"]).toMatch(/\/valores#breadcrumb$/);
    expect(JSON.stringify(faqSchema(homeFaqs))).not.toMatch(/formas de pagamento/i);
  });
});
