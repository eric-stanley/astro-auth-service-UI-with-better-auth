import React from 'react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { Github, Facebook, Chrome } from 'lucide-react';

export function SocialLoginButtons() {
    const { loginWithSocial } = useAuth();

    return (
        <div className="grid grid-cols-3 gap-3">
            <Button variant="outline" onClick={() => loginWithSocial('google')} aria-label="Login with Google">
                <Chrome className="mr-2 h-4 w-4" />
                Google
            </Button>
            <Button variant="outline" onClick={() => loginWithSocial('github')} aria-label="Login with GitHub">
                <Github className="mr-2 h-4 w-4" />
                GitHub
            </Button>
            <Button variant="outline" onClick={() => loginWithSocial('facebook')} aria-label="Login with Facebook">
                <Facebook className="mr-2 h-4 w-4" />
                Facebook
            </Button>
        </div>
    );
}
