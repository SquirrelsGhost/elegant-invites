import { ExternalLink, Receipt } from "lucide-react";
import type { ITranslation } from "@/translations/ITranslation";
import type { EventPassOrder } from "@/types/billing.types";

interface AccountOrdersCardProps {
  orders: readonly EventPassOrder[];
  copy: ITranslation["Account"];
}

export default function AccountOrdersCard({ orders, copy }: AccountOrdersCardProps) {
  return (
    <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7">
      <div className="flex items-center gap-2">
        <Receipt className="h-4 w-4 text-[var(--accent)]" />
        <h2 className="font-editorial text-2xl font-semibold text-[var(--ink)]">{copy.passesTitle}</h2>
      </div>

      {orders.length === 0 ? (
        <p className="mt-4 text-sm text-[var(--ink-muted)]">{copy.noPasses}</p>
      ) : (
        <ul className="mt-4 divide-y divide-[var(--border)]/70 text-xs">
          {orders.map((order) => (
            <li key={order.orderId} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
              <div>
                <div className="font-semibold capitalize text-[var(--ink)]">
                  {order.orderKind === "addon"
                    ? "Atelier Add-Ons"
                    : order.orderKind === "agency_pack"
                      ? "Partner Royal Credit"
                      : order.orderKind === "bespoke"
                        ? "Bespoke Atelier Service"
                        : `${order.tier} Pass`}{" "}
                  · €{(order.amountCents / 100).toFixed(0)}
                </div>
                <div className="mt-0.5 text-[var(--ink-muted)]">
                  {new Date(order.createdAt).toLocaleDateString()} ·{" "}
                  <span className="uppercase">{order.status}</span>
                  {order.invitationId ? " · Bound to invitation" : order.orderKind === "pass" || order.orderKind === "agency_pack" ? " · Ready in Studio" : ""}
                </div>
                {order.addons.length > 0 && (
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {order.addons.map((a) => (
                      <span key={a} className="rounded-full border border-[var(--border)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent)]">
                        {a}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              {order.invoiceUrl && (
                <a
                  href={order.invoiceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-3 py-1.5 font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
                >
                  {copy.viewInvoice} <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
