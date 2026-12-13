import Link from "next/link";
import type { ReactNode } from "react";
import { logout } from "@/app/admin/actions";
import type { AdminRole } from "@/lib/admin-auth";
import { cn } from "@/lib/utils";
import { LogOut } from "./admin-icons";

export type AdminArea = "leads" | "conteudo" | "visibilidade";

const AREAS: { id: AdminArea; label: string; href: string }[] = [
  { id: "leads", label: "Leads", href: "/admin" },
  { id: "conteudo", label: "Conteúdo", href: "/admin/conteudo" },
  { id: "visibilidade", label: "Visibilidade", href: "/admin/visibilidade" },
];

export const ROLE_LABEL: Record<AdminRole, string> = {
  equipe: "Equipe",
  revisora: "Revisora (cirurgiã-dentista)",
};

/** Navegação entre as áreas do painel (servidor). Usada no topo das telas do /admin. */
export function AdminNav({ active }: { active: AdminArea }) {
  return (
    <nav aria-label="Áreas do painel" className="flex flex-wrap gap-1">
      {AREAS.map((a) => (
        <Link
          key={a.id}
          href={a.href}
          aria-current={a.id === active ? "page" : undefined}
          className={cn(
            "inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium transition",
            a.id === active
              ? "bg-verde text-osso"
              : "text-painel-tinta/80 ring-1 ring-inset ring-painel-tinta/10 hover:bg-verde/[0.05] hover:text-verde",
          )}
        >
          {a.label}
        </Link>
      ))}
    </nav>
  );
}

/** Moldura das telas novas do painel: topo com título, papel da sessão, navegação e saída. */
export function AdminShell({
  title,
  subtitle,
  role,
  active,
  children,
}: {
  title: string;
  subtitle?: ReactNode;
  role: AdminRole;
  active: AdminArea;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-osso">
      <header className="border-b border-tinta/[0.07] bg-painel-osso/85">
        <div className="container flex flex-wrap items-center justify-between gap-4 py-4">
          <div>
            <h1 className="font-display text-2xl text-verde">{title}</h1>
            {subtitle ? <p className="text-sm text-painel-tinta/75">{subtitle}</p> : null}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <AdminNav active={active} />
            <span className="text-xs text-painel-tinta/70">Sessão: {ROLE_LABEL[role]}</span>
            <form action={logout}>
              <button className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-painel-tinta/70 ring-1 ring-inset ring-painel-tinta/10 transition hover:bg-verde/[0.05] hover:text-verde">
                <LogOut className="size-4" /> Sair
              </button>
            </form>
          </div>
        </div>
      </header>
      <div className="container py-8">{children}</div>
    </main>
  );
}
