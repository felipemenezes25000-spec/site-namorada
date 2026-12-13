import { editorialStatusLabels, type EditorialStatus } from "@/lib/editorial";
import { cn } from "@/lib/utils";

/** Cor + texto (nunca só cor): o rótulo diz o estado. */
const TOM: Record<EditorialStatus, string> = {
  IDEA: "bg-painel-areia text-tinta",
  GENERATED: "bg-painel-areia text-tinta",
  NEEDS_FACT_CHECK: "bg-amber-100 text-amber-900",
  NEEDS_CLINICAL_REVIEW: "bg-amber-100 text-amber-900",
  NEEDS_EDITORIAL_REVIEW: "bg-amber-100 text-amber-900",
  CHANGES_REQUESTED: "bg-orange-100 text-orange-900",
  APPROVED_CLINICAL: "bg-sky-100 text-sky-900",
  APPROVED_EDITORIAL: "bg-sky-100 text-sky-900",
  APPROVED_TO_PUBLISH: "bg-emerald-100 text-emerald-900",
  PUBLISHED: "bg-verde text-osso",
  REJECTED: "bg-red-100 text-red-900",
  ARCHIVED: "bg-slate-200 text-slate-800",
};

export function EditorialStatusBadge({ status }: { status: EditorialStatus }) {
  return (
    <span
      className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", TOM[status])}
    >
      {editorialStatusLabels[status]}
    </span>
  );
}
