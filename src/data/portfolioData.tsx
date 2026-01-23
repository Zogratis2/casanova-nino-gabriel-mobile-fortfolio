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
  name: "Niño Gabriel C. Casanova",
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
    email: "https://mail.google.com/mail/u/1/#inbox",
    github: "https://github.com/Zogratis2",
    linkedin: "https://www.linkedin.com/in/niño-gabriel-casanova-a824b0389/",
    twitter: "https://x.com/Itadori200423",
    website: "https://asta.dev",
  },

  projects: [
    {
      id: "1",
      title: "Pinoy Food App",
      description:
        "A web app that showcases popular Filipino dishes with recipes, ingredients, and cooking instructions.",
      technologies: ["React ", "JavaScript", "Tailwind CSS", "CSS"],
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
      title: "Web Portfolio",
      description:
        "A web portfolio to showcase my projects and skills, built with React and Tailwind CSS.",
      technologies: ["React ", "JavaScript", "Tailwind CSS", "CSS"],
    },
  ],
} as { projects: Project[] } & PortfolioFix;
