import { getPool } from "@/db";
import {
  TIER_RANK,
  ensureOrdersTable,
  mapOrderRow,
  permissionsForTiers,
  type OrderRow,
} from "@/services/billing/eventPassDbMapper";
import { localEventPassOps } from "@/services/billing/eventPassLocalStore";
import { InvitationStore } from "@/services/invites/InvitationStore";
import { CustomerAccountStore } from "@/services/sicherheit/CustomerAccountStore";
import type { EventPassOrder, RecordPaidOrderInput } from "@/types/billing.types";
import type { AddonId } from "@/types/upsell.types";

async function syncUserPermissions(userId: string): Promise<void> {
  const activeOrders = (await EventPassStore.listByUser(userId)).filter(
    (o) => o.status === "paid" && (o.orderKind === "pass" || o.orderKind === "agency_pack"),
  );
  await CustomerAccountStore.setPermissions(userId, permissionsForTiers(activeOrders.map((o) => o.tier)));
}

export class EventPassStore {
  static async recordPaidOrder(input: RecordPaidOrderInput): Promise<{ inserted: boolean; order: EventPassOrder }> {
    const pool = getPool();
    if (!pool) return localEventPassOps.recordPaidOrder(input);
    await ensureOrdersTable(pool);
    const { rows } = await pool.query<OrderRow>(
      `INSERT INTO ei_orders (
        order_id, user_id, canonical_email, customer_email, tier, order_kind, addons_json, template_slug,
        invitation_id, stripe_payment_intent_id, invoice_url, upgraded_from_order_id,
        amount_cents, currency, status
      ) VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb, $8, $9, $10, $11, $12, $13, 'eur', 'paid')
      ON CONFLICT (order_id) DO NOTHING RETURNING *`,
      [
        input.orderId, input.userId, input.canonicalEmail, input.customerEmail, input.tier,
        input.orderKind ?? "pass", JSON.stringify(input.addons ?? []),
        input.templateSlug, input.invitationId, input.paymentIntentId, input.invoiceUrl,
        input.upgradedFromOrderId, input.amountCents,
      ],
    );
    if (rows[0]) return { inserted: true, order: mapOrderRow(rows[0]) };
    const existing = await pool.query<OrderRow>(
      `UPDATE ei_orders SET
         user_id = COALESCE(user_id, $2),
         stripe_payment_intent_id = COALESCE(stripe_payment_intent_id, $3),
         invoice_url = COALESCE(invoice_url, $4)
       WHERE order_id = $1 RETURNING *`,
      [input.orderId, input.userId, input.paymentIntentId, input.invoiceUrl],
    );
    return { inserted: false, order: mapOrderRow(existing.rows[0]) };
  }

  static async listByUser(userId: string): Promise<EventPassOrder[]> {
    const pool = getPool();
    if (!pool) return localEventPassOps.listByUser(userId);
    await ensureOrdersTable(pool);
    const { rows } = await pool.query<OrderRow>(
      `SELECT * FROM ei_orders WHERE user_id = $1 ORDER BY created_at DESC`,
      [userId],
    );
    return rows.map(mapOrderRow);
  }

  static async listAvailablePasses(userId: string): Promise<EventPassOrder[]> {
    const all = await EventPassStore.listByUser(userId);
    return all
      .filter((o) => o.status === "paid" && !o.invitationId && (o.orderKind === "pass" || o.orderKind === "agency_pack"))
      .sort((a, b) => TIER_RANK[b.tier] - TIER_RANK[a.tier] || a.createdAt.localeCompare(b.createdAt));
  }

  static async findActivePassForInvitation(invitationId: string, userId: string): Promise<EventPassOrder | null> {
    const all = await EventPassStore.listByUser(userId);
    const matches = all.filter(
      (o) => o.status === "paid" && o.invitationId === invitationId && (o.orderKind === "pass" || o.orderKind === "agency_pack"),
    );
    matches.sort((a, b) => TIER_RANK[b.tier] - TIER_RANK[a.tier]);
    return matches[0] ?? null;
  }

  static async listAddonsForInvitation(invitationId: string, userId: string): Promise<AddonId[]> {
    const all = await EventPassStore.listByUser(userId);
    const set = new Set<AddonId>();
    for (const o of all) {
      if ((o.status === "paid" || o.status === "upgraded") && o.invitationId === invitationId) {
        for (const a of o.addons) set.add(a);
      }
    }
    return [...set];
  }

  static async claimUnlinkedOrdersByEmail(userId: string, canonicalEmail: string): Promise<EventPassOrder[]> {
    const pool = getPool();
    let claimed: EventPassOrder[];
    if (!pool) {
      claimed = localEventPassOps.claimByEmail(userId, canonicalEmail);
    } else {
      await ensureOrdersTable(pool);
      const { rows } = await pool.query<OrderRow>(
        `UPDATE ei_orders SET user_id = $1
         WHERE status = 'paid' AND user_id IS NULL AND canonical_email = $2
         RETURNING *`,
        [userId, canonicalEmail],
      );
      claimed = rows.map(mapOrderRow);
    }
    if (claimed.length > 0) await syncUserPermissions(userId);
    return claimed;
  }

  static async claimUnlinkedOrderById(orderId: string, userId: string): Promise<EventPassOrder | null> {
    const cleanId = orderId.trim();
    if (!cleanId) return null;
    const pool = getPool();
    let claimed: EventPassOrder | null;
    if (!pool) {
      claimed = localEventPassOps.claimByOrderId(cleanId, userId);
    } else {
      await ensureOrdersTable(pool);
      const { rows } = await pool.query<OrderRow>(
        `UPDATE ei_orders SET user_id = $1
         WHERE order_id = $2 AND status = 'paid' AND user_id IS NULL
           AND created_at >= now() - interval '24 hours'
         RETURNING *`,
        [userId, cleanId],
      );
      claimed = rows[0] ? mapOrderRow(rows[0]) : null;
    }
    if (claimed) await syncUserPermissions(userId);
    return claimed;
  }

  static async getAdminSummary(): Promise<{ paidCount: number; totalRevenueCents: number; recentOrders: EventPassOrder[] }> {
    const pool = getPool();
    if (!pool) return localEventPassOps.getAdminSummary();
    await ensureOrdersTable(pool);
    const [statsRes, recentRes] = await Promise.all([
      pool.query<{ paid_count: number; total_cents: number }>(
        `SELECT
           COUNT(*) FILTER (WHERE status = 'paid')::int AS paid_count,
           COALESCE(SUM(amount_cents) FILTER (WHERE status IN ('paid', 'upgraded')), 0)::int AS total_cents
         FROM ei_orders`,
      ),
      pool.query<OrderRow>(`SELECT * FROM ei_orders ORDER BY created_at DESC LIMIT 10`),
    ]);
    return {
      paidCount: statsRes.rows[0]?.paid_count ?? 0,
      totalRevenueCents: statsRes.rows[0]?.total_cents ?? 0,
      recentOrders: recentRes.rows.map(mapOrderRow),
    };
  }

  static async bindOrderToInvitation(orderId: string, userId: string, invitationId: string): Promise<boolean> {
    const pool = getPool();
    if (!pool) return localEventPassOps.bindOrder(orderId, userId, invitationId);
    await ensureOrdersTable(pool);
    const res = await pool.query(
      `UPDATE ei_orders SET invitation_id = $3
       WHERE order_id = $1 AND user_id = $2 AND status = 'paid'
         AND (invitation_id IS NULL OR invitation_id = $3)`,
      [orderId, userId, invitationId],
    );
    return (res.rowCount ?? 0) > 0;
  }

  static async consumeAvailablePassForInvitation(userId: string, invitationId: string): Promise<EventPassOrder | null> {
    const existing = await EventPassStore.findActivePassForInvitation(invitationId, userId);
    if (existing) return existing;
    const pool = getPool();
    if (!pool) return localEventPassOps.consumeAvailable(userId, invitationId);
    await ensureOrdersTable(pool);
    const { rows } = await pool.query<OrderRow>(
      `WITH candidate AS (
         SELECT order_id FROM ei_orders
         WHERE user_id = $1 AND status = 'paid' AND invitation_id IS NULL AND order_kind IN ('pass', 'agency_pack')
         ORDER BY CASE tier WHEN 'royal' THEN 3 WHEN 'signature' THEN 2 ELSE 1 END DESC, created_at ASC
         LIMIT 1
         FOR UPDATE SKIP LOCKED
       )
       UPDATE ei_orders o SET invitation_id = $2
       FROM candidate WHERE o.order_id = candidate.order_id
       RETURNING o.*`,
      [userId, invitationId],
    );
    return rows[0] ? mapOrderRow(rows[0]) : null;
  }

  static async applyUpgradeOrder(
    orderId: string,
    userId: string,
    invitationId: string,
    previousOrderId: string,
  ): Promise<boolean> {
    const pool = getPool();
    if (!pool) return localEventPassOps.applyUpgrade(orderId, userId, invitationId, previousOrderId);
    await ensureOrdersTable(pool);
    const bound = await EventPassStore.bindOrderToInvitation(orderId, userId, invitationId);
    if (!bound) return false;
    await pool.query(
      `UPDATE ei_orders SET status = 'upgraded'
       WHERE order_id = $1 AND user_id = $2 AND status = 'paid'`,
      [previousOrderId, userId],
    );
    return true;
  }

  static async revokeByPaymentIntentOrOrder(paymentIntentId: string | null, orderId: string | null): Promise<EventPassOrder | null> {
    if (!paymentIntentId && !orderId) return null;
    const pool = getPool();
    let revokedList: EventPassOrder[];
    if (!pool) {
      revokedList = localEventPassOps.revoke(paymentIntentId, orderId);
    } else {
      await ensureOrdersTable(pool);
      const { rows } = await pool.query<OrderRow>(
        `UPDATE ei_orders SET status = 'refunded'
         WHERE status = 'paid' AND (($1::text IS NOT NULL AND order_id = $1) OR ($2::text IS NOT NULL AND stripe_payment_intent_id = $2))
         RETURNING *`,
        [orderId, paymentIntentId],
      );
      revokedList = rows.map(mapOrderRow);
    }
    if (revokedList.length === 0) return null;
    const syncedUsers = new Set<string>();
    for (const revoked of revokedList) {
      if (revoked.userId && !syncedUsers.has(revoked.userId)) {
        syncedUsers.add(revoked.userId);
        await syncUserPermissions(revoked.userId);
      }
      if (revoked.invitationId && revoked.userId) {
        const remaining = await EventPassStore.findActivePassForInvitation(revoked.invitationId, revoked.userId);
        if (!remaining) await InvitationStore.unpublishById(revoked.invitationId);
      } else if (revoked.invitationId) {
        await InvitationStore.unpublishById(revoked.invitationId);
      }
    }
    return revokedList[0];
  }
}
