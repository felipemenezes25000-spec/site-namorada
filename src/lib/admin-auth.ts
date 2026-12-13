/**
 * Sessão e senha do painel /admin. O bloqueio após falhas de login (actions.ts) é por instância do
 * servidor (memória): na Vercel cada instância conta à parte. A camada de plataforma é a regra do
 * Vercel Firewall para /admin (README.md, seção "Variáveis de ambiente").
 */
import crypto from "crypto";
import { cookies } from "next/headers";

// Em produção o prefixo __Host- obriga Secure, path=/ e nenhum Domain: subdomínios não sobrescrevem o cookie.
export const ADMIN_COOKIE =
  process.env.NODE_ENV === "production" ? "__Host-abl_admin_session" : "abl_admin_session";
const SESSION_TTL_S = 60 * 60 * 8; // 8h
const MIN_SECRET_LENGTH = 32;
const MIN_PASSWORD_LENGTH = 12;

export type AdminStatus =
  "ok" | "missing_password" | "missing_secret" | "weak_secret" | "weak_password";

/**
 * Papéis do painel. `equipe` (ADMIN_PASSWORD) cuida dos leads e prepara os rascunhos; `revisora`
 * (REVISORA_PASSWORD) é a cirurgiã-dentista que aprova a revisão editorial e a clínica da central
 * de conteúdo. Cada papel tem a própria senha, e a sessão guarda o papel.
 */
export type AdminRole = "equipe" | "revisora";
export const adminRoles: readonly AdminRole[] = ["equipe", "revisora"];

/**
 * A revisora só existe com senha própria (12+ caracteres, diferente da senha da equipe) e com nome
 * e registro profissional configurados: o nome e o CRO vão para a trilha de auditoria das
 * aprovações e, depois de publicado, para a linha "Revisado por" da página.
 */
export function reviewerConfigured(): boolean {
  const pw = process.env.REVISORA_PASSWORD ?? "";
  return (
    adminConfigured() &&
    pw.length >= MIN_PASSWORD_LENGTH &&
    pw !== process.env.ADMIN_PASSWORD &&
    Boolean(process.env.REVISORA_NOME?.trim()) &&
    Boolean(process.env.REVISORA_REGISTRO?.trim())
  );
}

/** Nome e registro de quem atua em cada papel, para a trilha de auditoria. */
export function roleActor(role: AdminRole): { name: string; registro: string | null } {
  if (role === "revisora") {
    return {
      name: process.env.REVISORA_NOME?.trim() || "Revisora",
      registro: process.env.REVISORA_REGISTRO?.trim() || null,
    };
  }
  return { name: process.env.ADMIN_EQUIPE_NOME?.trim() || "Equipe", registro: null };
}

function rolePassword(role: AdminRole): string {
  return (role === "revisora" ? process.env.REVISORA_PASSWORD : process.env.ADMIN_PASSWORD) ?? "";
}

/**
 * O painel só liga com as DUAS variáveis: senha e segredo de sessão (>= 32
 * caracteres). O segredo nunca cai de volta para a senha.
 */
export function adminStatus(): AdminStatus {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return "missing_password";
  if (password.length < MIN_PASSWORD_LENGTH) return "weak_password";
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) return "missing_secret";
  if (secret.length < MIN_SECRET_LENGTH) return "weak_secret";
  return "ok";
}

export function adminConfigured(): boolean {
  return adminStatus() === "ok";
}

function sign(payload: string): string {
  return crypto
    .createHmac("sha256", process.env.ADMIN_SESSION_SECRET ?? "")
    .update(payload)
    .digest("base64url");
}

/** Comparação em tempo constante; hash antes para não vazar o tamanho. */
function safeEqual(a: string, b: string): boolean {
  const ha = crypto.createHash("sha256").update(a).digest();
  const hb = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

/** Impressão digital da senha do papel: trocar a senha invalida as sessões abertas daquele papel. */
function passwordFingerprint(role: AdminRole): string {
  return crypto.createHash("sha256").update(rolePassword(role)).digest("hex").slice(0, 16);
}

function signSession(exp: string, role: AdminRole): string {
  return sign(`${exp}.${role}.${passwordFingerprint(role)}`);
}

/** Token de sessão assinado com expiração e papel: `<expMs>.<papel>.<hmac(exp + papel + senha)>`. */
export function createToken(role: AdminRole = "equipe"): string {
  const exp = String(Date.now() + SESSION_TTL_S * 1000);
  return `${exp}.${role}.${signSession(exp, role)}`;
}

/** Papel da sessão, ou null se o token é inválido, expirou ou o papel foi desligado. */
export function tokenRole(token: string | undefined): AdminRole | null {
  if (!token || !adminConfigured()) return null;
  const [exp, role, sig, ...resto] = token.split(".");
  if (resto.length || !exp || !role || !sig) return null;
  if (!/^\d{1,16}$/.test(exp)) return null;
  if (Date.now() > Number(exp)) return null;
  if (!adminRoles.includes(role as AdminRole)) return null;
  if (role === "revisora" && !reviewerConfigured()) return null;
  return safeEqual(sig, signSession(exp, role as AdminRole)) ? (role as AdminRole) : null;
}

export function verifyToken(token: string | undefined): boolean {
  return tokenRole(token) !== null;
}

/** Papel cuja senha confere (comparação em tempo constante), ou null. */
export function passwordRole(input: string): AdminRole | null {
  if (!input || !adminConfigured()) return null;
  // As duas comparações sempre rodam: o tempo não revela qual senha existe.
  const equipe = safeEqual(input, rolePassword("equipe"));
  const revisora = reviewerConfigured() && safeEqual(input, rolePassword("revisora"));
  if (revisora) return "revisora";
  return equipe ? "equipe" : null;
}

/** Comparação de senha em tempo constante (qualquer papel). */
export function verifyPassword(input: string): boolean {
  return passwordRole(input) !== null;
}

/** Atributos do cookie de sessão: HttpOnly, Secure em produção, SameSite estrito. */
export function sessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    path: "/",
    maxAge: SESSION_TTL_S,
  };
}

/* ---------- Limite de tentativas de login ----------
 * Só tentativa ERRADA conta: quem acerta a senha não gasta o limite. O bloqueio é conferido ANTES de
 * verificar a senha, então quem já estourou o limite não consegue entrar nem acertando. Em memória,
 * por instância (mesma limitação de rate-limit.ts). */
export const LOGIN_MAX_FAILURES = 8;
export const LOGIN_WINDOW_MS = 10 * 60 * 1000;
const MAX_TRACKED = 2000;
const failures = new Map<string, { count: number; reset: number }>();

/** Segundos até liberar o login desta chave (IP); 0 quando não está bloqueada. */
export function loginLockRemaining(key: string): number {
  const now = Date.now();
  const e = failures.get(key);
  if (!e || now > e.reset) return 0;
  if (e.count < LOGIN_MAX_FAILURES) return 0;
  return Math.max(1, Math.ceil((e.reset - now) / 1000));
}

/** Registra uma senha errada. A janela começa na primeira falha e não desliza. */
export function registerLoginFailure(key: string): void {
  const now = Date.now();
  const e = failures.get(key);
  if (!e || now > e.reset) {
    if (failures.size >= MAX_TRACKED) {
      for (const [k, v] of failures) if (now > v.reset) failures.delete(k);
      if (failures.size >= MAX_TRACKED) failures.delete(failures.keys().next().value as string);
    }
    failures.set(key, { count: 1, reset: now + LOGIN_WINDOW_MS });
    return;
  }
  e.count += 1;
}

/** Login correto: zera as falhas desta chave. */
export function clearLoginFailures(key: string): void {
  failures.delete(key);
}

/** Só para testes. */
export function resetLoginFailuresForTests(): void {
  failures.clear();
}

export async function currentRole(): Promise<AdminRole | null> {
  if (!adminConfigured()) return null;
  const store = await cookies();
  return tokenRole(store.get(ADMIN_COOKIE)?.value);
}

export async function isAuthed(): Promise<boolean> {
  return (await currentRole()) !== null;
}
