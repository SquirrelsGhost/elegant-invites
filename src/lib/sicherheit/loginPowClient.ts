const LOGIN_POW_PREFIX = "000";
const LOGIN_POW_SALT = "ei-pow-v1";
const MAX_TRIES = 500_000;

export interface LoginPowToken {
  powTs: number;
  powNonce: number;
}

async function sha256Hex(text: string): Promise<string> {
  const bytes = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));
  let hex = "";
  for (const b of bytes) hex += b.toString(16).padStart(2, "0");
  return hex;
}

export async function loeseLoginPoW(): Promise<LoginPowToken> {
  const powTs = Date.now();
  for (let nonce = 0; nonce < MAX_TRIES; nonce++) {
    if ((await sha256Hex(`${LOGIN_POW_SALT}:${powTs}:${nonce}`)).startsWith(LOGIN_POW_PREFIX)) {
      return { powTs, powNonce: nonce };
    }
  }
  return { powTs, powNonce: -1 };
}
