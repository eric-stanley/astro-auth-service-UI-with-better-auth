import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { type Role, type Permission } from '@/lib/rbac';

interface ProtectedRouteProps {
    children: React.ReactNode;
    requiredRoles?: Role[];
    requiredPermissions?: Permission[];
    redirectTo?: string;
    fallback?: React.ReactNode;
}

export function ProtectedRoute({
    children,
    requiredRoles = [],
    requiredPermissions = [],
    redirectTo = '/login',
    fallback,
}: ProtectedRouteProps) {
    const { user, isLoading, checkRole, checkPermission } = useAuth();

    if (isLoading) {
        return <div>Loading...</div>; // Replace with proper Loading Spinner
    }

    if (!user) {
        if (typeof window !== 'undefined') {
            const currentPath = window.location.pathname;
            if (currentPath !== redirectTo) {
                window.location.href = redirectTo;
            }
        }
        return null;
    }

    const hasRequiredRoles = requiredRoles.length === 0 || requiredRoles.some(role => checkRole(role));
    const hasRequiredPermissions = requiredPermissions.length === 0 || requiredPermissions.some(perm => checkPermission(perm));

    if (!hasRequiredRoles || !hasRequiredPermissions) {
        if (fallback) return <>{fallback}</>;
        return <div>Unauthorized</div>; // Or redirect to 403
    }

    return <>{children}</>;
}
