'use client';

import * as React from 'react';
import { AttendeeRegistrationForm } from '@/components/attendee-registration-form';
import { Users } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function RegisterPage() {
  const [isSuccess, setIsSuccess] = React.useState(false);

  const handleSuccess = () => {
    setIsSuccess(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-10 flex items-center justify-between h-16 px-4 border-b bg-background/95 backdrop-blur-sm sm:px-6">
        <Link href="/" className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-primary/10 text-primary">
                <Users className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight md:text-2xl text-foreground">
                Kuwait Event Check-in
            </h1>
        </Link>
        <Button asChild variant="outline">
            <Link href="/">Back to list</Link>
        </Button>
      </header>
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="max-w-3xl mx-auto">
            {isSuccess ? (
              <div className="flex flex-col items-center justify-center h-64 gap-4 text-center">
                <h2 className="text-2xl font-bold">Registration Successful!</h2>
                <p className="text-muted-foreground">Thank you for registering. You can now close this page.</p>
                <Button asChild>
                    <Link href="/">Go to Attendees List</Link>
                </Button>
              </div>
            ) : (
                <>
                <div className="mb-8 text-center sm:text-left">
                    <h2 className="text-2xl font-bold tracking-tight">New Attendee Registration</h2>
                    <p className="text-muted-foreground">
                        Fill in the details below to register for the event.
                    </p>
                </div>
                <AttendeeRegistrationForm onSuccess={handleSuccess} />
                </>
            )}
        </div>
      </main>
    </div>
  );
}
