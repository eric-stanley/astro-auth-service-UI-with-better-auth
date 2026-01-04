export type Role = string;
export type Permission = string;

export interface User {
    id: string;
    email: string;
    roles: Role[];
    permissions: Permission[];
}

export function hasRole(user: User | null, role: Role): boolean {
    if (!user) return false;
    return user.roles.includes(role);
}

export function hasPermission(user: User | null, permission: Permission): boolean {
    if (!user) return false;
    return user.permissions.includes(permission);
}
