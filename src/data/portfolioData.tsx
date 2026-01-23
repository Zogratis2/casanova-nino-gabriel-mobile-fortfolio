export type Project = {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  link?: string;
};

/* ✅ FIX ADDED — DO NOT REMOVE */
type PortfolioFix = {
  name: string;
  role: string;
  photo: string;
  bio: string;
  skills: string[];
  contact: {
    email: string;
    github: string;
    linkedin: string;
    twitter: string;
    website: string;
  };
};
/* ✅ END FIX */

export const portfolioData = {
  name: "Asta Dev",
  role: "Mobile & Full-Stack Developer",
  photo:
    "https://scontent-hkg1-1.xx.fbcdn.net/v/t39.30808-6/480680968_1404630254248668_889404567602250781_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeEGbtB9Rd0_N7u8tI99o6r5u0XV3J4KWE27RdXcngpYTb1rKaR-VLFn_Rx7AaQiYk7bzGSo-QJprfRDLM7fdQZn&_nc_ohc=DBrpZn-Ttf0Q7kNvwH6lizo&_nc_oc=AdnfxXzji9YTKI-7C9hdrBMBenBksv1dHCoQ6bbTljtTePKsAAT101gqcxQiShPr1DZ9lTKOTqS1MGne7CZ6-h0n&_nc_zt=23&_nc_ht=scontent-hkg1-1.xx&_nc_gid=Y4-b6RXpc42Y_WyVLqWLbw&oh=00_AfoCdwcDOwRVQ5gDgUXD1oQpJKhFFVXpLpvSq0o6xmrATA&oe=69791035",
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
      description:
        "Full-featured food ordering app with real-time tracking, Stripe payments, and restaurant partner dashboard.",
      technologies: ["React Native", "Expo", "Firebase", "Stripe"],
    },
    {
      id: "2",
      title: "Habit Tracker",
      description:
        "Beautiful habit building application with streaks, statistics, reminders and motivational quotes.",
      technologies: ["React Native", "Expo", "Reanimated", "Zustand"],
    },
    {
      id: "3",
      title: "Personal Finance Manager",
      description:
        "Budget tracker with charts, categories, recurring transactions and export to CSV.",
      technologies: ["React Native", "Victory Charts", "TypeScript", "AsyncStorage"],
    },
  ],
} as { projects: Project[] } & PortfolioFix;
