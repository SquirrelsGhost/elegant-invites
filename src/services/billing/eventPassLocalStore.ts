import {
  TIER_RANK,
  mapLocalOrder,
  toLocalOrderRecord,
} from "@/services/billing/eventPassDbMapper";
import { readLocalDevVault, writeLocalDevVault } from "@/services/sicherheit/localDevJsonStore";
import type { EventPassOrder, RecordPaidOrderInput } from "@/types/billing.types";

export const localEventPassOps = {
  recordPaidOrder(input: RecordPaidOrderInput): { inserted: boolean; order: EventPassOrder } {
    const vault = readLocalDevVault();
    const existing = Object.hasOwn(vault.orders, input.orderId) ? mapLocalOrder(vault.orders[input.orderId]) : null;
    if (existing) {
      const updated: EventPassOrder = {
        ...existing,
        userId: existing.userId ?? input.userId,
        paymentIntentId: existing.paymentIntentId ?? input.paymentIntentId,
        invoiceUrl: existing.invoiceUrl ?? input.invoiceUrl,
      };
      writeLocalDevVault({ ...vault, orders: { ...vault.orders, [input.orderId]: toLocalOrderRecord(updated) } });
      return { inserted: false, order: updated };
    }
    const created: EventPassOrder = {
      ...input,
      orderKind: input.orderKind ?? "pass",
      addons: input.addons ?? [],
      currency: "eur",
      status: "paid",
      createdAt: new Date().toISOString(),
    };
    writeLocalDevVault({ ...vault, orders: { ...vault.orders, [input.orderId]: toLocalOrderRecord(created) } });
    return { inserted: true, order: created };
  },
  listByUser(userId: string): EventPassOrder[] {
    return Object.values(readLocalDevVault().orders)
      .map(mapLocalOrder)
      .filter((o) => o.userId === userId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },
  claimByEmail(userId: string, canonicalEmail: string): EventPassOrder[] {
    const vault = readLocalDevVault();
    const nextOrders = { ...vault.orders };
    const claimed: EventPassOrder[] = [];
    for (const [id, raw] of Object.entries(nextOrders)) {
      const o = mapLocalOrder(raw);
      if (o.status === "paid" && !o.userId && o.canonicalEmail === canonicalEmail) {
        const updated = { ...o, userId };
        nextOrders[id] = toLocalOrderRecord(updated);
        claimed.push(updated);
      }
    }
    if (claimed.length > 0) writeLocalDevVault({ ...vault, orders: nextOrders });
    return claimed;
  },
  claimByOrderId(orderId: string, userId: string): EventPassOrder | null {
    const vault = readLocalDevVault();
    const raw = Object.hasOwn(vault.orders, orderId) ? vault.orders[orderId] : null;
    if (!raw) return null;
    const o = mapLocalOrder(raw);
    if (o.status !== "paid" || o.userId) return null;
    const ageMs = Date.now() - Date.parse(o.createdAt);
    if (!Number.isFinite(ageMs) || ageMs > 24 * 60 * 60 * 1000) return null;
    const claimed = { ...o, userId };
    writeLocalDevVault({ ...vault, orders: { ...vault.orders, [orderId]: toLocalOrderRecord(claimed) } });
    return claimed;
  },
  getAdminSummary(): { paidCount: number; totalRevenueCents: number; recentOrders: EventPassOrder[] } {
    const all = Object.values(readLocalDevVault().orders)
      .map(mapLocalOrder)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    const paid = all.filter((o) => o.status === "paid" || o.status === "upgraded");
    const totalRevenueCents = paid.reduce((sum, o) => sum + o.amountCents, 0);
    return {
      paidCount: all.filter((o) => o.status === "paid").length,
      totalRevenueCents,
      recentOrders: all.slice(0, 10),
    };
  },
  bindOrder(orderId: string, userId: string, invitationId: string): boolean {
    const vault = readLocalDevVault();
    const raw = Object.hasOwn(vault.orders, orderId) ? vault.orders[orderId] : null;
    if (!raw) return false;
    const o = mapLocalOrder(raw);
    if (o.userId !== userId || o.status !== "paid") return false;
    if (o.invitationId && o.invitationId !== invitationId) return false;
    writeLocalDevVault({
      ...vault,
      orders: { ...vault.orders, [orderId]: toLocalOrderRecord({ ...o, invitationId }) },
    });
    return true;
  },
  consumeAvailable(userId: string, invitationId: string): EventPassOrder | null {
    const vault = readLocalDevVault();
    const avail = Object.values(vault.orders)
      .map(mapLocalOrder)
      .filter((o) => o.userId === userId && o.status === "paid" && !o.invitationId && (o.orderKind === "pass" || o.orderKind === "agency_pack"))
      .sort((a, b) => TIER_RANK[b.tier] - TIER_RANK[a.tier] || a.createdAt.localeCompare(b.createdAt));
    const best = avail[0];
    if (!best) return null;
    const bound = { ...best, invitationId };
    writeLocalDevVault({ ...vault, orders: { ...vault.orders, [best.orderId]: toLocalOrderRecord(bound) } });
    return bound;
  },
  applyUpgrade(orderId: string, userId: string, invitationId: string, previousOrderId: string): boolean {
    const vault = readLocalDevVault();
    const nextRaw = Object.hasOwn(vault.orders, orderId) ? vault.orders[orderId] : null;
    if (!nextRaw) return false;
    const nextOrder = mapLocalOrder(nextRaw);
    if (nextOrder.userId !== userId || nextOrder.status !== "paid") return false;
    const nextMap = { ...vault.orders, [orderId]: toLocalOrderRecord({ ...nextOrder, invitationId }) };
    if (Object.hasOwn(nextMap, previousOrderId)) {
      const prev = mapLocalOrder(nextMap[previousOrderId]);
      if (prev.userId === userId) nextMap[previousOrderId] = toLocalOrderRecord({ ...prev, status: "upgraded" });
    }
    writeLocalDevVault({ ...vault, orders: nextMap });
    return true;
  },
  revoke(paymentIntentId: string | null, orderId: string | null): EventPassOrder[] {
    const vault = readLocalDevVault();
    const targets = Object.values(vault.orders)
      .map(mapLocalOrder)
      .filter((o) => o.status === "paid" && ((orderId && o.orderId === orderId) || (paymentIntentId && o.paymentIntentId === paymentIntentId)));
    if (targets.length === 0) return [];
    const nextOrders = { ...vault.orders };
    const revokedList: EventPassOrder[] = [];
    for (const target of targets) {
      const refunded = { ...target, status: "refunded" as const };
      nextOrders[target.orderId] = toLocalOrderRecord(refunded);
      revokedList.push(refunded);
    }
    writeLocalDevVault({ ...vault, orders: nextOrders });
    return revokedList;
  },
};
