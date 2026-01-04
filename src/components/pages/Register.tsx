import React from 'react';
import { RootProvider } from '@/components/RootProvider';
import { RegisterForm } from '@/components/auth/RegisterForm';
import { ThemeSwitcher } from '@/components/theme/ThemeSwitcher';

export function RegisterPage() {
    return (
        <RootProvider>
            <div className="absolute top-4 right-4">
                <ThemeSwitcher />
            </div>
            <RegisterForm />
        </RootProvider>
    );
}
