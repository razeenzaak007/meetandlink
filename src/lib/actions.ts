'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { attendeeSchema } from '@/lib/schema';

export type AttendeeFormState = {
  message?: string;
  errors?: {
    name?: string[];
    gender?: string[];
    age?: string[];
    area?: string[];
    email?: string[];
    phone?: string[];
    designation?: string[];
    userId?: string[];
  };
  success?: boolean;
};


export async function registerAttendee(
  prevState: AttendeeFormState,
  formData: FormData
): Promise<AttendeeFormState> {
  const validatedFields = attendeeSchema.safeParse({
    name: formData.get('name'),
    gender: formData.get('gender'),
    age: formData.get('age'),
    area: formData.get('area'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    designation: formData.get('designation'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation Error: Please check the form fields.',
      success: false,
    };
  }

  // The revalidation might still be useful if you have server-rendered pages
  // that need to be updated after a new registration.
  revalidatePath('/');
  return {
    message: `Successfully registered ${validatedFields.data.name}.`,
    success: true,
  };
}
