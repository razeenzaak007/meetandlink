import type { Timestamp } from 'firebase/firestore';

export type Attendee = {
  id: string;
  name: string;
  gender: 'Male' | 'Female' | 'Other';
  age: number;
  area: string;
  email: string;
  phone: string;
  designation: string;
  registeredAt: Date | Timestamp;
  userId: string;
};
