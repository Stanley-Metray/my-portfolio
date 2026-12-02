const categories = [
    {
        title: "Programming Languages",
        icon: "bi-code-slash",
        skills: ["C", "C++", "C#", "JavaScript", "HTML / HTML5", "CSS / CSS3"]
    },
    {
        title: ".NET & Backend Development",
        icon: "bi-terminal",
        skills: [".NET", "ASP.NET Core", "ASP.NET Core MVC", "ASP.NET Core Web API", "Entity Framework Core", "LINQ", "Node.js", "Express.js"]
    },
    {
        title: "Frontend Development",
        icon: "bi-window",
        skills: ["React", "Redux", "State Management", "Razor Pages", "Razor Views", "Bootstrap", "Semantic HTML", "DOM", "Responsive Design"]
    },
    {
        title: "Mobile Development",
        icon: "bi-phone",
        skills: [".NET MAUI", "Android", "iOS", "XAML"]
    },
    {
        title: "Databases & Data Access",
        icon: "bi-database",
        skills: ["SQL", "SQL Server", "MySQL", "MongoDB", "Sequelize"]
    },
    {
        title: "Cloud & DevOps",
        icon: "bi-cloud",
        skills: ["AWS", "Microsoft Azure", "Git", "GitHub", "Jenkins", "Nginx", "PM2", "Vercel", "Netlify"]
    },
    {
        title: "APIs & Integrations",
        icon: "bi-plug",
        skills: ["REST APIs", "SAP OData", "Firebase", "Firebase Cloud Messaging (FCM)", "Push Notifications", "JWT Authentication", "Microsoft Single Sign-On (SSO)", "Session Management", "Third-party API Integration", "Offline Data Handling & Synchronization", "Authentication & Authorization", "Secure HTTP-only Cookies"]
    },
    {
        title: "Tools & Other Technologies",
        icon: "bi-tools",
        skills: ["Visual Studio", "Visual Studio Code", "Postman", "GitHub Copilot", "Figma", "Wireframing & Prototyping", "Model Context Protocol (MCP) — Clients, Servers & Custom Tools", "AI Coding Agents"]
    },
    {
        title: "Engineering Practices",
        icon: "bi-gear",
        skills: ["Performance Optimization", "Data Loading Optimization", "Pagination", "Large Dataset Handling", "Troubleshooting", "Application Stability", "Backend Architecture", "System Design", "Cloud Computing"]
    }
];

const Skills = () => <section id="skills" className="section skills-section">
    <div className="section-heading"><div><p className="eyebrow">TOOLS &amp; PRACTICE</p><h2>Technical Expertise</h2></div><span className="section-number">04 / 06</span></div>
    <p className="section-lede">Technologies and tools I work with to develop mobile applications, web applications, backend services and integrated business solutions.</p>
    <div className="expertise-grid">{categories.map(category => <article className="expertise-card" key={category.title}>
        <div className="expertise-card-heading"><span className="expertise-icon"><i className={`bi ${category.icon}`} /></span><h3>{category.title}</h3></div>
        <div className="expertise-skills">{category.skills.map(skill => <span className="expertise-skill" key={skill}>{skill}</span>)}</div>
    </article>)}</div>
    <div className="learning-note"><i className="bi bi-stars" /><p><strong>Continuing to learn</strong> Backend architecture, system design, cloud computing, and practical use of AI coding agents.</p></div>
</section>;

export default Skills;
