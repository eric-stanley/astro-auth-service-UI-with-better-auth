import React from 'react';
import { RootProvider } from '@/components/RootProvider';
import { LoginForm } from '@/components/auth/LoginForm';
import { ThemeSwitcher } from '@/components/theme/ThemeSwitcher';

export function LoginPage() {
    return (
        <RootProvider>
            <div className="absolute top-4 right-4">
                <ThemeSwitcher />
            </div>
            <LoginForm />
        </RootProvider>
    );
}
