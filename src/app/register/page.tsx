'use client';

import * as React from 'react';
import Image from 'next/image';
import { AttendeeRegistrationForm } from '@/components/attendee-registration-form';
import { Users, ArrowRight } from 'lucide-react';
import { useAuth, useUser } from '@/firebase';
import { signInAnonymously } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function RegisterPage() {
  const [showPoster, setShowPoster] = React.useState(true);
  const [isSuccess, setIsSuccess] = React.useState(false);
  const auth = useAuth();
  const { user, isUserLoading } = useUser();

  const posterImage = PlaceHolderImages.find(img => img.id === 'poster');

  React.useEffect(() => {
    if (auth && !user && !isUserLoading) {
      signInAnonymously(auth);
    }
  }, [auth, user, isUserLoading]);

  const handleSuccess = () => {
    setIsSuccess(true);
  };

  const handleContinue = () => {
    setShowPoster(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-10 flex items-center justify-center h-16 px-4 border-b bg-background/95 backdrop-blur-sm sm:px-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-full bg-primary/10 text-primary">
            <Users className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold tracking-tight md:text-2xl text-foreground">
            Meet & Link
          </h1>
        </div>
      </header>
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="max-w-3xl mx-auto">
          {showPoster && posterImage ? (
            <div className="flex flex-col items-center justify-center gap-6 text-center">
              <Image
                src={posterImage.imageUrl}
                alt={posterImage.description}
                width={800}
                height={1131}
                className="w-full max-w-md rounded-lg shadow-lg"
                data-ai-hint={posterImage.imageHint}
                priority
              />
              <Button size="lg" onClick={handleContinue}>
                Continue to Registration
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          ) : isSuccess ? (
            <div className="flex flex-col items-center justify-center h-64 gap-4 text-center">
              <h2 className="text-2xl font-bold">Registration Successful!</h2>
              <p className="text-muted-foreground">Thank you for registering. You can now close this page.</p>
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
