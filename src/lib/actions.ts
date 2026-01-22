'use server';

import { revalidatePath } from 'next/cache';
import { attendeeSchema, type AttendeeFormState } from '@/lib/schema';

export async function registerAttendee(
  prevState: AttendeeFormState,
  formData: FormData
): Promise<AttendeeFormState> {
  // This server action is no longer responsible for writing to the database.
  // The client-side form now handles Firestore submission directly.
  // We keep this structure to avoid breaking the form state management for now,
  // but the core logic has been moved.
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
