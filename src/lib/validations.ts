import { z } from "zod";
import { periods, sources } from "@/lib/lead-options";

export { periods, sources };

const onlyDigits = (v: string) => v.replace(/\D/g, "");

/** Quebras de linha e outros controles viram espaço: o nome vai ao assunto do e-mail. */
const cleanLine = (v: string) =>
  v
    .replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu, " ")
    .replace(/ {2,}/g, " ")
    .trim();

const DATA_INVALIDA = "Informe uma data válida.";

/**
 * Campo opcional que aceita string vazia. No zod 4 a união devolve só "Invalid input": a mensagem
 * passa a ser a do primeiro problema do ramo principal (as nossas, em português), com reserva.
 */
function ouVazio<T extends z.ZodType>(schema: T, reserva: string) {
  return z.union([schema, z.literal("")], {
    error: (iss) =>
      (iss.code === "invalid_union" ? iss.errors?.[0]?.[0]?.message : undefined) ?? reserva,
  });
}

/** AAAA-MM-DD real, de ontem até dois anos à frente (ontem: folga de fuso do aparelho). */
function isReasonableDate(v: string): boolean {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const t = Date.UTC(y, mo - 1, d);
  const back = new Date(t);
  if (back.getUTCFullYear() !== y || back.getUTCMonth() !== mo - 1 || back.getUTCDate() !== d)
    return false;
  const day = 86_400_000;
  const now = Date.now();
  return t >= now - 2 * day && t <= now + 2 * 365 * day;
}

/**
 * Esquema do formulário e da API. Recebe a lista de tratamentos aceitos (derivada de treatments.ts
 * pelo servidor em lead-treatments.ts; o formulário recebe a mesma lista por props). Todas as
 * mensagens, inclusive as de campo ausente, são em português.
 */
export function buildAppointmentSchema(treatmentOptions: readonly string[]) {
  const treatmentMsg = "Selecione um tratamento de interesse.";
  return z
    .object({
      fullName: z
        .string({ error: "Por favor, informe seu nome completo." })
        .trim()
        .min(3, "Por favor, informe seu nome completo.")
        .max(120, "Nome muito longo.")
        .transform(cleanLine)
        .pipe(z.string().min(3, "Por favor, informe seu nome completo.")),
      whatsapp: z
        .string({ error: "Informe um WhatsApp para contato." })
        .trim()
        .min(1, "Informe um WhatsApp para contato.")
        .refine((v) => {
          const d = onlyDigits(v);
          return d.length === 10 || d.length === 11;
        }, "Informe um número de WhatsApp válido com DDD.")
        .transform(onlyDigits),
      email: ouVazio(
        z
          .string({ error: "E-mail inválido." })
          .trim()
          .email("E-mail inválido.")
          .max(160, "E-mail muito longo.")
          .optional(),
        "E-mail inválido.",
      ),
      treatmentInterest: z
        .string({ error: treatmentMsg })
        .refine((v) => treatmentOptions.includes(v), treatmentMsg),
      preferredDate: ouVazio(
        z.string({ error: DATA_INVALIDA }).refine(isReasonableDate, DATA_INVALIDA).optional(),
        DATA_INVALIDA,
      ),
      preferredPeriod: z.enum(periods, { error: "Selecione um período." }),
      hasXray: z.enum(["sim", "nao"], { error: "Resposta inválida." }).optional(),
      mainComplaint: ouVazio(
        z.string({ error: "Texto inválido." }).trim().max(800, "Texto muito longo.").optional(),
        "Texto inválido.",
      ),
      source: ouVazio(z.enum(sources, { error: "Opção inválida." }).optional(), "Opção inválida."),
      // Honeypot anti-spam: humanos deixam vazio; bots tendem a preencher.
      website: z.string().optional(),
      lgpdConsent: z.literal(true, {
        error: "É necessário autorizar o uso dos dados para contato.",
      }),
      // Consentimento próprio para dado de saúde (queixa e radiografia). Só é exigido quando a pessoa
      // preenche um desses campos (LGPD, art. 11, I).
      healthConsent: z.boolean().optional(),
      // Atribuição de campanha (gclid/UTM), capturada no navegador.
      // Opcional e tolerante: nunca derruba um lead válido.
      attribution: z
        .object({
          gclid: z.string().max(200).optional(),
          gbraid: z.string().max(200).optional(),
          wbraid: z.string().max(200).optional(),
          utmSource: z.string().max(200).optional(),
          utmMedium: z.string().max(200).optional(),
          utmCampaign: z.string().max(200).optional(),
          utmTerm: z.string().max(200).optional(),
          utmContent: z.string().max(200).optional(),
          landingPage: z.string().max(300).optional(),
          referrer: z.string().max(300).optional(),
        })
        .optional(),
    })
    .superRefine((v, ctx) => {
      if ((v.mainComplaint || v.hasXray === "sim") && v.healthConsent !== true) {
        ctx.addIssue({
          code: "custom",
          path: ["healthConsent"],
          message:
            "Para enviar a queixa ou a informação sobre radiografia, autorize o tratamento desses dados de saúde, ou deixe esses campos em branco.",
        });
      }
    });
}

export type AppointmentSchema = ReturnType<typeof buildAppointmentSchema>;
export type AppointmentInput = z.infer<AppointmentSchema>;
