'use client';

import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { UserPlus } from 'lucide-react';
import { AttendeeRegistrationForm } from './attendee-registration-form';

export function RegistrationDialog() {
  const [open, setOpen] = React.useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <UserPlus className="mr-2 h-4 w-4" />
          Register Attendee
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>New Attendee Registration</DialogTitle>
          <DialogDescription>
            Fill in the details below to register a new participant for the event.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <AttendeeRegistrationForm 
            onSuccess={() => setOpen(false)} 
            onCancel={() => setOpen(false)}
            showCancelButton={true}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
