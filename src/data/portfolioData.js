export const portfolioData = {
  personal: {
    name: "Het Bhut",
    role: "Flutter Developer",
    tagline: "Motivated Flutter Developer with hands-on internship experience in cross-platform mobile app development, Firebase, SQLite & modern tech.",
    bio: "Motivated BCA student with hands-on experience as a Flutter Developer Intern at King Technology and a strong foundation in web and mobile application development. Seeking opportunities to contribute to innovative projects while enhancing skills in Flutter, Dart, Firebase, React, and modern development technologies.",
    location: "Rajkot, Gujarat, India",
    email: "hetpatel3044@gmail.com",
    phone: "+91 7861900411",
    availability: "Open to Full-time Flutter Roles & Freelance Projects",
    avatar: "/images/proflie.png",
    resumeUrl: "/Het_Bhut_Resume.pdf",
  },
  socials: {
    github: "https://github.com/HetPatel-code1",
    linkedin: "https://linkedin.com/in/",
    twitter: "https://twitter.com/",
    instagram: "https://instagram.com/",
    email: "mailto:hetpatel3044@gmail.com"
  },
  stats: [
    { label: "Internship Experience", value: "6 Months" },
    { label: "BCA CGPA", value: "7.78" },
    { label: "GitHub Repositories", value: "9+" },
    { label: "Core Technologies", value: "10+" }
  ],
  skills: {
    mobile: [
      { name: "Flutter Framework", level: 95, icon: "Smartphone" },
      { name: "Dart Programming", level: 92, icon: "Code2" },
      { name: "State Management (Provider / GetX)", level: 88, icon: "Boxes" },
      { name: "Material 3 & Custom UI", level: 90, icon: "Palette" },
      { name: "Mobile App Workflows", level: 85, icon: "Sparkles" },
    ],
    webAndLanguages: [
      { name: "C & Python", level: 85, icon: "Terminal" },
      { name: "Java & Data Structures (DS)", level: 80, icon: "Layers" },
      { name: "JavaScript & React.js", level: 85, icon: "FileCode2" },
      { name: "HTML, CSS & Bootstrap", level: 95, icon: "Layout" },
      { name: "PHP", level: 75, icon: "Server" },
    ],
    databases: [
      { name: "MySQL", level: 90, icon: "Database" },
      { name: "SQLite / Sqflite", level: 90, icon: "HardDrive" },
      { name: "Cloud Firestore & Firebase", level: 88, icon: "Cloud" },
      { name: "MSSQL", level: 80, icon: "Table" },
    ],
    toolsAndPractices: [
      { name: "Git & GitHub", level: 90, icon: "GitBranch" },
      { name: "Android Studio & VS Code", level: 95, icon: "Code" },
      { name: "Postman API Testing", level: 85, icon: "Send" },
      { name: "Problem Solving & Teamwork", level: 92, icon: "Rocket" },
    ]
  },
  projects: [
    {
      id: 1,
      title: "Matrimony Mobile Application",
      category: "Flutter App",
      description: "Developed a responsive Matrimony application featuring user registration, user list, favorite users, and About Us section, integrated with a local SQLite database for efficient offline data management.",
      image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800",
      tags: ["Flutter", "Dart", "SQLite", "Material 3", "State Management"],
      demoUrl: "https://github.com/HetPatel-code1/Matrimony_Flutter",
      githubUrl: "https://github.com/HetPatel-code1/Matrimony_Flutter",
      featured: true,
    },
    {
      id: 2,
      title: "Text Sharing Realtime App",
      category: "Flutter App",
      description: "Built a real-time text sharing platform that allows users to transfer and access text seamlessly across devices. Integrated Firebase for instant synchronization, secure data management, and fast user communication.",
      image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?auto=format&fit=crop&q=80&w=800",
      tags: ["Flutter", "Firebase", "Dart", "Cloud Sync", "Realtime"],
      demoUrl: "https://github.com/HetPatel-code1/consulting-platform",
      githubUrl: "https://github.com/HetPatel-code1/consulting-platform",
      featured: true,
    },
    {
      id: 3,
      title: "Movie Download & Watchlist Portal",
      category: "Flutter App",
      description: "Built a responsive, modern movie interface and Flutter watchlist that prioritizes usability, instant search, movie metadata, trailers, and avoids frequent redirections.",
      image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=800",
      tags: ["Flutter", "HTML/CSS", "Bootstrap", "REST APIs", "Dart"],
      demoUrl: "https://github.com/HetPatel-code1/Movie_WatchLIst_Flutter",
      githubUrl: "https://github.com/HetPatel-code1/Movie_WatchLIst_Flutter",
      featured: true,
    },
    {
      id: 4,
      title: "Restaurant Management System",
      category: "Full Stack",
      description: "Built a full-stack Restaurant Management System using Node.js, Express, JavaScript, and MySQL with a responsive front-end in React, featuring menu management, customer orders, and secure role-based auth.",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800",
      tags: ["React", "NodeJS", "Express", "MySQL", "Full Stack"],
      demoUrl: "https://github.com/HetPatel-code1",
      githubUrl: "https://github.com/HetPatel-code1",
      featured: false,
    },
    {
      id: 5,
      title: "Interactive Quiz Platform",
      category: "Web & Mobile",
      description: "Designed an interactive quiz platform with dynamic UI elements, text animations, responsive layouts, countdown timer facility, and 3 difficulty modes (Easy, Medium, Hard).",
      image: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&q=80&w=800",
      tags: ["CSS", "JavaScript", "UI Animations", "Timers"],
      demoUrl: "https://github.com/HetPatel-code1/QuizApp",
      githubUrl: "https://github.com/HetPatel-code1/QuizApp",
      featured: false,
    }
  ],
  experience: [
    {
      role: "Flutter Developer Intern",
      company: "King Technology",
      period: "December 2025 – June 2026",
      location: "Rajkot, India",
      description: "Completed a 6-month hands-on internship as a Flutter Developer Intern. Worked on real-world mobile application development, Flutter/Dart UI implementation, project development training, practical exposure, and collaborated with the engineering team to deliver robust mobile features.",
      skills: ["Flutter", "Dart", "UI Development", "SQLite", "Firebase", "Teamwork"]
    },
    {
      role: "Freelance Flutter & Mobile Developer",
      company: "Independent Freelancer",
      period: "2025 - Present",
      location: "Rajkot / Remote",
      description: "Delivering custom Flutter cross-platform applications for clients. Implementing clean UI/UX designs, SQLite local databases, Firebase backend integrations, and REST APIs.",
      skills: ["Flutter", "Dart", "REST APIs", "Git", "Figma to Code", "Client Communication"]
    }
  ],
  education: [
    {
      degree: "Bachelor of Computer Application (BCA)",
      institution: "Darshan University, Rajkot",
      period: "2023 – 2026",
      grade: "CGPA: 7.78",
      details: "Comprehensive study of Mobile App Development (Flutter), Database Management (MySQL, SQLite), Data Structures & Algorithms, Web Technologies, and Software Engineering."
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Uma Vidhya Sankul",
      period: "Completed 2023",
      grade: "Score: 70%",
      details: "Higher secondary education with core foundations in Science and Computer fundamentals."
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Uma Vidhya Sankul",
      period: "Completed 2021",
      grade: "Score: 76%",
      details: "Secondary education with strong academic foundation in Mathematics and Science."
    }
  ]
};
