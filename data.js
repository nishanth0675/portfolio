/* =====================================================
   PORTFOLIO CONTENT
   Edit this file to update your portfolio.
   No need to edit index.html, style.css or script.js.
   ===================================================== */

const portfolioData = {

  /* ================= PERSONAL INFORMATION ================= */

  personal: {
    name: "Nishanth S",

    tagline:
      "ECE Student | Data Science Specialization | Core Electronics and IoT Enthusiast",

    profileImage: "images/profile.jpg",

    college:
      "SRM Institute of Science and Technology, Tiruchirappalli, Tamil Nadu, India",

    course:
      "B.Tech in Electronics and Communication Engineering",

    specialization: "Data Science",

    year: "Second Year",

    batch: "2025-2029",

    introduction: `I am a second-year B.Tech student in Electronics and Communication Engineering, with a specialization in Data Science, at SRM Institute of Science and Technology, Tiruchirappalli (batch of 2025-2029).

My main interest is core engineering: how electronic circuits, semiconductor devices and communication systems work, and how embedded systems and IoT turn them into real products. Alongside this, I am learning to analyse and visualise data in Python, because I see data science as a natural partner to modern electronics.

I learn through coursework, certifications and hands-on practice. I use this portfolio to document that progress honestly as it happens.`,

    careerGoal:
      "To build a career in core engineering (electronics, semiconductors and communication systems) and to bring data-driven thinking to that work."
  },

  /* ================= TECHNICAL SKILLS ================= */

  skills: [

    // ADD A SKILL:
    // Copy an existing group or add a new skill
    // inside the items array of a group.

    {
      group: "Core Electronics",
      items: [
        "Digital Electronics",
        "Electronic Circuits",
        "Signal Processing",
        "Communication Systems",
        "Semiconductor Technology"
      ]
    },

    {
      group: "Engineering Technologies",
      items: [
        "Embedded Systems",
        "IoT",
        "Microcontrollers"
      ]
    },

    {
      group: "Programming",
      items: [
        "C",
        "Python",
        "MATLAB"
      ]
    },

    {
      group: "Data Science",
      items: [
        "NumPy",
        "Pandas",
        "Data Analysis",
        "Data Visualization"
      ]
    },

    {
      group: "Tools",
      items: [
        "MS Excel",
        "Oracle Cloud",
        "Git and GitHub"
      ]
    }

  ],

  /* ================= CERTIFICATES ================= */

  // Certificates are automatically sorted newest first.
  //
  // ADD A CERTIFICATE:
  // 1. Copy one complete certificate object.
  // 2. Paste it inside this array.
  // 3. Change the details.
  // 4. Add the image to images/certificates/.
  //
  // Date format: YYYY-MM-DD
  //
  // Categories:
  // Data Science
  // Python
  // IoT
  // Cloud and AI
  // Hackathon
  //
  // verifyUrl is optional. Leave "" if unavailable.

  certificates: [

    {
      title: "Data Analytics Job Simulation",
      issuer: "Deloitte (via Forage)",
      date: "2026-06-18",
      category: "Data Science",
      description:
        "Practical tasks in data analysis and forensic technology.",
      image: "images/certificates/deloitte-data-analytics.jpg",
      verifyUrl: ""
    },

    {
      title: "Data Analytics Hackathon",
      issuer: "Gradient Learnings",
      date: "2026-11-24",
      category: "Hackathon",
      description: "Certificate of Participation.",
      image: "images/certificates/gradient-hackathon.jpg",
      verifyUrl: ""
    },

    {
      title: "Introduction to Internet of Things",
      issuer: "IIT Bombay (via Coursera)",
      date: "2026-03-16",
      category: "IoT",
      description: "",
      image: "images/certificates/iit-bombay-iot.jpg",
      verifyUrl: ""
    },

    {
      title: "Introduction to IoT",
      issuer:
        "Telecom Sector Skill Council / Skill India Digital Hub (NSDC)",
      date: "2026-12-16",
      category: "IoT",
      description:
        "Duration: 2 hours 30 minutes. NSQF Level 3.",
      image: "images/certificates/skill-india-iot.jpg",
      verifyUrl: ""
    },

    {
      title: "Python for Data Science, AI and Development",
      issuer: "IBM (via Coursera)",
      date: "2026-03-11",
      category: "Python",
      description: "",
      image: "images/certificates/ibm-python.jpg",
      verifyUrl: ""
    },

    {
      title: "Basics of Python",
      issuer: "Infosys Springboard",
      date: "2026-12-21",
      category: "Python",
      description: "",
      image: "images/certificates/infosys-python.jpg",
      verifyUrl: ""
    },

    {
      title: "Oracle Cloud and AI Specialization",
      issuer: "Oracle (via Coursera)",
      date: "2026-03-15",
      category: "Cloud and AI",
      description:
        "Three courses: Introduction to Oracle Cloud Essentials, Oracle Cloud Infrastructure AI Foundations, and Oracle Cloud Infrastructure Generative AI Professional.",
      image: "images/certificates/oracle-cloud-ai.jpg",
      verifyUrl: ""
    }

  ],

  /* ================= PROJECTS ================= */

  // ADD A PROJECT:
  // Copy the example below, remove the comment markers,
  // and paste it inside the projects array.
  //
  // {
  //   title: "Your Project Title",
  //   description: "Describe your project.",
  //   tools: ["Python", "NumPy"],
  //   github: "https://github.com/your-username/your-project"
  // },
  //
  // Keep the array empty until you have a real project.

  projects: [

  ],

  /* ================= ACHIEVEMENTS ================= */

  // ADD AN ACHIEVEMENT:
  // Copy the example below and remove the comment markers.
  //
  // {
  //   title: "Achievement title",
  //   description: "Describe your achievement.",
  //   date: "YYYY-MM-DD"
  // },
  //
  // This section stays hidden while the array is empty.

  achievements: [

  ],

  /* ================= CONTACT AND LINKS ================= */

  contact: {
    email: "nishanths1812@gmail.com",

    linkedin:
      "https://www.linkedin.com/in/nishanth-s-348930374/",

    github:
      "https://github.com/nishanth0675"
  }

};