import { getAttendees } from '@/lib/data';
import { AttendeesTable } from '@/components/attendees-table';
import { RegistrationDialog } from '@/components/registration-dialog';
import { Button } from '@/components/ui/button';
import { QrCode, Users } from 'lucide-react';

export default async function HomePage() {
  const attendees = await getAttendees();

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
                    <Button variant="outline">
                        <QrCode className="mr-2 h-4 w-4" />
                        Scan QR Code
                    </Button>
                </div>
            </div>
            <AttendeesTable attendees={attendees} />
        </div>
      </main>
    </div>
  );
}
