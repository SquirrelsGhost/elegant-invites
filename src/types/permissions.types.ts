export const PERMISSIONS = [
  "*",
  "cockpit:*",
  "cockpit:templates",
  "cockpit:orders",
  "cockpit:security",
  "invites:*",
  "invites:create",
  "invites:pro",
  "invites:rsvp",
  "invites:photos",
] as const;

export type Permission = (typeof PERMISSIONS)[number];
