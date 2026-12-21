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
    role: "Frontend Developer",
    tagline: "I build clean, responsive web pages with HTML, CSS and JavaScript.",
    // The three big lines at the top of the page (keep them short)
    headline: ["Clean code.", "Responsive pages.", "Pixel-perfect UI."],
    // The big sentence in About that lights up word by word as you scroll
    statement: "I turn designs into clean, responsive web pages with HTML, CSS and JavaScript.",
    // Your time zone, for the live clock in the footer
    timeZone: "Asia/Karachi",
    timeZoneLabel: "GMT+5",
    // Phrases the hero types out one after another
    typing: ["Frontend Developer", "HTML, CSS & JavaScript", "Responsive Web Design", "Figma to Code"],
    location: "Gilgit, Pakistan",
    email: "ambreenpanah@gmail.com",
    phone: "", // Hidden on purpose. To show it, type it here, e.g. "0300 1234567"
    photo: "assets/images/profile.jpg",
    github: "https://github.com/Ambreen-Sultana",
    linkedin: "", // Paste your LinkedIn profile link here when you have it
    // The PDF the "Download CV" button gives. It is made from this data
    // (phone number and references are left out on purpose). See README.
    cvFile: "assets/cv/Ambreen-Sultana-CV.pdf",
    about: [
      "I'm Ambreen Sultana, a frontend developer from Gilgit, Pakistan. I'm studying for a BS in Information Technology at Karakoram International University (2022 – 2026).",
      "I have completed frontend development training at Binary Hub and Pine Technology. There I built and styled web pages with HTML, CSS and JavaScript, learned to make websites responsive on all screen sizes, and worked on real tasks that showed me how professional web projects are handled.",
      "I have also turned a Figma design into a working, pixel-perfect web page using HTML and CSS.",
    ],
  },

  /* Small facts shown on the Home section */
  highlights: [
    { value: "2", label: "Frontend trainings completed" },
    { value: "3", label: "Certificates earned" },
    { value: "2026", label: "BS IT graduation" },
  ],

  /* ---------- Skills ---------- */
  skills: {
    // icon   = name of an icon from index.html (html, css, js, devices, git, office, code)
    //          or any short text, e.g. "R"
    // type   = small label under the name
    // usedIn = where you really used this skill (shown on the card instead of a fake %)
    technical: [
      { name: "HTML", icon: "html", type: "Markup", usedIn: ["Pine Technology", "Binary Hub", "Figma UI project"] },
      { name: "CSS", icon: "css", type: "Styling", usedIn: ["Pine Technology", "Binary Hub", "Figma UI project", "Blogsite"] },
      { name: "JavaScript", icon: "js", type: "Scripting", usedIn: ["Pine Technology", "Binary Hub", "Blogsite"] },
      { name: "Responsive Web Design", icon: "devices", type: "Layout", usedIn: ["Pine Technology"] },
      { name: "Git / GitHub", icon: "git", type: "Version control", usedIn: ["Blogsite"] },
      { name: "Microsoft Office", icon: "office", type: "Productivity", usedIn: [] },
    ],
    soft: [], // Add soft skills here, e.g. ["Teamwork", "Communication"]
  },

  /* ---------- Services ---------- */
  // icon = monitor, devices or pen (icons in index.html)
  services: [
    {
      title: "Frontend Web Development",
      icon: "monitor",
      text: "Building web pages with HTML, CSS and JavaScript.",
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
      title: "Certificate in Frontend Web Development",
      issuer: "Pine Technology",
      date: "Jul 2025",
      description: "Frontend Development Training Certificate.",
      image: "", // Add a picture of the certificate here when you have it
      file: "", // Add the certificate file path here when you have it
      verify: "",
    },
    {
      title: "Certificate in Frontend Web Development",
      issuer: "Binary Hub",
      date: "Mar 2025",
      description:
        "Completed a Frontend Development training program with practical experience in building and styling web pages using HTML, CSS and JavaScript.",
      image: "",
      file: "",
      verify: "",
    },
  ],

  /* ---------- Education ---------- */
  education: [
    {
      degree: "BS in Information Technology",
      school: "Karakoram International University",
      dates: "Aug 2022 – Jun 2026",
    },
  ],

  /* ---------- Experience ---------- */
  experience: [
    {
      role: "Frontend Developer (Training)",
      company: "Pine Technology",
      dates: "Apr 2025 – Jul 2025",
      points: [
        "Completed a 3-month frontend development training.",
        "Built simple, attractive web pages with HTML, CSS and JavaScript.",
        "Learned to make websites responsive so they work well on all screen sizes.",
      ],
    },
    {
      role: "Frontend Developer (Training)",
      company: "Binary Hub",
      dates: "Jan 2025 – Mar 2025",
      points: [
        "Built and designed web pages using HTML, CSS and JavaScript.",
        "Worked on real tasks that improved my coding skills.",
        "Learned how professional web development projects are handled.",
      ],
    },
  ],
};
