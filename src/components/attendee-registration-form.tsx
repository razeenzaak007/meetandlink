'use client';

import * as React from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from "@/hooks/use-toast";
import { registerAttendee } from '@/lib/actions';
import { attendeeSchema, type AttendeeFormState } from '@/lib/schema';
import { kuwaitAreas } from '@/lib/data';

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

const initialState: AttendeeFormState = {
  message: '',
  errors: {},
  success: false
};

type AttendeeFormValues = z.infer<typeof attendeeSchema>;

function SubmitButton({
    submittingText,
    text,
  }: {
    submittingText: string;
    text: string;
  }) {
    const { pending } = useFormStatus();
  
    return (
      <Button type="submit" disabled={pending}>
        {pending ? submittingText : text}
      </Button>
    );
  }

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
  const [state, formAction] = useFormState(registerAttendee, initialState);
  const { toast } = useToast();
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
  
  const { setError, reset } = form;

  React.useEffect(() => {
    if (state.success) {
      toast({
        title: 'Registration Successful',
        description: state.message,
      });
      reset();
      if (onSuccess) {
        onSuccess();
      }
    } else if (state.errors || state.message) {
        if (state.errors) {
            for (const [key, value] of Object.entries(state.errors)) {
                if (value) {
                    setError(key as keyof AttendeeFormValues, {
                        type: 'server',
                        message: value.join(', '),
                    });
                }
            }
        }
        // Only show a toast for a general message if there are no field-specific errors
        if (state.message && !state.errors) {
            toast({
                variant: 'destructive',
                title: 'Registration Failed',
                description: state.message,
            });
        }
    }
  }, [state, reset, setError, toast, onSuccess]);

  return (
    <Form {...form}>
      <form action={formAction} className="space-y-6">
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
                    <Input type="number" placeholder="Enter age" {...field} value={field.value ?? ''} />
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
                <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
            )}
            <SubmitButton text={submitButtonText} submittingText={submittingButtonText} />
        </div>
      </form>
    </Form>
  );
}
