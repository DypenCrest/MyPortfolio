export const sidebarItems = [
  {
    title: "About",
    section: () =>
      document.getElementById("aboutMe").scrollIntoView({ behavior: "smooth" }),
  },
  {
    title: "Academics",
    section: () =>
      document
        .getElementById("academics")
        .scrollIntoView({ behavior: "smooth" }),
  },
  {
    title: "Projects",
    section: () =>
      document
        .getElementById("projects")
        .scrollIntoView({ behavior: "smooth" }),
  },
  {
    title: "Skills & Experience",
    section: () =>
      document
        .getElementById("SkillExperience")
        .scrollIntoView({ behavior: "smooth" }),
  },
  {
    title: "Contact",
    section: () =>
      document.getElementById("footer").scrollIntoView({ behavior: "smooth" }),
  },
];
