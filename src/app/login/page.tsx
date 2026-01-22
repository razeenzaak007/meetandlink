'use client';

import { LoginForm } from '@/components/login-form';
import { Users } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
       <header className="sticky top-0 z-10 flex items-center justify-center h-16 px-4 border-b bg-background/95 backdrop-blur-sm sm:px-6">
        <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-primary/10 text-primary">
                <Users className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight md:text-2xl text-foreground">
                Kuwait Event Check-in
            </h1>
        </div>
      </header>
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 md:p-8">
        <div className="w-full max-w-md">
            <div className="mb-8 text-center">
                <h2 className="text-2xl font-bold tracking-tight">Organizer Login</h2>
                <p className="text-muted-foreground">
                    Access the attendee dashboard.
                </p>
            </div>
            <LoginForm />
        </div>
      </main>
    </div>
  );
}
