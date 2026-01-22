'use server';

import { revalidatePath } from 'next/cache';
import { addAttendee } from '@/lib/data';
import { attendeeSchema, type AttendeeFormState } from '@/lib/schema';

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

  try {
    await addAttendee(validatedFields.data);
  } catch (e) {
    return {
      message: 'Database Error: Failed to register attendee.',
      success: false,
    };
  }

  revalidatePath('/');
  return {
    message: `Successfully registered ${validatedFields.data.name}.`,
    success: true,
  };
}
