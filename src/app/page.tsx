'use client';

import { AttendeesTable } from '@/components/attendees-table';
import { RegistrationDialog } from '@/components/registration-dialog';
import { QrCodeDialog } from '@/components/qr-code-dialog';
import { Users, LogOut, FileDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import * as XLSX from 'xlsx';

import { useCollection, useFirestore, useUser, useMemoFirebase, useAuth } from '@/firebase';
import { collection, query, orderBy, Firestore, Timestamp } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import type { Attendee } from '@/lib/types';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';


export default function HomePage() {
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    // Wait for auth to be determined
    if (!isUserLoading && (!user || user.isAnonymous)) {
      router.replace('/login');
    }
  }, [user, isUserLoading, router]);

  const attendeesQuery = useMemoFirebase(() => {
    // Only build the query if the user is a logged-in organizer
    if (!firestore || !user || user.isAnonymous) return null;
    return query(collection(firestore as Firestore, 'attendees'), orderBy('registeredAt', 'desc'));
  }, [firestore, user]);

  const { data: attendees, isLoading: attendeesLoading } = useCollection<Attendee>(attendeesQuery);
  
  const handleLogout = async () => {
    if (auth) {
      await signOut(auth);
      router.push('/login');
    }
  };
  
  const handleExport = () => {
    if (!attendees || attendees.length === 0) {
      toast({
        variant: 'default',
        title: 'No Data to Export',
        description: 'There are no attendees to export.',
      });
      return;
    }

    const dataToExport = attendees.map(attendee => ({
      'Name': attendee.name,
      'Gender': attendee.gender,
      'Age': attendee.age,
      'Area': attendee.area,
      'Email': attendee.email,
      'Phone': attendee.phone,
      'Designation': attendee.designation,
      'Registered At': attendee.registeredAt instanceof Timestamp 
        ? attendee.registeredAt.toDate().toLocaleString() 
        : new Date(attendee.registeredAt).toLocaleString(),
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Attendees');
    XLSX.writeFile(workbook, 'Sahityotsav_Attendees.xlsx');
  };

  const isLoading = isUserLoading || (user && !user.isAnonymous && attendeesLoading);

  if (isUserLoading || !user || user.isAnonymous) {
    return (
        <div className="flex flex-col min-h-screen bg-background">
          <header className="sticky top-0 z-10 flex items-center justify-center h-16 px-4 border-b bg-background/95 backdrop-blur-sm sm:px-6">
            <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                    <Users className="w-6 h-6" />
                </div>
                <h1 className="text-xl font-bold tracking-tight md:text-2xl text-foreground">
                    Sahityotsav Kuwait
                </h1>
            </div>
          </header>
          <main className="flex-1 p-4 sm:p-6 md:p-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col items-start justify-between gap-4 mb-8 sm:flex-row sm:items-center">
                    <div>
                        <Skeleton className="h-8 w-48 mb-2" />
                        <Skeleton className="h-5 w-64" />
                    </div>
                    <div className="flex gap-2">
                        <Skeleton className="h-10 w-44" />
                        <Skeleton className="h-10 w-36" />
                    </div>
                </div>
                <div className="border rounded-lg"><Skeleton className="h-96 w-full" /></div>
            </div>
          </main>
        </div>
      );
  }


  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-10 flex items-center justify-between h-16 px-4 border-b bg-background/95 backdrop-blur-sm sm:px-6">
        <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-primary/10 text-primary">
                <Users className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight md:text-2xl text-foreground">
                Sahityotsav Kuwait
            </h1>
        </div>
        <Button variant="outline" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
        </Button>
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
                <div className="flex flex-wrap gap-2">
                    <RegistrationDialog />
                    <QrCodeDialog />
                    <Button variant="outline" onClick={handleExport} disabled={!attendees || attendees.length === 0}>
                      <FileDown className="mr-2 h-4 w-4" />
                      Export to Excel
                    </Button>
                </div>
            </div>
            {isLoading ? (
              <div className="border rounded-lg"><Skeleton className="h-96 w-full" /></div>
            ) : (
              <AttendeesTable attendees={attendees || []} />
            )}
        </div>
      </main>
    </div>
  );
}
