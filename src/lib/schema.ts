import { z } from 'zod';
import { kuwaitAreas } from './data';

export const attendeeSchema = z.object({
  name: z.string().min(3, { message: 'Name must be at least 3 characters long.' }),
  gender: z.enum(['Male', 'Female', 'Other'], { required_error: 'Please select a gender.' }),
  age: z.coerce.number().min(1, { message: 'Age must be a positive number.' }).max(120, { message: 'Age seems unrealistic.'}),
  area: z.string().refine((value) => kuwaitAreas.includes(value), { message: 'Please select a valid area.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  phone: z.string().min(8, { message: 'Phone number must be at least 8 digits.' }).regex(/^\+?[0-9\s-()]+$/, 'Please enter a valid phone number.'),
  designation: z.string().min(2, { message: 'Designation must be at least 2 characters long.' }),
});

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
    };
    success?: boolean;
};
