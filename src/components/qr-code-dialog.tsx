'use client';

import * as React from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { QrCode } from 'lucide-react';

export function QrCodeDialog() {
  const [registrationUrl, setRegistrationUrl] = React.useState('');

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      setRegistrationUrl(window.location.origin + '/register');
    }
  }, []);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">
          <QrCode className="mr-2 h-4 w-4" />
          Show QR Code
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Scan to Register</DialogTitle>
          <DialogDescription>
            Scan this QR code with your phone to open the registration form.
          </DialogDescription>
        </DialogHeader>
        <div className="flex items-center justify-center p-4 bg-white rounded-lg">
          {registrationUrl ? (
            <QRCodeCanvas
              value={registrationUrl}
              size={256}
              style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
            />
          ) : (
            <div className="w-64 h-64 bg-gray-200 animate-pulse rounded-md" />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
