export interface Speaker {
  name: string;
  avatar: string;
  role: string;
  bio: string;
}

export interface Resource {
  title: string;
  link: string;
  type: string; // 'document' | 'video' | 'template' | 'link'
}

export interface EventUpdate {
  date: string;
  content: string;
}

export interface AppEvent {
  id: string;
  title: string;
  description: string;
  type: 'meetup' | 'competition';
  coverImage: string;
  date: string;
  duration: string;
  format: string; // 'Virtual' | 'In-person'
  city?: string; // e.g. 'Bengaluru', 'Mumbai'
  category: string; // e.g. 'AI', 'Growth', 'PM', 'UI/UX'
  audience: string; // 'Public' | 'Exclusive'
  speaker: Speaker;
  about: string;
  formatDetails?: string[];
  prereqTasks: string[];
  resources: Resource[];
  customQuestions: string[];
  updates: EventUpdate[];
  todos?: string[]; // Milestones specific to Competitions
}

export interface ProjectSubmission {
  title: string;
  description: string;
  link: string; // Github/Figma url
  submittedAt: string;
}

export interface UserRegistration {
  eventId: string;
  status: 'registered' | 'completed';
  responses: Record<string, string>; // custom question answers
  paymentStatus: 'paid' | 'pending';
  completedTasks: string[]; // for meetups / competitions
  submission?: ProjectSubmission;
}

export interface User {
  name: string;
  email: string;
  phone: string;
  role: string; // e.g. 'Product Designer', 'AI Builder'
  bio: string;
  avatar: string;
  github: string;
  linkedin: string;
  portfolio: string;
  registeredEvents: UserRegistration[];
  badges: string[];
}
