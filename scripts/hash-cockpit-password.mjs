import { randomBytes, scryptSync } from "node:crypto";

const password = process.argv[2];
if (!password || password.length < 12) {
  console.error('Usage: npm run cockpit:password -- "AtLeast12CharStrongPassword"');
  process.exit(1);
}

const salt = randomBytes(16).toString("hex");
const hash = scryptSync(password, Buffer.from(salt, "hex"), 64).toString("hex");
console.log(`COCKPIT_ADMIN_PASSWORD_HASH=scrypt:${salt}:${hash}`);
