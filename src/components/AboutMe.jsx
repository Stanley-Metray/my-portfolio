const roles = [
    { date: "2025 — PRESENT", title: "Software Engineer", company: "Airdit Software Services · Bengaluru", text: "Building and enhancing enterprise applications across mobile and web, with a focus on reliable workflows, integrations, and performance.", tags: ["C#", ".NET MAUI", "ASP.NET Core", "SAP OData"] }
];

const Experience = () => <section id="experience" className="section experience-section">
    <div className="section-heading"><div><p className="eyebrow">THE WORK SO FAR</p><h2>Experience</h2></div><span className="section-number">01 / 04</span></div>
    <div className="experience-layout">
        <div className="experience-intro"><p>I work on software where dependable data, clear workflows, and a smooth experience matter. My recent work spans SAP Plant Maintenance on mobile and secure authentication flows on the web.</p><a className="text-link" href="#projects">See selected work <i className="bi bi-arrow-up-right" /></a></div>
        <div className="timeline">{roles.map((role) => <article className="timeline-item" key={role.title}><div className="timeline-date">{role.date}</div><div className="timeline-body"><h3>{role.title}</h3><p className="company">{role.company}</p><p>{role.text}</p><div className="tag-row">{role.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div></div></article>)}</div>
    </div>
    <div className="work-highlights">
        <article><span className="highlight-icon"><i className="bi bi-phone" /></span><div><h3>THINKOne & AIPM</h3><p>Contributing to a unified enterprise mobile platform for SAP Plant Maintenance, QCM, and field operations. Delivered workflows for notifications, work orders, operations, components, confirmations, and measuring documents.</p></div></article>
        <article><span className="highlight-icon"><i className="bi bi-shield-lock" /></span><div><h3>MDOB · Delfers</h3><p>Worked on an ASP.NET Core MVC application, including Microsoft SSO, external authentication, JWT validation, session management, and secure cookies.</p></div></article>
    </div>
</section>;

export default Experience;
