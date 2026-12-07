/**
 * PORTFOLIO DATA CONFIGURATION
 * ----------------------------
 * Populated from Elmer V. Bacoro's resume.
 */
window.PORTFOLIO_DATA = {
  profile: {
    fullName: "Elmer Bacoro",
    handle: "bacoroelmer",
    location: "Calamba, Laguna, Philippines",
    companies: "DOLE - IIPESO | City College of Calamba",
    portraitImage: "assets/images/portrait.png",
    avatarImage: "assets/images/portrait.png",
    heartsImage: "assets/images/hearts.png",
    testimonialImage: "assets/images/testimonial.png",
    projectsStat: "2+",
    projectsSubtitle: "Completed 2+ Projects",
    initialFollowers: 36,
    experienceYears: "1y 2m",
    links: [
      { label: "bacoroelmer@gmail.com", href: "mailto:bacoroelmer@gmail.com" },
      { label: "09455703860", href: "tel:09455703860" },
      { label: "github.com/tippytaptip66", href: "https://github.com/tippytaptip66" }
    ]
  },

  headlines: [
    "Mobile Developer",
    "AI Automation Specialist",
    "Computer Science Undergraduate",
    "AR & ML Developer"
  ],

  stories: [
    {
      title: "Summary",
      body: "Computer Science undergraduate and mobile developer specializing in AI-driven automation, building Android, iOS, and cross-platform apps with Kotlin, Dart, and C#. Eager to build user-centered apps and keep growing through collaborative work."
    },
    {
      title: "PCBuildAR & On-Device AI",
      body: "Built an AR learning app that uses an on-device YOLOv8 model (ONNX, Unity Inference Engine) to identify PC hardware in real time—complete with an AR assembly room, compatibility checking, and adaptive spaced-repetition quizzes."
    },
    {
      title: "Automation & Architecture",
      body: "Experienced in integrating Object Detection and Machine Learning, automating intelligent workflows, and designing interactive interfaces with a strong foundation in state management, relational databases, mobile architecture, and backend technologies."
    },
    {
      title: "Education & Awards",
      body: "Pursuing a Bachelor of Science in Computer Science at City College of Calamba (Aug 2024 – Present). 3rd Place at DCI Hackathon 2025 (The Howl and the Brave) and Finalist at DCI Hackathon 2026 (Digital Wizards)."
    }
  ],

  experience: [
    {
      role: "Special Employment for Students",
      period: "Aug 2025 — Present",
      company: "DOLE - IIPESO · Calamba, Philippines",
      description: "Entered data into spreadsheets and databases with strong attention to accuracy and completeness. Verified source documents against system records, organized digital files for easy retrieval, and updated customer and internal records following confidentiality procedures.",
      stack: ["Data Management", "Spreadsheets", "Databases", "Verification"]
    },
    {
      role: "Virtual Assistant — Legal Document Typing",
      period: "Jan 2026 — Jun 2026",
      company: "Self Employed · Remote",
      description: "Managed client communications and scheduling to enhance productivity and organization. Developed efficient filing systems, conducted research and compiled reports, and trained new clients on utilizing digital platforms effectively.",
      stack: ["Documentation", "Filing Systems", "Research", "Client Training"]
    },
    {
      role: "B.S. in Computer Science (Undergraduate)",
      period: "Aug 2024 — Present",
      company: "City College of Calamba · Calamba, Philippines",
      description: "3rd Place — DCI Hackathon 2025 (The Howl and the Brave). Finalist — DCI Hackathon 2026 (Digital Wizards).",
      stack: ["Kotlin", "Dart", "Python", "Java", "C#", "SQL"]
    }
  ],

  skills: [
    { name: "Kotlin", years: "1y", tier: "primary", icon: "assets/images/kotlin.svg" },
    { name: "Dart", years: "1y", tier: "primary", icon: "assets/images/dart.svg" },
    { name: "Python", years: "1y", tier: "primary", icon: "assets/images/python.svg" },
    { name: "SQL", years: "1y", tier: "primary", icon: "assets/images/sql.svg" },
    { name: "C#", years: "1y", tier: "primary", icon: "assets/images/csharp.svg" },
    { name: "Java", years: "1y", tier: "primary", icon: "assets/images/java.svg" },
    { name: "Android", years: "1y", tier: "secondary", icon: "assets/images/android.svg" },
    { name: "Flutter", years: "1y", tier: "secondary", icon: "assets/images/flutter.svg" },
    { name: "Unity", years: "1y", tier: "secondary", icon: "assets/images/unity.svg" },
    { name: "ARCore", years: "1y", tier: "secondary", icon: "assets/images/arcore.svg" },
    { name: "YOLOv8", years: "1y", tier: "danger", icon: "assets/images/yolo.svg" },
    { name: "ONNX", years: "1y", tier: "danger", icon: "assets/images/onnx.svg" },
    { name: "OCR", years: "1y", tier: "danger", icon: "assets/images/ocr.svg" },
    { name: "PostgreSQL", years: "1y", tier: "secondary", icon: "assets/images/postgresql.svg" },
    { name: "MySQL", years: "1y", tier: "secondary", icon: "assets/images/mysql.svg" },
    { name: "Firebase", years: "1y", tier: "secondary", icon: "assets/images/firebase.svg" },
    { name: "GitHub", years: "1y", tier: "primary", icon: "assets/images/github.svg" }
  ],

  projects: [
    {
      title: "PCBuildAR: AR PC Assembly Trainer",
      subtitle: "On-device YOLOv8 object detection & AR PC building trainer",
      image: "assets/images/project-pcbuildar.svg",
      clientName: "Elmer Bacoro",
      clientRole: "Mobile & AR Developer",
      clientAvatar: "assets/images/portrait.png",
      description: "Deployed an on-device YOLO model (ONNX, Unity Inference Engine) that detects motherboards, GPUs, CPUs, and RAM in real time using non-maximum suppression for clean bounding boxes. Built an AR assembly room with AR Foundation where users place a life-size virtual PC case, drag, snap, and cable 3D components with real-time compatibility checking, adaptive spaced-repetition quizzes, a 3D component dictionary, and a sequence matching algorithm.",
      stack: ["Unity", "C#", "AR Foundation", "ARCore", "YOLOv8", "ONNX"]
    },
    {
      title: "Grocerapp: Grocery Sales Management System",
      subtitle: "Object-oriented Java & SQL grocery management application",
      image: "assets/images/project-grocerapp.svg",
      clientName: "Elmer Bacoro",
      clientRole: "Final Project — Advanced OOP",
      clientAvatar: "assets/images/portrait.png",
      description: "Developed a grocery management application in Java (NetBeans) as the final project for Advanced Object-Oriented Programming, applying Encapsulation, Abstraction, and Polymorphism. Designed a relational database with tables for users, transactions, and transaction items, plus user login, cart and checkout, and sales summary reporting.",
      stack: ["Java", "NetBeans", "SQL", "JDBC"]
    }
  ],

  testimonials: [
    {
      quote: "DCI Hackathon 2025 — 3rd Place (The Howl and the Brave). Recognized for building impactful, user-centered software under hackathon timelines.",
      author: "DCI Hackathon 2025",
      role: "3rd Place · The Howl and the Brave",
      avatar: "assets/images/portrait.png"
    },
    {
      quote: "DCI Hackathon 2026 — Finalist (Digital Wizards). Selected among top teams for innovative AI-driven automation and interactive mobile/AR engineering.",
      author: "DCI Hackathon 2026",
      role: "Finalist · Digital Wizards",
      avatar: "assets/images/portrait.png"
    }
  ],

  contacts: [
    {
      label: "GitHub",
      href: "https://github.com/tippytaptip66",
      icon: "assets/images/github.svg",
      bg: "#18181b"
    },
    {
      label: "Phone",
      href: "tel:09455703860",
      icon: "assets/images/telegram.svg",
      bg: "#0088cc"
    },
    {
      label: "WhatsApp",
      href: "https://wa.me/639455703860",
      icon: "assets/images/whatsapp.svg",
      bg: "#25d366"
    },
    {
      label: "Email",
      href: "mailto:bacoroelmer@gmail.com",
      icon: "assets/images/google.svg",
      bg: "#ffffff"
    }
  ]
};
