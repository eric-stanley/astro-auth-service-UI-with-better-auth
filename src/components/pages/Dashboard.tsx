import React from 'react';
import { RootProvider } from '@/components/RootProvider';
import { useAuth } from '@/context/AuthContext';
import { ThemeSwitcher } from '@/components/theme/ThemeSwitcher';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';

function DashboardContent() {
    const { user, logout } = useAuth();

    return (
        <div className="min-h-screen bg-background">
            <header className="border-b">
                <div className="container flex h-16 items-center justify-between py-4">
                    <div className="font-bold text-lg">Auth Microservice</div>
                    <div className="flex items-center gap-4">
                        <ThemeSwitcher />
                        <Button variant="ghost" onClick={() => logout()}>
                            Logout
                        </Button>
                    </div>
                </div>
            </header>
            <main className="container py-8">
                <div className="grid gap-4">
                    <section>
                        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                        <p className="text-muted-foreground">
                            Welcome back, {user?.email}
                        </p>
                    </section>

                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        <Card>
                            <CardHeader>
                                <CardTitle>User Profile</CardTitle>
                                <CardDescription>Your account details</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <pre className="p-4 rounded bg-muted overflow-auto text-xs">
                                    {JSON.stringify(user, null, 2)}
                                </pre>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Permissions</CardTitle>
                                <CardDescription>Your active permissions</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-2">
                                    {user?.permissions?.map(p => (
                                        <span key={p} className="px-2 py-1 rounded bg-primary/10 text-primary text-xs font-mono">
                                            {p}
                                        </span>
                                    )) || "No permissions"}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>
        </div>
    );
}

export function DashboardPage() {
    return (
        <RootProvider>
            <ProtectedRoute>
                <DashboardContent />
            </ProtectedRoute>
        </RootProvider>
    );
}
