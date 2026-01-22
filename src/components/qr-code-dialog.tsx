'use client';

import * as React from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Printer, QrCode } from 'lucide-react';

export function QrCodeDialog() {
  const [registrationUrl, setRegistrationUrl] = React.useState('');
  const qrCodeRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      setRegistrationUrl(window.location.origin + '/register');
    }
  }, []);

  const handlePrint = () => {
    const qrCodeElement = qrCodeRef.current;
    if (qrCodeElement) {
      const canvas = qrCodeElement.querySelector('canvas');
      const caption = qrCodeElement.querySelector('p')?.innerText;
      if (canvas) {
        const dataUrl = canvas.toDataURL('image/png');
        const printWindow = window.open('', '_blank');
        if (printWindow) {
          printWindow.document.write(`
            <html>
              <head>
                <title>Print QR Code</title>
                <style>
                  body { margin: 0; display: flex; flex-direction: column; justify-content: center; align-items: center; height: 100vh; font-family: sans-serif; text-align: center; }
                  p { font-size: 1.5rem; margin-bottom: 1rem; max-width: 90%; }
                  img { max-width: 80vmin; max-height: 80vmin; }
                </style>
              </head>
              <body>
                ${caption ? `<p>${caption}</p>` : ''}
                <img src="${dataUrl}" />
                <script>
                  window.onload = () => {
                    window.print();
                    window.close();
                  };
                </script>
              </body>
            </html>
          `);
          printWindow.document.close();
        }
      }
    }
  };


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
        <div ref={qrCodeRef} className="flex flex-col items-center justify-center p-4 bg-white rounded-lg gap-4">
          {registrationUrl ? (
            <>
              <p className="text-center text-sm text-black">If you are new to RSC, don't forget to register through the QR code below.</p>
              <QRCodeCanvas
                value={registrationUrl}
                size={256}
                style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
              />
            </>
          ) : (
            <div className="w-64 h-64 bg-gray-200 animate-pulse rounded-md" />
          )}
        </div>
        <DialogFooter>
            <Button onClick={handlePrint}>
                <Printer className="mr-2 h-4 w-4" />
                Print
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
