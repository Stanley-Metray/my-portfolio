const featured = [
    { number: "01", title: "THINKOne", type: "ENTERPRISE MOBILE · .NET MAUI", text: "A unified mobile platform consolidating Plant Maintenance, QCM, and Spot Billing workflows. Contributions include SAP OData integrations, offline data handling and synchronization, push notifications, QR and payment flows, analytics, and geofencing.", tags: [".NET MAUI", "SAP OData", "Firebase", "Offline sync"] },
    { number: "02", title: "AIPM", type: "SAP PLANT MAINTENANCE · MOBILE", text: "Mobile workflows for maintenance notifications and work orders, including operations, components, confirmations, and measuring documents. Also worked on stability, data loading, and release support.", tags: ["C#", ".NET MAUI", "SAP PM", "Performance"] },
    { number: "03", title: "MDOB · Delfers", type: "WEB APPLICATION · ASP.NET CORE MVC", text: "Authentication and application workflows for an ASP.NET Core MVC platform, including Microsoft SSO, external API integration, JWT validation, session management, and secure cookie handling.", tags: ["ASP.NET Core", "MVC", "SSO", "JWT"] }
];
const previous = [
    ["E-Tracker", "Expense tracking, authentication, premium upgrades, and downloadable reports.", "https://etracker-nb7t.onrender.com/", "https://github.com/Stanley-Metray/expense-tracker", "Node.js · Express · MongoDB"],
    ["MyChat", "Group chat with role controls and multimedia storage.", "https://my-chat-w4ur.onrender.com/", "https://github.com/Stanley-Metray/my-chat", "Node.js · Express · MongoDB · S3"],
    ["OneShop", "E-commerce experience with product, cart, and order workflows.", "https://e-commerce-1-if8h.onrender.com/", "https://github.com/Stanley-Metray/e-commerce", "Node.js · Express · MongoDB"],
    ["FoodiePlus", "Recipe discovery and cooking companion.", "https://foodieplus.netlify.app", "https://github.com/Stanley-Metray/FoodiePlus", "React · JavaScript · Bootstrap"],
    ["MovieLore", "A movie information experience for film fans.", "https://movieslore.netlify.app", "https://github.com/Stanley-Metray/movielore", "React · JavaScript · Bootstrap"],
    ["Text Editor", "A lightweight browser-based text editor.", "https://stanley-metray.github.io/text-editor.github.io/", "https://github.com/Stanley-Metray/text-editor.github.io", "HTML · CSS · JavaScript"],
    ["JavaScript Music Player", "A simple player with playback and volume controls.", "https://stanley-metray.github.io/js-music-player.github.io/", "https://github.com/Stanley-Metray/js-music-player.github.io", "HTML · CSS · JavaScript"]
];

const Projects = () => <section id="projects" className="section projects-section">
    <div className="section-heading"><div><p className="eyebrow">SELECTED WORK</p><h2>Engineering in practice</h2></div><span className="section-number">02 / 04</span></div>
    <div className="featured-projects">{featured.map(item => <article className="featured-card" key={item.title}><div className="featured-card-head"><span>{item.number}</span><i className="bi bi-arrow-up-right" /></div><p className="eyebrow">{item.type}</p><h3>{item.title}</h3><p className="featured-description">{item.text}</p><div className="tag-row">{item.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div></article>)}</div>
    <details className="previous-work"><summary>Explore earlier projects <i className="bi bi-plus-lg" /></summary><div className="previous-grid">{previous.map(item => <article className="previous-card" key={item[0]}><p className="eyebrow">{item[4]}</p><h3>{item[0]}</h3><p>{item[1]}</p><div className="previous-links"><a href={item[2]} target="_blank" rel="noreferrer">Live site <i className="bi bi-arrow-up-right" /></a><a href={item[3]} target="_blank" rel="noreferrer">Source <i className="bi bi-github" /></a></div></article>)}</div></details>
    <p className="project-footnote">Enterprise work shown here describes my contributions; company and client source code is not public.</p>
</section>;

export default Projects;
