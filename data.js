// Edit this file only to update your links, skills and projects.
const DATA = {
  // Leave "" until you have the link. Empty links are hidden.
  links: { github: "", linkedin: "", instagram: "" },
  cv: "",            // put your file in assets/ then write "assets/cv.pdf"
  formEndpoint: "",  // Formspree URL, e.g. "https://formspree.io/f/xxxx". Empty = opens the visitor's email app

  // level: a number 0-100 shows a progress bar. null hides it.
  skills: [
    { name: "HTML", group: "Web", level: null },
    { name: "CSS", group: "Web", level: null },
    { name: "JavaScript", group: "Web", level: null },
    { name: "Java", group: "Programming", level: null },
    { name: "Python", group: "Programming", level: null },
    { name: "SQL", group: "Database", level: null },
    { name: "Git and GitHub", group: "Tools", level: null },
    { name: "Object-Oriented Programming", group: "Concepts", level: null }
  ],

  // type: "web" and/or "system" (used by the filter buttons)
 projects: [
    { title: "Personal Portfolio Website", type: ["web"], image: "https://cdn.jsdelivr.net/gh/sudhagaransudharshan-cyber/sudharshans@main/myportfolio.png",
      text: "This website: a responsive one-page portfolio with animations and project filtering.",
      tags: ["HTML", "CSS", "JavaScript"], github: "" },
    { title: "UNIDOCS", type: ["web", "system"], image: "https://cdn.jsdelivr.net/gh/sudhagaransudharshan-cyber/sudharshans@main/unidoc.png",
      text: "A University Document Management System, my final project.",
      tags: [], github: "" },
    { title: "Online Food Ordering System", type: ["system"], image: "https://cdn.jsdelivr.net/gh/sudhagaransudharshan-cyber/sudharshans@main/foodiepoint.png",
      text: "An application for browsing a menu and placing food orders.",
      tags: [], github: "" },
    { title: "Login and Dashboard Application", type: ["system"], image: "https://cdn.jsdelivr.net/gh/sudhagaransudharshan-cyber/sudharshans@main/dashboard.jpeg",
      text: "An application with user sign-in and a dashboard view.",
      tags: [], github: "" }
  ],

  // Certificates. The section stays hidden while this list is empty.
  // Copy the example below, remove the // marks and change the values.
  certificates: [
    // { title: "Certificate name", issuer: "Who gave it", year: "Year",
    //   image: "assets/certificates/cert1.jpg", file: "assets/certificates/cert1.pdf" },
  ]
};
