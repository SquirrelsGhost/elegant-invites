import { PERMISSIONS, type Permission } from "@/types/permissions.types";

const VALID_PERMISSIONS = new Set<string>(PERMISSIONS);

export function isValidPermission(value: unknown): value is Permission {
  return typeof value === "string" && VALID_PERMISSIONS.has(value);
}

export function sanitizePermissions(list: unknown): Permission[] {
  if (!Array.isArray(list)) return [];
  const unique = new Set<Permission>();
  for (const item of list) {
    if (isValidPermission(item)) unique.add(item);
  }
  return [...unique];
}

export const COCKPIT_CAPABILITIES: readonly Permission[] = [
  "cockpit:*",
  "cockpit:templates",
  "cockpit:orders",
  "cockpit:security",
];

/**
 * Edge- and Server-compatible wildcard capability matcher (`*`, `<domain>:*`, `<domain>:<action>`).
 */
export function hasPermission(
  userPermissions: readonly (Permission | string)[] | undefined | null,
  required: Permission | readonly Permission[],
): boolean {
  if (!userPermissions || userPermissions.length === 0) return false;
  if (Array.isArray(required)) {
    return required.some((reqPerm) => hasPermission(userPermissions, reqPerm));
  }

  const singleRequired = required as Permission;
  return userPermissions.some((perm) => {
    if (perm === "*" || perm === singleRequired) return true;
    if (perm.endsWith(":*")) {
      const namespace = perm.slice(0, -1);
      if (singleRequired.startsWith(namespace)) return true;
    }
    return false;
  });
}
