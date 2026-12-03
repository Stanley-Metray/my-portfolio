const professionalProjects = [
    {
        title: "THINKOne",
        category: "Professional · Enterprise Mobile Application",
        description: "A unified mobile application bringing Plant Maintenance, QCM and Spot Billing modules together.",
        contributions: [
            "Contributed to consolidating multiple standalone applications into one unified .NET MAUI application.",
            "Worked on SAP OData integration, Firebase push notifications, offline data handling and synchronization.",
            "Contributed to QR/payment functionality, analytics, geofencing, application navigation and data handling.",
            "Worked on pagination, performance improvements, troubleshooting and mobile releases."
        ],
        technologies: ["C#", ".NET MAUI", "SAP OData", "Firebase", "REST APIs"],
        links: [{ label: "View on Google Play", href: "https://play.google.com/store/apps/details?id=com.thinkgas.one", icon: "bi-google" }]
    },
    {
        title: "AIPM – SAP Plant Maintenance",
        category: "Professional · Enterprise Mobile Application",
        description: "An advanced SAP Plant Maintenance mobile application supporting maintenance notifications, breakdown and preventive maintenance orders, operations, components, confirmations and measuring documents.",
        contributions: [
            "Worked on SAP Plant Maintenance workflows and their mobile implementation.",
            "Contributed to SAP service integration and application functionality.",
            "Worked on data handling, offline functionality and synchronization."
        ],
        technologies: ["C#", ".NET MAUI", "SAP OData"],
        note: "AIPM is the more advanced application. Dalmia PM is a client-facing application based on AIPM functionality.",
        links: [{ label: "View Dalmia PM on Google Play", href: "https://play.google.com/store/apps/details?id=com.dalmia.aipm", icon: "bi-google" }]
    },
    {
        title: "MDOB (Delfers)",
        category: "Professional · Web Application",
        description: "An ASP.NET Core MVC web application.",
        contributions: [
            "Worked on login functionality and Microsoft Single Sign-On.",
            "Integrated external authentication APIs.",
            "Worked on JWT validation, token expiry checks, session management and secure HTTP-only cookies.",
            "Enhanced web functionality using Razor Views, JavaScript and CSS."
        ],
        technologies: ["C#", "ASP.NET Core MVC", "Razor Views", "JavaScript", "CSS"],
        links: [{ label: "Visit application", href: "https://expertlink.mdonboard.com/", icon: "bi-box-arrow-up-right" }]
    }
];

// const personalProjects = [
//     {
//         title: "Plant Maintenance Management System",
//         category: "Personal Project · Full Stack Development",
//         description: "An independent project to develop a plant maintenance backend and cross-platform mobile application.",
//         contributions: [
//             "Developing modules for plants, equipment, functional locations, work centers, materials, components and maintenance orders.",
//             "Implementing backend APIs using ASP.NET Core Web API.",
//             "Working with EF Core relationships, migrations and sequential number generation.",
//             "Developing a .NET MAUI mobile application."
//         ],
//         technologies: ["C#", "ASP.NET Core Web API", ".NET MAUI", "Entity Framework Core", "SQL"]
//     },
//     {
//         title: ".NET MCP Client & Server",
//         category: "Personal Project · AI Integration",
//         description: "A practical .NET implementation exploring communication between AI applications and external tools using the Model Context Protocol.",
//         contributions: [
//             "Built a .NET MCP server and client.",
//             "Registered custom tools for echo, current date, equipment retrieval and price calculation.",
//             "Practiced tool registration and client-server communication."
//         ],
//         technologies: ["C#", ".NET", "Model Context Protocol (MCP)"],
//         note: "Learning and personal project."
//     }
// ];

const earlierProjects = [
    { category: "BACKEND · NODE.JS", title: "E-Tracker", text: "Full-stack expense tracking with secure bcrypt and JWT authentication, password recovery, separate premium and standard experiences, Razorpay upgrades, and downloadable reports for expenses, credits, and savings.", tech: "Node.js · Express · MongoDB · Bootstrap", live: "https://etracker-nb7t.onrender.com/", repo: "https://github.com/Stanley-Metray/expense-tracker" },
    { category: "BACKEND · NODE.JS", title: "MyChat", text: "Group chat with account registration and login, group creation, admin controls for members and roles, multimedia messaging backed by Amazon S3, and MongoDB data storage.", tech: "Node.js · Express · MongoDB · Amazon S3", live: "https://my-chat-w4ur.onrender.com/", repo: "https://github.com/Stanley-Metray/my-chat" },
    { category: "BACKEND · NODE.JS", title: "OneShop", text: "E-commerce application with APIs for product and order management. Customers can browse products, manage carts, place orders, and view order history; admins can add, update, and remove products.", tech: "Node.js · Express · MongoDB", live: "https://e-commerce-1-if8h.onrender.com/", repo: "https://github.com/Stanley-Metray/e-commerce" },
    { category: "FRONTEND · REACT", title: "FoodiePlus", text: "Recipe discovery app with step-by-step instructions, food imagery, and cooking tips. Includes account features for saving favorite recipes, creating shopping lists, and sharing recipes.", tech: "React · JavaScript · Bootstrap", live: "https://foodieplus.netlify.app", repo: "https://github.com/Stanley-Metray/FoodiePlus" },
    { category: "FRONTEND · REACT", title: "MovieLore", text: "Movie information experience for film fans, bringing movie details into a clear interface that makes it easy to explore a wide range of films.", tech: "React · JavaScript · Bootstrap", live: "https://movieslore.netlify.app", repo: "https://github.com/Stanley-Metray/movielore" },
    { category: "FRONTEND · JAVASCRIPT", title: "Text Editor", text: "A browser-based writing tool with a clean interface for composing, formatting, and styling text using straightforward controls.", tech: "HTML · CSS · JavaScript", live: "https://stanley-metray.github.io/text-editor.github.io/", repo: "https://github.com/Stanley-Metray/text-editor.github.io" },
    { category: "FRONTEND · JAVASCRIPT", title: "JavaScript Music Player", text: "A simple music listening experience with track browsing and accessible play, pause, and volume controls.", tech: "HTML · CSS · JavaScript", live: "https://stanley-metray.github.io/js-music-player.github.io/", repo: "https://github.com/Stanley-Metray/js-music-player.github.io" }
];

const TechnologyList = ({ items }) => <div className="tag-row project-technology-list">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div>;

const ProjectLinks = ({ links }) => links && <div className="project-actions">{links.map(link => <a href={link.href} key={link.href} target="_blank" rel="noreferrer">{link.label} <i className={`bi ${link.icon}`} /></a>)}</div>;

const ProjectCard = ({ project, personal = false, featured = false }) => <article className={`work-project-card${personal ? " personal-project-card" : ""}${featured ? " featured-work-project" : ""}`}>
    <div className="work-project-topline"><span className="project-category">{project.category}</span><span className="project-number">{project.number}</span></div>
    <h3 className="work-project-title">{project.title}</h3>
    <p className="work-project-description">{project.description}</p>
    <div className="work-project-contributions"><h4>{personal ? "Features & work" : "My contributions"}</h4><ul>{project.contributions.map(item => <li key={item}>{item}</li>)}</ul></div>
    {project.note && <p className="project-note"><i className="bi bi-info-circle" />{project.note}</p>}
    <TechnologyList items={project.technologies} />
    <ProjectLinks links={project.links} />
</article>;

const Projects = () => <section id="projects" className="section projects-section">
    <div className="section-heading"><div><p className="eyebrow">SELECTED WORK</p><h2>Applications I've worked on</h2></div><span className="section-number">03 / 06</span></div>
    <p className="section-lede">A selection of enterprise applications and personal projects I've contributed to or developed.</p>

    <div className="project-group-heading"><div><p className="eyebrow">PROFESSIONAL EXPERIENCE</p><h3>Enterprise applications</h3></div><span>03 PROJECTS</span></div>
    <div className="work-project-grid professional-project-grid">{professionalProjects.map((project, index) => <ProjectCard project={{ ...project, number: `0${index + 1}` }} featured={index === 0} key={project.title} />)}</div>
{/* 
    <div className="project-group-heading personal-group-heading"><div><p className="eyebrow">INDEPENDENT WORK</p><h3>Personal projects</h3></div><span>LEARNING & BUILDING</span></div>
    <div className="work-project-grid personal-project-grid">{personalProjects.map((project, index) => <ProjectCard project={{ ...project, number: `0${index + 1}` }} personal key={project.title} />)}</div> */}

    <details className="previous-work" open><summary>Earlier web projects <i className="bi bi-plus-lg" /></summary><div className="previous-grid">{earlierProjects.map(item => <article className="previous-card" key={item.title}><p className="eyebrow">{item.category}</p><h3>{item.title}</h3><p>{item.text}</p><span className="project-tech">{item.tech}</span><div className="previous-links"><a href={item.live} target="_blank" rel="noreferrer">Live site <i className="bi bi-arrow-up-right" /></a><a href={item.repo} target="_blank" rel="noreferrer">GitHub <i className="bi bi-github" /></a></div></article>)}</div></details>
    <p className="project-footnote">Enterprise work describes my contributions; company and client source code is not public. Public project links may take a little time to wake on free hosting.</p>
</section>;

export default Projects;
