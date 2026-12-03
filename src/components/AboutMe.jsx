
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

        <div className="experience-layout">
            <div className="experience-intro">
                <p>
                    I work on enterprise mobile and web applications using C# and .NET,
                    contributing to application development, system integrations,
                    authentication and performance improvements.
                </p>

                <a className="text-link" href="#projects">
                    Explore selected projects
                    <i className="bi bi-arrow-up-right" />
                </a>
            </div>

            <div className="timeline">
                <article className="timeline-item">

                    <time className="timeline-date" dateTime="2025-02">
                        February 2025 – Present
                    </time>

                    <div className="timeline-body">

                        <div className="experience-role-heading">
                            <div>
                                <h3>Software Engineer</h3>
                                <p className="company">AIRDIT Software Services</p>
                            </div>

                            <span className="experience-location">
                                <i className="bi bi-geo-alt" />
                                Bengaluru, India
                            </span>
                        </div>

                        <p className="experience-description">
                            Working on enterprise mobile and web applications,
                            contributing to development, integrations, authentication,
                            data management and application performance.
                        </p>

                        <div className="experience-responsibilities">

                            <article>
                                <h4>Mobile Application Development</h4>
                                <p>
                                    Developed and enhanced enterprise mobile application
                                    features using .NET MAUI and C#, including business
                                    workflows, navigation and data management.
                                </p>
                            </article>

                            <article>
                                <h4>API &amp; System Integration</h4>
                                <p>
                                    Integrated SAP OData services and REST APIs to connect
                                    applications with enterprise business systems.
                                </p>
                            </article>

                            <article>
                                <h4>Offline Data &amp; Synchronization</h4>
                                <p>
                                    Worked on offline data handling, synchronization and
                                    managing application data across different workflows.
                                </p>
                            </article>

                            <article>
                                <h4>Authentication &amp; Security</h4>
                                <p>
                                    Contributed to Microsoft SSO, JWT validation,
                                    session management and secure cookie handling
                                    in web applications.
                                </p>
                            </article>

                            <article>
                                <h4>Notifications &amp; Integrations</h4>
                                <p>
                                    Implemented Firebase push notification functionality
                                    and worked with third-party services and integrations.
                                </p>
                            </article>

                            <article>
                                <h4>Performance &amp; Troubleshooting</h4>
                                <p>
                                    Worked on pagination, large dataset handling,
                                    application performance improvements, debugging
                                    and issue resolution.
                                </p>
                            </article>

                            <article>
                                <h4>Deployment &amp; Release</h4>
                                <p>
                                    Contributed to application testing, troubleshooting
                                    and Android/iOS release activities.
                                </p>
                            </article>

                        </div>

                        <a className="text-link experience-project-link" href="#projects">
                            Explore applications I've worked on
                            <i className="bi bi-arrow-up-right" />
                        </a>

                    </div>
                </article>
            </div>
        </div>

        <div className="work-highlights">

            <article>
                <span className="highlight-icon">
                    <i className="bi bi-phone" />
                </span>
                <div>
                    <h3>Mobile Development</h3>
                    <p>
                        .NET MAUI, enterprise workflows, offline synchronization
                        and mobile integrations.
                    </p>
                </div>
            </article>

            <article>
                <span className="highlight-icon">
                    <i className="bi bi-shield-lock" />
                </span>
                <div>
                    <h3>Web &amp; Authentication</h3>
                    <p>
                        ASP.NET Core MVC, Razor Views, Microsoft SSO,
                        JWT validation and session management.
                    </p>
                </div>
            </article>

            <article>
                <span className="highlight-icon">
                    <i className="bi bi-diagram-3" />
                </span>
                <div>
                    <h3>Integration &amp; Performance</h3>
                    <p>
                        SAP OData, REST APIs, pagination, data handling,
                        troubleshooting and application stability.
                    </p>
                </div>
            </article>

        </div>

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
