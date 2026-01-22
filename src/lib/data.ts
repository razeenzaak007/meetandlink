import type { Attendee } from '@/lib/types';

export const kuwaitAreas = [
  "Abdali", "Abdullah Al-Mubarak", "Abdullah Al-Salem", "Abu Al Hasaniya", "Abu Fatira", "Abu Halifa",
  "Adailiya", "Adan", "Ahmadi", "Airport", "Andalus", "Aqila", "Ardiya", "Ashbiliya",
  "Bayan", "Bneid Al-Qar", "Bayan", "Block 1", "Block 2", "Block 3", "Block 4", "Block 5", "Block 6", "Block 7", "Block 8", "Block 9", "Block 10", "Block 11", "Block 12", "Block 13",
  "Daiya", "Dasma", "Dasman", "Dhajeej",
  "Egaila",
  "Fahaheel", "Faiha", "Farwaniya", "Fintas", "Funaitess",
  "Granada",
  "Hadiya", "Hawalli", "Hitteen",
  "Ishbiliya",
  "Jabriya", "Jahra", "Jleeb Al-Shuyoukh",
  "Kaifan", "Khaldiya", "Khaitan", "Kiran",
  "Mahboula", "Mansouriya", "Messila", "Mishref", "Mubarak Al-Abdullah", "Mubarak Al-Kabeer", "Murgab",
  "Nahdha", "Naeem", "Naseem", "Nugra", "Nuzha",
  "Omariya", "Oyoun",
  "Qadsiya", "Qairawan", "Qibla", "Qortuba", "Qurain", "Qusor",
  "Rabia", "Rawda", "Reggai", "Rihab", "Rumaithiya",
  "Saad Al Abdullah", "Sabah Al-Ahmad", "Sabah Al-Nasser", "Sabah Al-Salem", "Sabahiya", "Salhiya", "Salwa", "Salmiya", "Shamiya", "Sharq", "Shuhada", "Shuwaikh", "Siddiq", "Sulaibikhat", "Sulaibiya", "Surra",
  "Taima",
  "Waha", "Wista",
  "Yarmouk",
  "Zahra"
];

let attendees: Attendee[] = [
  {
    id: "1",
    name: "Ahmed Al-Farsi",
    gender: "Male",
    age: 34,
    area: "Salmiya",
    email: "ahmed.alfarsi@example.com",
    phone: "+96512345678",
    designation: "Software Engineer",
    registeredAt: new Date("2024-07-20T10:00:00Z"),
  },
  {
    id: "2",
    name: "Fatima Al-Jaber",
    gender: "Female",
    age: 28,
    area: "Hawalli",
    email: "fatima.aljaber@example.com",
    phone: "+96587654321",
    designation: "Graphic Designer",
    registeredAt: new Date("2024-07-20T10:05:00Z"),
  },
  {
    id: "3",
    name: "Yousef Naser",
    gender: "Male",
    age: 42,
    area: "Kuwait City",
    email: "yousef.naser@example.com",
    phone: "+96555555555",
    designation: "Project Manager",
    registeredAt: new Date("2024-07-20T10:10:00Z"),
  },
  {
    id: "4",
    name: "Noor Abdullah",
    gender: "Female",
    age: 25,
    area: "Farwaniya",
    email: "noor.a@example.com",
    phone: "+96511223344",
    designation: "Marketing Specialist",
    registeredAt: new Date("2024-07-20T10:15:00Z"),
  },
];

// In a real app, you'd fetch this from a database.
// For this demo, we're using an in-memory array that persists for the server's lifetime.
export const getAttendees = async (): Promise<Attendee[]> => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300));
  return attendees.sort((a, b) => b.registeredAt.getTime() - a.registeredAt.getTime());
};

export const addAttendee = async (data: Omit<Attendee, 'id' | 'registeredAt'>): Promise<Attendee> => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    const newAttendee: Attendee = {
        id: (attendees.length + 1).toString(),
        ...data,
        registeredAt: new Date(),
    };
    
    attendees.unshift(newAttendee); // Add to the beginning of the array
    return newAttendee;
};
