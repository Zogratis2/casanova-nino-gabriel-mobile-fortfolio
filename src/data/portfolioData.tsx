export type Project = {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  link?: string;
};

export const portfolioData = {
  name: "Asta Dev",
  role: "Mobile & Full-Stack Developer",
  photo: require('../../assets/images/profile.jpg'), // ← change this
  bio: "Passionate about building beautiful, performant mobile apps with React Native & Expo. Also love Node.js, TypeScript, design systems and turning coffee into code.",
  
  skills: [
    "React Native", "Expo", "TypeScript",
    "React", "Next.js",
    "Node.js", "Express",
    "Firebase", "Supabase",
    "Redux / Zustand", "React Query",
    "Tailwind CSS", "NativeWind",
  ],

  contact: {
    email: "asta@example.com",
    github: "https://github.com/asta-dev",
    linkedin: "https://linkedin.com/in/asta-dev",
    twitter: "https://x.com/asta_codes",
    website: "https://asta.dev",
  },

  projects: [
    {
      id: "1",
      title: "Food Delivery App",
      description: "Full-featured food ordering app with real-time tracking, Stripe payments, and restaurant partner dashboard.",
      technologies: ["React Native", "Expo", "Firebase", "Stripe"],
    },
    {
      id: "2",
      title: "Habit Tracker",
      description: "Beautiful habit building application with streaks, statistics, reminders and motivational quotes.",
      technologies: ["React Native", "Expo", "Reanimated", "Zustand"],
    },
    {
      id: "3",
      title: "Personal Finance Manager",
      description: "Budget tracker with charts, categories, recurring transactions and export to CSV.",
      technologies: ["React Native", "Victory Charts", "TypeScript", "AsyncStorage"],
    },
  ] satisfies Project[],
};