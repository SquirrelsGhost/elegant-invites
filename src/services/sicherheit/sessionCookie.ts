export function sessionCookieOptions(expiresAtMs: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    priority: "high" as const,
    path: "/",
    expires: new Date(expiresAtMs),
  };
}
