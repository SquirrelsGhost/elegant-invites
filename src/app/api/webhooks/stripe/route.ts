import { err, ok } from "@/lib/api";
import { processStripeWebhookEvent } from "@/services/billing/StripeWebhookService";

export async function POST(req: Request): Promise<Response> {
  try {
    const sigHeader = req.headers.get("stripe-signature") ?? "";
    const rawBody = await req.text();
    const result = await processStripeWebhookEvent(rawBody, sigHeader);
    if (!result.ok) {
      return err(result.error, result.status);
    }
    return ok({ received: true, action: result.action });
  } catch (error) {
    console.error("[POST /api/webhooks/stripe]", error);
    return err("Webhook processing error.");
  }
}
