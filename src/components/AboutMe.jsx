
import c1 from "../certificates/Udemy-Full-Stack.jpg";
import c2 from "../certificates/FreeCodeCampAlgorithms.png";

const certificates = [
    {
        title: "Full Stack Web Development",
        image: c1,
        issuer: "Udemy",
        link: "https://www.udemy.com/certificate/UC-5e28cd3c-8aa4-4c04-b544-5da0868a0ea1"
    },
    {
        title: "JavaScript Algorithms and Data Structures",
        image: c2,
        issuer: "freeCodeCamp",
        link: "https://www.freecodecamp.org/certification/Stanley-Metray/javascript-algorithms-and-data-structures"
    }
];

const AboutMe = () => (
    <section id="experience" className="section experience-section">

        <div className="section-heading">
            <div>
                <p className="eyebrow">THE WORK SO FAR</p>
                <h2>Experience &amp; background</h2>
            </div>
            <span className="section-number">01 / 06</span>
        </div>

        <article className="experience-employment-card">
            <div className="experience-employment-header">
                <div className="experience-employer">
                    <h3>Software Engineer</h3>
                    <p>AIRDIT Software Services</p>
                </div>
                <div className="experience-meta">
                    <span><i className="bi bi-geo-alt" /> Bengaluru, India</span>
                    <time dateTime="2025-02"><i className="bi bi-calendar3" /> February 2025 – Present</time>
                </div>
            </div>

            <p className="experience-summary">
                Working on enterprise mobile and web applications using C# and .NET, contributing to application development, system integrations, authentication, data management and performance improvements.
            </p>

            <div className="experience-responsibilities">
                <article className="experience-responsibility">
                    <div className="responsibility-heading"><span className="responsibility-number">01</span><i className="bi bi-phone" aria-hidden="true" /></div>
                    <h4>Mobile Application Development</h4>
                    <p>.NET MAUI, C#, business workflows and data management.</p>
                </article>
                <article className="experience-responsibility">
                    <div className="responsibility-heading"><span className="responsibility-number">02</span><i className="bi bi-plug" aria-hidden="true" /></div>
                    <h4>API &amp; System Integration</h4>
                    <p>SAP OData services and REST APIs.</p>
                </article>
                <article className="experience-responsibility">
                    <div className="responsibility-heading"><span className="responsibility-number">03</span><i className="bi bi-arrow-repeat" aria-hidden="true" /></div>
                    <h4>Offline Data &amp; Synchronization</h4>
                    <p>Offline data handling and synchronization.</p>
                </article>
                <article className="experience-responsibility">
                    <div className="responsibility-heading"><span className="responsibility-number">04</span><i className="bi bi-shield-lock" aria-hidden="true" /></div>
                    <h4>Authentication &amp; Security</h4>
                    <p>Microsoft SSO, JWT validation, session management and secure cookies.</p>
                </article>
                <article className="experience-responsibility">
                    <div className="responsibility-heading"><span className="responsibility-number">05</span><i className="bi bi-bell" aria-hidden="true" /></div>
                    <h4>Notifications &amp; Integrations</h4>
                    <p>Firebase push notifications and third-party integrations.</p>
                </article>
                <article className="experience-responsibility">
                    <div className="responsibility-heading"><span className="responsibility-number">06</span><i className="bi bi-speedometer2" aria-hidden="true" /></div>
                    <h4>Performance &amp; Troubleshooting</h4>
                    <p>Pagination, large datasets, debugging and performance improvements.</p>
                </article>
                <article className="experience-responsibility">
                    <div className="responsibility-heading"><span className="responsibility-number">07</span><i className="bi bi-box-arrow-up-right" aria-hidden="true" /></div>
                    <h4>Deployment &amp; Release</h4>
                    <p>Testing, troubleshooting and Android/iOS release activities.</p>
                </article>
            </div>
        </article>

        <a className="experience-project-link" href="#projects">
            Explore applications I've worked on <i className="bi bi-arrow-right" aria-hidden="true" />
        </a>

        <div className="certificates" id="certificates">

            <div className="certificate-heading">
                <div>
                    <p className="eyebrow">LEARNING MILESTONES</p>
                    <h3>Certificates</h3>
                </div>
                <span className="section-number">02 / 06</span>
            </div>

            <div className="certificate-grid">
                {certificates.map(cert => (
                    <article className="certificate-card" key={cert.issuer}>
                        <a
                            href={cert.link}
                            target="_blank"
                            rel="noreferrer"
                            className="certificate-image"
                        >
                            <img
                                src={cert.image}
                                alt={`${cert.title} certificate`}
                            />
                        </a>

                        <div className="certificate-info">
                            <div>
                                <p>{cert.issuer}</p>
                                <h4>{cert.title}</h4>
                            </div>

                            <a
                                className="certificate-link"
                                href={cert.link}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`View ${cert.title} credential`}
                            >
                                <i className="bi bi-arrow-up-right" />
                            </a>
                        </div>
                    </article>
                ))}
            </div>

        </div>
    </section>
);

export default AboutMe;
