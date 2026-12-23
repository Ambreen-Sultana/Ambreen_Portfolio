/* =========================================================
   data.js — ALL of your personal information lives here.
   To update your portfolio, edit this file only.
   The website (main.js) reads this data and builds each section.

   Tips:
   - Leave a value as "" (empty) to hide it on the website.
   - Leave a list as [] (empty) to hide that whole block.
   - Keep the commas and quotes exactly as they are.
   ========================================================= */

const portfolio = {
  /* ---------- Home + About + Contact ---------- */
  profile: {
    name: "Ambreen Sultana",
    role: "Full Stack Developer",
    tagline: "BS IT graduate building clean, responsive web applications from front end to back end.",
    // The three big lines at the top of the page (keep them short)
    headline: ["Clean code.", "Full stack apps.", "Pixel-perfect UI."],
    // The big sentence in About that lights up word by word as you scroll
    statement: "I build clean, responsive web applications with HTML, CSS, JavaScript and Laravel.",
    // Your time zone, for the live clock in the footer
    timeZone: "Asia/Karachi",
    timeZoneLabel: "GMT+5",
    // Phrases the hero types out one after another
    typing: ["Full Stack Developer", "BS IT Graduate", "Laravel & JavaScript", "Responsive Web Design", "Flutter & Dart"],
    location: "Hunza, Pakistan",
    email: "ambreenpanah@gmail.com",
    phone: "", // Hidden on purpose. To show it, type it here, e.g. "0300 1234567"
    photo: "assets/images/profile.jpg",
    github: "https://github.com/Ambreen-Sultana",
    linkedin: "https://www.linkedin.com/in/ambreen-panah-648492283",
    // The PDF the "Download CV" button gives (your CV with the phone number removed on purpose).
    cvFile: "assets/cv/Ambreen-Sultana-CV.pdf",
    about: [
      "I grew up in Ghulkin, a small mountain village in Gojal, Hunza. I've always been curious about how things work, and that curiosity led me from FSc Pre-Engineering at Sky Higher Secondary School and College to a Bachelor of Information Technology at Karakoram International University in Gilgit (2022 – 2026).",
      "The moment that changed things for me came in January 2025 at Binary Hub, where I wrote my very first line of HTML. Within three months I went from a blank page to responsive, working web pages, styling and animating interfaces with CSS and JavaScript and learning to debug my own code.",
      "I wanted more, so I joined Pine Technologies as a frontend developer trainee. There I worked on real projects: turning Figma designs into clean, working pages, making sure every layout worked smoothly on mobile, tablet and desktop, fixing bugs based on feedback from senior developers, and using Git and GitHub to work as part of a team.",
      "In the winter of 2026 I went back home to Ghulkin and taught Computer Science at DJ Middle School for three months during a winter camp. Explaining code to young students made me understand it better myself, and reminded me that technology can open doors, even in a small village.",
      "After the winter camp I stepped into the back end. With GIZ and the British Council I spent six months on full stack web development, learning to build complete applications with Laravel, PHP and MySQL using the MVC pattern. My Blogsite project came from this: a full Laravel blog with categories, author profiles, login and registration, and an admin dashboard.",
      "Then, as a Full Stack Developer at Sciphersol in Gilgit, I worked on both front-end and back-end tasks for real web applications. That is where I built HireBoard, an AI job board with an applicant tracking system and a drag-and-drop recruiter pipeline, my biggest project so far.",
      "I keep learning beyond work too, building mobile apps with Flutter and Dart and earning the Claude Code 101 badge from Claude Academy. Today I am a BS IT graduate who enjoys building things and solving problems. I speak English, Urdu and Wakhi, and I am looking for an IT role where I can keep growing and build things that make a difference.",
    ],
  },

  /* Small facts shown on the Home section */
  highlights: [
    { value: "5", label: "Roles & trainings" },
    { value: "3", label: "Certificates earned" },
    { value: "2026", label: "BS IT graduate" },
  ],

  /* ---------- Skills ---------- */
  skills: {
    // icon   = name of an icon from index.html (html, css, js, devices, git, office, code)
    //          or any short text, e.g. "R"
    // type   = small label under the name
    // usedIn = where you really used this skill (shown on the card instead of a fake %)
    technical: [
      { name: "HTML", icon: "html", type: "Markup", usedIn: ["Pine Technologies", "Binary Hub", "Figma UI project"] },
      { name: "CSS", icon: "css", type: "Styling", usedIn: ["Pine Technologies", "Binary Hub", "Figma UI project", "Blogsite", "HireBoard"] },
      { name: "JavaScript", icon: "js", type: "Programming language", usedIn: ["Pine Technologies", "Binary Hub", "Blogsite", "HireBoard"] },
      { name: "Python", icon: "Py", type: "Programming language", usedIn: [] },
      { name: "SQL", icon: "SQL", type: "Programming language", usedIn: [] },
      { name: "C++", icon: "C++", type: "Programming language", usedIn: [] },
      { name: "Laravel (PHP)", icon: "L", type: "Framework", usedIn: ["Blogsite", "HireBoard"] },
      { name: "Frontend Development", icon: "monitor", type: "Web development", usedIn: ["Sciphersol", "GIZ / British Council", "Pine Technologies", "Binary Hub"] },
      { name: "Backend Development", icon: "code", type: "Web development", usedIn: ["Sciphersol", "GIZ / British Council", "Blogsite", "HireBoard"] },
      { name: "MVC Architecture", icon: "MVC", type: "Web development", usedIn: ["Blogsite", "HireBoard"] },
      { name: "Responsive Web Design", icon: "devices", type: "Layout", usedIn: ["Pine Technologies", "Binary Hub"] },
      { name: "Git / GitHub", icon: "git", type: "Version control", usedIn: ["Pine Technologies", "Blogsite", "HireBoard"] },
      { name: "Figma", icon: "pen", type: "Design", usedIn: ["Pine Technologies", "Figma UI project"] },
      { name: "MySQL", icon: "DB", type: "Database", usedIn: ["HireBoard"] },
      { name: "Flutter", icon: "Fl", type: "Mobile app development", usedIn: [] },
      { name: "Dart", icon: "D", type: "Mobile app development", usedIn: [] },
    ],
    soft: [], // Add soft skills here, e.g. ["Teamwork", "Communication"]
  },

  /* ---------- Services ---------- */
  // icon = monitor, devices or pen (icons in index.html)
  services: [
    {
      title: "Full Stack Web Development",
      icon: "monitor",
      text: "Building web applications with HTML, CSS and JavaScript on the front end and Laravel and MySQL on the back end.",
    },
    {
      title: "Responsive Web Design",
      icon: "devices",
      text: "Making websites look and work well on phones, tablets and desktops.",
    },
    {
      title: "Figma to HTML & CSS",
      icon: "pen",
      text: "Turning a Figma design into a clean, pixel-perfect working web page.",
    },
  ],

  /* ---------- Projects ---------- */
  // category = the filter button this project appears under (buttons are made automatically)
  // image    = the main screenshot (big card)
  // gallery  = more screenshots, shown in the case-study pop-up
  //            { src: "path", caption: "text", mobile: true } (mobile = phone-sized screenshot)
  projects: [
    {
      title: "Figma UI Implementation",
      category: "HTML & CSS",
      description:
        "I was given a Figma design and converted it into a real working web page. I built the layout with HTML and styled it with CSS to match the design exactly, focusing on a clean, attractive and pixel-perfect result.",
      tags: ["HTML", "CSS", "Figma"],
      image: "", // e.g. "assets/images/projects/figma-ui.png"
      github: "",
      live: "",
    },
    {
      title: "Blogsite",
      category: "Laravel",
      description:
        "A blog website built with Laravel. It has a home page, categories, an authors list with author profiles, article pages, about and contact pages, login and registration, an admin dashboard and author registration.",
      tags: ["Laravel", "PHP", "Blade", "CSS", "JavaScript"],
      image: "assets/images/projects/bloghub-blogs.webp",
      gallery: [
        { src: "assets/images/projects/bloghub-blogs.webp", caption: "Blog home page" },
        { src: "assets/images/projects/bloghub-categories.webp", caption: "Categories" },
        { src: "assets/images/projects/bloghub-authors.webp", caption: "Authors list" },
        { src: "assets/images/projects/bloghub-login.webp", caption: "Login" },
        { src: "assets/images/projects/bloghub-blogs-mobile.webp", caption: "On a phone", mobile: true },
      ],
      github: "https://github.com/Ambreen-Sultana/blogsite",
      live: "",
    },
    {
      title: "HireBoard",
      category: "Laravel",
      description:
        "An AI job board with an applicant tracking system, built during my Sciphersol × KIU internship. Candidates upload their CV once, get an AI match score from 0 to 100 with strengths and gaps for every role, apply in a minute and track their applications. Recruiters post jobs, move applicants through a drag-and-drop pipeline, schedule interviews and read analytics, and admins approve companies and manage users.",
      tags: ["Laravel", "PHP", "MySQL", "Blade", "JavaScript", "AI"],
      image: "assets/images/projects/hireboard-landing.webp",
      gallery: [
        { src: "assets/images/projects/hireboard-landing.webp", caption: "Landing page" },
        { src: "assets/images/projects/hireboard-jobs.webp", caption: "Jobs ranked by AI match score" },
        { src: "assets/images/projects/hireboard-pipeline.webp", caption: "Recruiter pipeline" },
        { src: "assets/images/projects/hireboard-dashboard.webp", caption: "Recruiter dashboard" },
        { src: "assets/images/projects/hireboard-mobile.webp", caption: "On a phone", mobile: true },
      ],
      github: "https://github.com/Ambreen-Sultana/hireboard",
      live: "", // Paste the live HireBoard link here
    },
  ],

  /* ---------- Certifications ---------- */
  // image = picture shown on the card (click it to see it bigger)
  // file  = the original certificate file (PDF or image)
  certifications: [
    {
      title: "Claude Code 101",
      issuer: "Claude Academy",
      date: "Dec 2026",
      description: "Course completion badge.",
      image: "assets/certificates/claude-code-101.webp",
      file: "assets/certificates/claude-code-101.pdf",
      verify: "https://academy.claude.com/verify/ffe94815ee5c2748d55995a28a5383f1",
    },
    {
      title: "Web Development",
      issuer: "Pine Technologies",
      date: "Jun 2025",
      description: "Certificate of Completion from the Pine Technologies Skill Development Program. Completed web development training at the Zulfiqarabad, Gilgit training center (April – June 2025), building responsive web pages with HTML, CSS and JavaScript.",
      image: "assets/certificates/pine-technologies.webp",
      file: "assets/certificates/pine-technologies.pdf",
      verify: "",
    },
    {
      title: "Web Developer",
      issuer: "Binary Hub",
      date: "Aug 2025",
      description: "Certificate of Achievement for successfully completing a 3-month web developer course (20 May – 20 Aug 2025), with hands-on training in building and styling web pages using HTML, CSS and JavaScript.",
      image: "assets/certificates/binary-hub.webp",
      file: "assets/certificates/binary-hub.pdf",
      verify: "",
    },
  ],

  /* ---------- Education ---------- */
  education: [
    {
      degree: "Bachelor of Information Technology",
      school: "Karakoram International University, Gilgit",
      dates: "2022 – 2026",
      points: ["GPA: 3.18 / 4.0"],
    },
    {
      degree: "FSc Pre-Engineering",
      school: "Sky Higher Secondary School and College, Hunza",
      dates: "2019 – 2021",
      points: ["Percentage: 66%"],
    },
  ],

  /* ---------- Experience ---------- */
  experience: [
    {
      role: "Full Stack Developer",
      company: "Sciphersol, Gilgit",
      dates: "Nov 2026 – Dec 2026",
      points: ["Worked on front-end and back-end tasks for web applications."],
    },
    {
      role: "Full Stack Web Development",
      company: "GIZ / British Council",
      dates: "May 2026 – Oct 2026",
      points: ["Worked in full stack web development."],
    },
    {
      role: "Computer Science Teacher (Winter Camp)",
      company: "DJ Middle School, Ghulkin Gojal, Hunza",
      dates: "Dec 2025 – Feb 2026",
      points: ["Taught Computer Science for 3 months."],
    },
    {
      role: "Frontend Developer",
      company: "Pine Technologies",
      dates: "Apr 2025 – Jun 2025",
      points: [
        "Completed a 3-month frontend development traineeship, building real projects with HTML, CSS and JavaScript.",
        "Created responsive web pages that work smoothly on mobile, tablet and desktop.",
        "Converted Figma designs into clean, working web pages.",
        "Fixed bugs and improved code quality based on feedback from senior developers.",
        "Used Git and GitHub for version control and teamwork.",
      ],
    },
    {
      role: "Frontend Developer Trainee",
      company: "Binary Hub",
      dates: "Jan 2025 – Mar 2025",
      points: [
        "Went from writing my first line of HTML to delivering responsive, working web pages through hands-on training.",
        "Styled and animated interfaces with CSS and JavaScript, focusing on clean layouts and easy navigation.",
        "Grew quickly by debugging my own code, applying mentor feedback, and learning how real projects are built.",
      ],
    },
  ],
};
