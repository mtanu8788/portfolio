/* ════════════════════════════════════════════════════════════
   Everything you see on the site lives here. Edit freely.
   Colours & fonts: top of src/styles/global.css
   Photos: public/img (faces = round avatars, photos = polaroids & photo stack,
   stickers = cut-out frames with a white sticker border)
   ════════════════════════════════════════════════════════════ */

export const profile = {
  name: 'Tanuja',
  full: 'Tanuja Mane',
  role: 'Computer Engineering Student',
  location: 'Pune, Maharashtra, India',
  email: 'tanujamane115@gmail.com',
  intro: 'Computer Engineering student with a strong foundation in Java, full-stack development, and machine learning, building practical web applications and data-driven solutions.',
  github: 'https://github.com/Tanuja-Mane',
  linkedin: 'https://www.linkedin.com/in/tanuja-mane',
  leetcode: 'https://leetcode.com/u/tanum_15/',
  resume: 'cv.pdf',
  avatar: 'img/faces/profile.jpeg',
}

// quick stats under your intro
export const heroCounts = [
  { value: 'Java', label: '& Full-Stack' },
  { value: 'React', label: '& Node.js' },
  { value: '8.79', label: 'CGPA' },
]

/* visual: 'gauge' | 'heatmap' | 'outfit' (illustrated art), or add image: 'img/...' */
export const projects = [
  {
    title: 'Smart Farming App',
    tag: 'AI · Agriculture',
    visual: 'outfit',
    images: ['img/projects/smart.png', 'img/projects/smart (2).png', 'img/projects/smart3.png'],
    text: 'Built an agricultural assistance platform for crop disease detection using a CNN trained on the PlantVillage dataset and served through a Flask ML microservice.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Flask', 'Docker', 'CI/CD'],
    link: 'https://github.com/Tanuja-Mane',
    color: '#FFE5D9',
  },
  {
    title: 'Campus Connect',
    tag: 'PHP · MySQL · Campus',
    visual: 'heatmap',
    images: ['img/projects/campus1.png', 'img/projects/campus2.png', 'img/projects/campus3.png'],
    text: 'Created a student networking and discussion platform with post, query, authentication, and session management using PHP and MySQL.',
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    link: 'https://github.com/Tanuja-Mane',
    color: '#FFD9CC',
  },
  {
    title: 'CitySphere',
    tag: 'AI · Urban Mobility',
    visual: 'gauge',
    images: ['img/projects/city1.png', 'img/projects/city2.png'],
    text: 'Built an AI-powered urban mobility platform for road-issue reporting, GPS tracking, authority mapping, and SLA management with Docker and GitHub Actions CI/CD.',
    tech: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'MySQL', 'Google Maps API', 'Docker'],
    link: 'https://github.com/Tanuja-Mane',
    color: '#FFEDE5',
  },
]

export const journey = [
  { year: '2026', title: 'Full-Stack Development', org: 'Smart Farming App & CitySphere', text: 'Built full-stack applications with React, Node.js, Express, and databases, including crop disease detection and an AI-powered urban mobility platform.', image: 'img/photos/fullstack.png', imageAlt: 'Full Stack Development banner' },
  { year: 'August 2025', title: 'Java Internship', org: 'VaultofCodes', text: 'Developed basic Java programming skills and learned object-oriented programming concepts while practicing coding and problem-solving.', image: 'img/photos/javadevelopmnt.png', imageAlt: 'Java Development banner' },
  { year: 'November 2025', title: 'SQL Virtual Intern', org: 'Elevet Lab', text: 'Practiced SQL filtering, joins, aggregation, subqueries, and database operations through a virtual internship.', image: 'img/photos/sql-internship.png', imageAlt: 'SQL Internship banner' },
  { year: 'June–July 2023', title: 'Web Development Intern', org: 'Om Sai Infotech Web Solution Pvt. Ltd. · Latur', text: 'Developed web components using HTML, CSS, JavaScript, PHP, and MySQL; contributed backend functionality and data management to a school website; implemented role-based access control for 500+ records.', image: 'img/photos/web-development.png', imageAlt: 'Modern Web Development banner' },
]

export const skills = [
  'Java', 'C/C++', 'SQL', 'JavaScript', 'HTML5', 'CSS', 'React.js', 'Next.js',
  'Node.js', 'Express.js', 'Flask', 'REST APIs', 'DSA', 'OOP', 'DBMS',
  'Operating Systems', 'Computer Networks', 'System Design', 'CI/CD', 'MySQL',
  'MongoDB', 'Git', 'GitHub', 'Docker', 'GitHub Actions', 'VS Code', 'IntelliJ IDEA',
  'Xampp', 'Thunder Client',
]

// Milestones scoreboard. brand = icon key from src/lib/brands.js
// value counts up, bar fills to value / goal
export const scoreboard = [
  { brand: 'github', label: 'B.E. CGPA', note: 'current grade point average', value: 8.79, suffix: '', goal: 10 },
  { brand: 'mongodb', label: 'Diploma', note: 'final percentage', value: 88.56, suffix: '%', goal: 100 },
  { brand: 'googlecloud', label: 'SSC', note: 'final percentage', value: '95.20', suffix: '%', goal: 100 },
  { brand: 'cisco', label: 'Scholarship', note: 'Lila Poonawalla Scholarship', value: 1, suffix: '', goal: 1 },
]
// [title, issuer, brand icon key from src/lib/brands.js]
export const certifications = [
  ['SQL Virtual Intern', 'Elevet Lab', 'mongodb'],
  ['Green Skills & AI', 'Skills4Future · Edunet Foundation & AICTE', 'github'],
  ['Machine Learning & AI', 'AWS Academy', 'oracle'],
  ['Lila Poonawalla Scholarship', 'Lila Poonawalla Foundation', 'googlecloud'],
]

