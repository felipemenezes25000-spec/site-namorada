import type { periods } from "@/lib/lead-options";

/** Campanhas e páginas antigas usam ?tratamento. A galeria nova usa #interesse. */
export function requestedService(
  location: Pick<Location, "search" | "hash">,
  bySlug: Record<string, string>,
) {
  const query = new URLSearchParams(location.search);
  const fragment = new URLSearchParams(location.hash.slice(1));
  for (const slug of [query.get("tratamento"), fragment.get("interesse"), query.get("interesse")]) {
    if (slug && Object.hasOwn(bySlug, slug)) return bySlug[slug];
  }
  return "";
}

/** A mensagem é montada localmente só com as preferências que a pessoa vai revisar. */
export function bookingMessage(service: string, date: string, period: (typeof periods)[number]) {
  return [
    "Olá, Dra. Ana! Vim pelo site e gostaria de agendar uma consulta.",
    `Tenho interesse em ${service.toLocaleLowerCase("pt-BR")}.`,
    date && `Minha data de preferência é ${date.split("-").reverse().join("/")}.`,
    period !== "Tanto faz" && `Prefiro o período da ${period.toLocaleLowerCase("pt-BR")}.`,
    "Quais horários estão disponíveis?",
  ]
    .filter(Boolean)
    .join(" ");
}
