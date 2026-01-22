'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from "@/hooks/use-toast";
import { attendeeSchema } from '@/lib/schema';
import { kuwaitAreas } from '@/lib/data';

import { useFirestore, useUser } from '@/firebase';
import { collection, addDoc, serverTimestamp, Firestore } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type AttendeeFormValues = z.infer<typeof attendeeSchema>;

export function AttendeeRegistrationForm({
    onSuccess,
    onCancel,
    showCancelButton = false,
    submitButtonText = "Register Attendee",
    submittingButtonText = "Registering..."
}: {
    onSuccess?: () => void;
    onCancel?: () => void;
    showCancelButton?: boolean;
    submitButtonText?: string;
    submittingButtonText?: string;
}) {
  const { toast } = useToast();
  const firestore = useFirestore();
  const { user } = useUser();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const form = useForm<AttendeeFormValues>({
    resolver: zodResolver(attendeeSchema),
    defaultValues: {
      name: '',
      gender: undefined,
      age: undefined,
      area: undefined,
      email: '',
      phone: '',
      designation: '',
    },
  });

  async function onSubmit(data: AttendeeFormValues) {
    if (!firestore) {
      toast({
        variant: 'destructive',
        title: 'Registration Failed',
        description: 'Database not available. Please try again later.',
      });
      return;
    }
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Authentication Error',
        description: 'You must be signed in to register. Please wait a moment and try again.',
      });
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const collectionRef = collection(firestore as Firestore, 'attendees');
      await addDoc(collectionRef, {
        ...data,
        userId: user.uid,
        registeredAt: serverTimestamp(),
      }).catch((serverError) => {
        const permissionError = new FirestorePermissionError({
          path: collectionRef.path,
          operation: 'create',
          requestResourceData: { ...data, userId: user.uid },
        });
        errorEmitter.emit('permission-error', permissionError);
        // Re-throw the original error to be caught by the outer try-catch
        throw serverError;
      });

      toast({
        title: 'Registration Successful',
        description: `Successfully registered ${data.name}.`,
      });
      form.reset();
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error('Failed to register attendee:', error);
      // The toast for permission errors is now handled by the FirebaseErrorListener,
      // but we can keep a generic one for other types of errors.
      if (!(error instanceof FirestorePermissionError)) {
        toast({
            variant: 'destructive',
            title: 'Registration Failed',
            description: 'An unexpected error occurred. Please try again.',
        });
      }
    } finally {
        setIsSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Full Name</FormLabel>
                <FormControl>
                    <Input placeholder="Enter full name" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="designation"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Designation</FormLabel>
                <FormControl>
                    <Input placeholder="e.g., Engineer, Doctor" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="gender"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Gender</FormLabel>
                <Select onValueChange={field.onChange} value={field.value ?? ''}>
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a gender" />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                </Select>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="age"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Age</FormLabel>
                <FormControl>
                    <Input type="number" placeholder="Enter age" {...field} onChange={e => field.onChange(e.target.value === '' ? undefined : e.target.valueAsNumber)} value={field.value ?? ''} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Email Address</FormLabel>
                <FormControl>
                    <Input type="email" placeholder="example@email.com" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Phone Number</FormLabel>
                <FormControl>
                    <Input placeholder="+965XXXXXXXX" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="area"
            render={({ field }) => (
                <FormItem className="sm:col-span-2">
                <FormLabel>Area in Kuwait</FormLabel>
                <Select onValueChange={field.onChange} value={field.value ?? ''}>
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Select an area" />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        {kuwaitAreas.map((area) => (
                            <SelectItem key={area} value={area}>{area}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>
        <div className="flex justify-end gap-2">
            {showCancelButton && onCancel && (
                <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>Cancel</Button>
            )}
            <Button type="submit" disabled={isSubmitting || !user}>
              {isSubmitting ? submittingButtonText : submitButtonText}
            </Button>
        </div>
      </form>
    </Form>
  );
}
