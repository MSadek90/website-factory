// Plain JavaScript so both the site and scripts/create-admin.mjs can use it.
import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const derive = /** @type {(password: string, salt: Buffer, length: number, options: object) => Promise<Buffer>} */ (
  /** @type {unknown} */ (promisify(scrypt))
);
const options = { N: 2 ** 15, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };

export const MIN_PASSWORD = 10;

/** @param {string} password */
export async function hashPassword(password) {
  const salt = randomBytes(16);
  return `${salt.toString("hex")}:${(await derive(password, salt, 32, options)).toString("hex")}`;
}

/** @param {string} password @param {string} stored */
export async function verifyPassword(password, stored) {
  const [salt, hash] = stored.split(":").map((part) => Buffer.from(part, "hex"));
  return timingSafeEqual(await derive(password, salt, 32, options), hash);
}
