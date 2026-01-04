import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { SocialLoginButtons } from './SocialLoginButtons';
import { cn } from '@/lib/utils';

export function LoginForm() {
    const { login, isLoading } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        try {
            await login({ email, password });
            // Redirect handled by having User in context + ProtectedRoute or manual redirect? 
            // Usually LoginForm redirects after success. 
            // But AuthContext updates state. We can rely on a redirect in parent or here.
            window.location.href = '/dashboard';
        } catch (err: any) {
            setError(err.message || 'Failed to login');
        }
    };

    return (
        <Card className="w-full">
            <CardHeader className="space-y-1">
                <CardTitle className="text-2xl">Sign in</CardTitle>
                <CardDescription>
                    Enter your email and password to access your account
                </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
                <SocialLoginButtons />
                <div className="flex items-center">
                    <span className="flex-grow border-t" />
                    <span className="bg-background px-2 text-xs uppercase text-muted-foreground">
                        Or continue with
                    </span>
                    <span className="flex-grow border-t" />
                </div>
                <form onSubmit={handleSubmit} className="grid gap-2">
                    <div className="grid gap-1">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="m@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            disabled={isLoading}
                        />
                    </div>
                    <div className="grid gap-1">
                        <Label htmlFor="password">Password</Label>
                        <Input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            disabled={isLoading}
                        />
                    </div>
                    {error && <p className="text-sm text-destructive">{error}</p>}
                    <Button className="w-full mt-2" type="submit" disabled={isLoading}>
                        {isLoading ? "Signing in..." : "Sign In"}
                    </Button>
                </form>
            </CardContent>
            <CardFooter className="flex flex-col gap-2">
                <div className="text-sm text-center text-muted-foreground">
                    <a href="/forgot-password" className="underline hover:text-primary">
                        Forgot your password?
                    </a>
                </div>
                <div className="text-sm text-center text-muted-foreground">
                    Don't have an account?{" "}
                    <a href="/register" className="underline hover:text-primary">
                        Sign up
                    </a>
                </div>
            </CardFooter>
        </Card>
    );
}
