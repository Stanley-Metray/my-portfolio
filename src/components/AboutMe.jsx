import c1 from "../certificates/Udemy-Full-Stack.jpg";
import c2 from "../certificates/FreeCodeCampAlgorithms.png";

const certificates = [
    { title: "Full Stack Web Development", image: c1, issuer: "Udemy", link: "https://www.udemy.com/certificate/UC-5e28cd3c-8aa4-4c04-b544-5da0868a0ea1" },
    { title: "JavaScript Algorithms and Data Structures", image: c2, issuer: "freeCodeCamp", link: "https://www.freecodecamp.org/certification/Stanley-Metray/javascript-algorithms-and-data-structures" }
];

const AboutMe = () => <section id="experience" className="section experience-section">
    <div className="section-heading"><div><p className="eyebrow">THE WORK SO FAR</p><h2>Experience &amp; background</h2></div><span className="section-number">01 / 06</span></div>
    <div className="experience-layout">
        <div className="experience-intro">
            <p>I work on enterprise mobile and web applications using C# and .NET, contributing to application features, integrations, authentication and performance improvements.</p>
            <a className="text-link" href="#projects">Explore selected work <i className="bi bi-arrow-up-right" /></a>
        </div>
        <div className="timeline">
            <article className="timeline-item">
                <time className="timeline-date" dateTime="2025-02">February 2025 – Present</time>
                <div className="timeline-body">
                    <div className="experience-role-heading"><div><h3>Software Engineer</h3><p className="company">Airdit Software Services</p></div><span className="experience-location"><i className="bi bi-geo-alt" /> Bengaluru, India</span></div>
                    <div className="product-groups">
                        <article className="product-group"><div className="product-heading"><h4>THINKOne</h4><span>Enterprise mobile application</span></div><ul><li>Contributed to consolidating Plant Maintenance, QCM and Spot Billing applications into one unified .NET MAUI application.</li><li>Integrated SAP OData services, Firebase push notifications, offline data handling and synchronization, QR/payment functionality, analytics and geofencing.</li><li>Worked on application navigation, data handling, pagination, troubleshooting and Android/iOS releases.</li></ul></article>
                        <article className="product-group"><div className="product-heading"><h4>AIPM</h4><span>SAP Plant Maintenance</span></div><ul><li>Worked on workflows involving maintenance notifications, work orders, operations, components, confirmations and measuring documents.</li><li>Contributed to mobile workflows and backend service integrations.</li><li>Worked on application functionality, data handling and troubleshooting.</li></ul></article>
                        <article className="product-group"><div className="product-heading"><h4>MDOB (Delfers)</h4><span>Web application</span></div><ul><li>Contributed to an ASP.NET Core MVC web application, including login functionality, Microsoft SSO and external authentication API integration.</li><li>Implemented or enhanced JWT validation, session management and secure cookie handling.</li><li>Used JavaScript, CSS and Razor Views for web application functionality.</li></ul></article>
                    </div>
                </div>
            </article>
        </div>
    </div>
    <div className="work-highlights">
        <article><span className="highlight-icon"><i className="bi bi-phone" /></span><div><h3>Mobile application development</h3><p>.NET MAUI applications, SAP workflows, offline data handling, synchronization, push notifications and mobile integrations.</p></div></article>
        <article><span className="highlight-icon"><i className="bi bi-shield-lock" /></span><div><h3>Web applications &amp; authentication</h3><p>ASP.NET Core MVC, Razor Views, Microsoft SSO, external authentication APIs, JWT validation and session management.</p></div></article>
        <article><span className="highlight-icon"><i className="bi bi-diagram-3" /></span><div><h3>Application integration &amp; performance</h3><p>REST/OData integrations, pagination, large dataset handling, troubleshooting and application stability improvements.</p></div></article>
    </div>
    <div className="certificates" id="certificates"><div className="certificate-heading"><div><p className="eyebrow">LEARNING MILESTONES</p><h3>Certificates</h3></div><span className="section-number">02 / 06</span></div><div className="certificate-grid">{certificates.map(cert => <article className="certificate-card" key={cert.issuer}><a href={cert.link} target="_blank" rel="noreferrer" className="certificate-image"><img src={cert.image} alt={`${cert.title} certificate`} /></a><div className="certificate-info"><div><p>{cert.issuer}</p><h4>{cert.title}</h4></div><a className="certificate-link" href={cert.link} target="_blank" rel="noreferrer" aria-label={`View ${cert.title} credential`}><i className="bi bi-arrow-up-right" /></a></div></article>)}</div></div>
</section>;

export default AboutMe;
