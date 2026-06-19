import React, { createContext, useContext, useState, useEffect } from 'react';
import type { AppEvent, User, UserRegistration, ProjectSubmission, Resource, EventUpdate } from '../types';

interface AppContextType {
  events: AppEvent[];
  user: User | null;
  login: (name: string, email: string, phone: string) => void;
  logout: () => void;
  registerForEvent: (eventId: string, responses: Record<string, string>, paymentStatus: 'paid' | 'pending') => void;
  addEvent: (event: Omit<AppEvent, 'id' | 'updates' | 'resources' | 'prereqTasks'>) => void;
  addUpdateToEvent: (eventId: string, content: string) => void;
  addTaskToEvent: (eventId: string, task: string) => void;
  addResourceToEvent: (eventId: string, resource: Resource) => void;
  toggleTaskCompletion: (eventId: string, task: string) => void;
  submitProject: (eventId: string, submission: { title: string; description: string; link: string }) => void;
  updateProfile: (github: string, linkedin: string, portfolio: string, bio: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const INITIAL_EVENTS: AppEvent[] = [
  {
    id: 'claude-101',
    title: 'Claude 101: Ship your portfolio site in 1 hour',
    description: 'Learn how to build and deploy a modern portfolio website using Claude Code, Cursor, and Vite in a hands-on session.',
    type: 'meetup',
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    date: 'Friday, June 19, 07:00 PM IST',
    duration: '1hr 30min',
    format: 'Virtual',
    city: 'Bengaluru',
    category: 'AI',
    audience: 'Public',
    speaker: {
      name: 'Pratik Renuse',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      role: 'Founding Team Member, Growth Lead',
      bio: 'Pratik leads product growth strategy and developer community initiatives. Previously engineered scaling solutions at Bueno.'
    },
    about: 'This is a hands-on build-along session to get started with Claude and building using AI. We will set up Claude, build and ship your portfolio site based on your taste. By the end of the session, you will have a deployed portfolio site, a GitHub repo, and the foundation to keep building with Claude.',
    formatDetails: [
      '50 mins: Setup + build',
      '15 mins: Build showcase',
      '15 mins: Q&A & career paths'
    ],
    prereqTasks: [
      'Install Cursor IDE on your computer',
      'Set up a GitHub Account',
      'Acquire a free trial API key for Anthropic Claude'
    ],
    resources: [
      { title: 'Introductory Slide Deck', link: 'https://slideshare.net', type: 'document' },
      { title: 'Portfolio Starter Figma File', link: 'https://figma.com', type: 'template' }
    ],
    customQuestions: [
      'What is your current technical background (student/developer/designer)?',
      'Have you ever used coding assistant agents before?'
    ],
    updates: [
      { date: 'June 15', content: 'We have uploaded the preparatory Figma starter files for your layout customisation.' },
      { date: 'June 16', content: 'Zoom webinar link dispatched to registered emails! Get ready.' }
    ]
  },
  {
    id: 'ai-generalist',
    title: 'The 10x AI Generalist Playbook + AEO Scorecard Build',
    description: 'Master the methods top product managers and builders use to configure custom LLM workflows and automate business metrics.',
    type: 'meetup',
    coverImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    date: 'Wednesday, June 24, 06:30 PM IST',
    duration: '2 hours',
    format: 'Virtual',
    city: 'Mumbai',
    category: 'AI',
    audience: 'Public',
    speaker: {
      name: 'Dhaval Chokshi',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      role: 'Head of AI Transformation',
      bio: 'Dhaval runs AI integrations at Opella, training team members to deploy custom agents that scale internal productivity.'
    },
    about: 'Discover how non-technical operators and leaders build functional AI automation engines. Learn how to map API schemas, connect models with n8n, and measure LLM accuracy.',
    prereqTasks: [
      'Create a free account on Make.com or n8n cloud',
      'Review basic OpenAI API documentation'
    ],
    resources: [],
    customQuestions: [
      'Which AI tools do you use regularly in your daily work workflow?',
      'What is the primary automation you want to build?'
    ],
    updates: []
  },
  {
    id: 'pm-sprint',
    title: 'Product Management Sprint: Re-imagining Ed-Tech',
    description: 'A 48-hour team-based competition to research, wireframe, and pitch a product redesign for the future of virtual classrooms.',
    type: 'competition',
    coverImage: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80',
    date: 'June 26 - June 28',
    duration: '3 Days',
    format: 'Virtual',
    city: 'Bengaluru',
    category: 'PM',
    audience: 'Public',
    speaker: {
      name: 'Apurva Rao',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
      role: 'Memberships Lead',
      bio: 'Apurva filters and evaluates ambitious builders joining the GrowthX community. Ex-edtech founder.'
    },
    about: 'In this sprint, you will work in teams of 1 to 4 to design product interventions that tackle student drops in online cohorts. You will submit user research validation, interactive wireframe links, and a 10-slide pitch deck.',
    prereqTasks: [],
    resources: [
      { title: 'User Persona Template Sheet', link: 'https://docs.google.com/spreadsheets', type: 'template' },
      { title: 'Judging Rubric Document', link: 'https://notion.so', type: 'document' }
    ],
    customQuestions: [
      'Briefly describe a product management problem you solved recently.',
      'Will you be competing solo or do you have a team already formed?'
    ],
    updates: [
      { date: 'June 16', content: 'Sprint brief finalized. Registrations closing in 4 days.' }
    ],
    todos: [
      'Milestone 1: User Research & Problem Identification',
      'Milestone 2: High-level Solution Concept & User Flows',
      'Milestone 3: Low-fidelity Figma Wireframe links',
      'Milestone 4: Product Pitch Slide Deck & Video Pitch Link'
    ]
  },
  {
    id: 'ui-ux-design-sprint',
    title: 'UI/UX Sprint: Neo-Banking Mobile Interface',
    description: 'Redesign the savings experience for Gen-Z users. Focus on high-fidelity visual design, micro-interactions, and visual layouts.',
    type: 'competition',
    coverImage: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&q=80',
    date: 'July 03 - July 05',
    duration: '3 Days',
    format: 'Virtual',
    city: 'New Delhi',
    category: 'UI/UX',
    audience: 'Public',
    speaker: {
      name: 'Apurva Rao',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
      role: 'Memberships Lead',
      bio: 'Apurva filters and evaluates ambitious builders joining the GrowthX community. Ex-edtech founder.'
    },
    about: 'Create an engaging, gamified interface for Gen-Z saving habits. Focus on visuals: glassmorphic cards, gradients, neat button highlights, and smooth transaction flows.',
    prereqTasks: [],
    resources: [
      { title: 'Figma UI Starter Kit Assets', link: 'https://figma.com', type: 'template' }
    ],
    customQuestions: [
      'Link your Behance / Dribbble / Personal Portfolio website.',
      'Which design software do you prefer to build prototypes (Figma/Adobe XD/Sketch)?'
    ],
    updates: [],
    todos: [
      'Milestone 1: Visual Style Guide & Design tokens',
      'Milestone 2: High-fidelity Screen mockups (3 core screens)',
      'Milestone 3: Interactive Interactive Prototyping Link'
    ]
  }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [events, setEvents] = useState<AppEvent[]>(() => {
    const saved = localStorage.getItem('proto2_events');
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('proto2_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem('proto2_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('proto2_user', JSON.stringify(user));
  }, [user]);

  const login = (name: string, email: string, phone: string) => {
    setUser({
      name,
      email,
      phone,
      role: 'Aspiring Product Specialist',
      bio: 'Enthusiastic builder learning new skills, networking with peers, and building a professional portfolio.',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      github: '',
      linkedin: '',
      portfolio: '',
      registeredEvents: [],
      badges: ['New Member 🌟']
    });
  };

  const logout = () => {
    setUser(null);
  };

  const registerForEvent = (eventId: string, responses: Record<string, string>, paymentStatus: 'paid' | 'pending') => {
    if (!user) return;

    // Check if already registered
    if (user.registeredEvents.some(r => r.eventId === eventId)) return;

    const newRegistration: UserRegistration = {
      eventId,
      status: 'registered',
      responses,
      paymentStatus,
      completedTasks: []
    };

    const updatedUser = {
      ...user,
      registeredEvents: [...user.registeredEvents, newRegistration],
      // Add a badge on first registration
      badges: user.registeredEvents.length === 0 
        ? [...user.badges, 'First Step Taken 🚀'] 
        : user.badges
    };

    setUser(updatedUser);
  };

  const addEvent = (eventData: Omit<AppEvent, 'id' | 'updates' | 'resources' | 'prereqTasks'>) => {
    const newEvent: AppEvent = {
      ...eventData,
      id: eventData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      updates: [],
      resources: [],
      prereqTasks: []
    };
    setEvents(prev => [newEvent, ...prev]);
  };

  const addUpdateToEvent = (eventId: string, content: string) => {
    setEvents(prev => prev.map(evt => {
      if (evt.id === eventId) {
        const newUpdate: EventUpdate = {
          date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' }),
          content
        };
        return {
          ...evt,
          updates: [newUpdate, ...evt.updates]
        };
      }
      return evt;
    }));
  };

  const addTaskToEvent = (eventId: string, task: string) => {
    setEvents(prev => prev.map(evt => {
      if (evt.id === eventId) {
        return {
          ...evt,
          prereqTasks: [...evt.prereqTasks, task]
        };
      }
      return evt;
    }));
  };

  const addResourceToEvent = (eventId: string, resource: Resource) => {
    setEvents(prev => prev.map(evt => {
      if (evt.id === eventId) {
        return {
          ...evt,
          resources: [...evt.resources, resource]
        };
      }
      return evt;
    }));
  };

  const toggleTaskCompletion = (eventId: string, taskName: string) => {
    if (!user) return;

    const updatedRegistrations = user.registeredEvents.map(reg => {
      if (reg.eventId === eventId) {
        const isCompleted = reg.completedTasks.includes(taskName);
        const completedTasks = isCompleted
          ? reg.completedTasks.filter(t => t !== taskName)
          : [...reg.completedTasks, taskName];
        return {
          ...reg,
          completedTasks
        };
      }
      return reg;
    });

    // Check if we should award a completion badge
    let badges = [...user.badges];
    const reg = updatedRegistrations.find(r => r.eventId === eventId);
    const targetEvent = events.find(e => e.id === eventId);
    if (reg && targetEvent) {
      const totalTasks = targetEvent.type === 'meetup' ? targetEvent.prereqTasks.length : targetEvent.todos?.length || 0;
      const badgeName = `Mastered: ${targetEvent.title.split(':')[0]} 🏆`;
      if (reg.completedTasks.length === totalTasks && totalTasks > 0 && !badges.includes(badgeName)) {
        badges.push(badgeName);
      }
    }

    setUser({
      ...user,
      registeredEvents: updatedRegistrations,
      badges
    });
  };

  const submitProject = (eventId: string, submission: { title: string; description: string; link: string }) => {
    if (!user) return;

    const projectSub: ProjectSubmission = {
      ...submission,
      submittedAt: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    };

    const updatedRegistrations = user.registeredEvents.map(reg => {
      if (reg.eventId === eventId) {
        return {
          ...reg,
          submission: projectSub
        };
      }
      return reg;
    });

    setUser({
      ...user,
      registeredEvents: updatedRegistrations,
      badges: user.badges.includes('Builder Badge 🔨') 
        ? user.badges 
        : [...user.badges, 'Builder Badge 🔨']
    });
  };

  const updateProfile = (github: string, linkedin: string, portfolio: string, bio: string) => {
    if (!user) return;
    setUser({
      ...user,
      github,
      linkedin,
      portfolio,
      bio
    });
  };

  return (
    <AppContext.Provider value={{
      events,
      user,
      login,
      logout,
      registerForEvent,
      addEvent,
      addUpdateToEvent,
      addTaskToEvent,
      addResourceToEvent,
      toggleTaskCompletion,
      submitProject,
      updateProfile
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
