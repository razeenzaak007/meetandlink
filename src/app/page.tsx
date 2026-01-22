'use client';

import { AttendeesTable } from '@/components/attendees-table';
import { RegistrationDialog } from '@/components/registration-dialog';
import { QrCodeDialog } from '@/components/qr-code-dialog';
import { Users } from 'lucide-react';

import { useCollection, useFirestore, useAuth, useUser, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, Firestore } from 'firebase/firestore';
import type { Attendee } from '@/lib/types';
import { useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { signInAnonymously } from 'firebase/auth';


export default function HomePage() {
  const firestore = useFirestore();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    if (auth && !user && !isUserLoading) {
      signInAnonymously(auth);
    }
  }, [auth, user, isUserLoading]);

  const attendeesQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore as Firestore, 'attendees'), orderBy('registeredAt', 'desc'));
  }, [firestore, user]);

  const { data: attendees, loading } = useCollection<Attendee>(attendeesQuery);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-10 flex items-center h-16 px-4 border-b bg-background/95 backdrop-blur-sm sm:px-6">
        <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-primary/10 text-primary">
                <Users className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight md:text-2xl text-foreground">
                Kuwait Event Check-in
            </h1>
        </div>
      </header>
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col items-start justify-between gap-4 mb-8 sm:flex-row sm:items-center">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Attendees</h2>
                    <p className="text-muted-foreground">
                        A list of all registered participants.
                    </p>
                </div>
                <div className="flex gap-2">
                    <RegistrationDialog />
                    <QrCodeDialog />
                </div>
            </div>
            {loading || isUserLoading ? (
              <div className="border rounded-lg"><Skeleton className="h-96 w-full" /></div>
            ) : (
              <AttendeesTable attendees={attendees || []} />
            )}
        </div>
      </main>
    </div>
  );
}
