const groups = [
    { icon: "bi-terminal", title: "Application development", skills: ["C#", ".NET", ".NET MAUI", "ASP.NET Core", "MVC", "Razor Pages", "Node.js", "Express.js"] },
    { icon: "bi-braces", title: "Web & APIs", skills: ["REST APIs", "JavaScript", "React", "Redux", "HTML5", "CSS3", "Bootstrap", "API integration"] },
    { icon: "bi-database", title: "Data & integrations", skills: ["SQL Server", "MongoDB", "MySQL", "Entity Framework Core", "LINQ", "Sequelize", "Firebase", "SAP OData"] },
    { icon: "bi-diagram-3", title: "Platform & delivery", skills: ["Authentication", "Microsoft SSO", "JWT", "Offline sync", "Push notifications", "Performance", "C / C++", "Figma"] }
];

const Skills = () => <section id="skills" className="section skills-section">
    <div className="section-heading"><div><p className="eyebrow">TOOLS I USE</p><h2>Skills & technologies</h2></div><span className="section-number">03 / 04</span></div>
    <p className="section-lede">A practical toolkit across mobile, web, APIs, and data. I keep building on the front-end foundations that started my journey.</p>
    <div className="skill-grid">{groups.map(group => <article className="skill-card" key={group.title}><div className="skill-card-top"><i className={`bi ${group.icon}`} /><span>0{groups.indexOf(group) + 1}</span></div><h3>{group.title}</h3><div className="tag-row">{group.skills.map(skill => <span className="tag" key={skill}>{skill}</span>)}</div></article>)}</div>
    <div className="learning-note"><i className="bi bi-stars" /><p><strong>Currently exploring</strong> MCP clients, servers, and custom tools in .NET, alongside backend architecture, system design, and cloud computing.</p></div>
</section>;

export default Skills;
