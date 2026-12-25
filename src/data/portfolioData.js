export const profile = {
  name: "Sohel Rana",
  title: "Junior Web Developer",
  intro:
    "I build web applications with Python, Django and JavaScript. I'm a Computer Science diploma student from Lalmonirhat who likes turning everyday problems into tools that work.",
  email: "pysohelrana411@gmail.com",
  phone: "+8801812866074",
  location: "Dhaka, Bangladesh",
  github: "https://github.com/sohel-rana411",
  linkedin: "https://linkedin.com/in/sohelrana21",
  facebook: "https://www.facebook.com/sohelrana21007", // TODO: add your Facebook profile link
  photo: "/profile.jpg", // TODO: replace with your photo, e.g. /profile.jpg
  cv: "/Sohel Rana Resume.pdf",
  // Get a free access key at https://web3forms.com (enter your email) and paste it here.
  web3formsKey: "2b670132-411d-4627-aee7-5abe7108d57f",
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const education = [
  {
    degree: "Diploma in Engineering (Computer Science and Technology)",
    place: "Rangpur Polytechnic Institute, Rangpur",
    detail: "Expected 2027 · CGPA 3.46 / 4.00",
  },
  {
    degree: "Secondary School Certificate (Technical, Mechanical)",
    place: "Patgram Taroknat (TN) High School",
    detail: "2022 · GPA 5.00 / 5.00",
  },
];

export const careerGoal =
  "I want to work as a Junior Web Developer in a team where I can use Python, Django, JavaScript and SQL to build modern, user-friendly applications, and keep growing my problem-solving skills.";

export const skills = [
  { name: "HTML5", icon: "html5.svg", level: 90 },
  { name: "CSS3", icon: "css3.svg", level: 85 },
  { name: "JavaScript", icon: "javascript.svg", level: 75 },
  { name: "Python", icon: "python.svg", level: 85 },
  { name: "Django", icon: "django.svg", level: 80 },
  { name: "DRF", icon: "DRF_logo.svg", level: 80 },
  { name: "MySQL", icon: "mysql.svg", level: 75 },
  { name: "PostgreSQL", icon: "postgresql.svg", level: 70 },
  { name: "Git & GitHub", icon: "git.svg", level: 80 },
  { name: "React.js", icon: "react.svg", level: 50, learning: true },
];

// Replace the demo/github links with your real URLs.
export const projects = [

  {
    id: 1,
    title: "Swadghar Website",
    category: "E-commerce",
    description: "Online store with product listing, cart and checkout.",
    image: "/projects/Swadghar.png",
    tech: ["Pyhton", "Django", "DRF", "React", "CSS", "PostgreSQL"],
    demo: "https://my-swadghar.vercel.app/",
    github: "https://github.com/sohel-rana411/Restaurant-Management-System",
  }
];

export const services = [
  { title: "Web Development", icon: "django.svg", points: ["Django web applications", "Responsive layouts", "Clean, readable code"] },
  { title: "Frontend Development", icon: "javascript.svg", points: ["HTML5, CSS3 and JavaScript", "Mobile-friendly design", "React (currently learning)"] },
  { title: "Backend Development", icon: "python.svg", points: ["Python and Django", "Database-driven apps", "Organised project structure"] },
  { title: "Database Work", icon: "mysql.svg", points: ["MySQL", "PostgreSQL", "Storing and managing data"] },
];
