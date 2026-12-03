
import img from "./files/myPic2.png";

const Hero = () => (
    <>
        <style>{`
            .hero-socials {
                display: flex;
                align-items: center;
                gap: 22px;
                margin-top: 22px;
            }

            .hero-socials a {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                color: var(--text-secondary);
                text-decoration: none;
                font-size: 0.9rem;
                font-weight: 500;
                transition: color 0.2s ease;
            }

            .hero-socials a:hover {
                color: var(--text-primary);
            }

            .hero-socials a i {
                font-size: 1.1rem;
            }
        `}</style>

        <header className="hero" id="home">
            <div className="hero-copy">
                <p className="eyebrow">
                    <span className="status-dot" /> SOFTWARE ENGINEER · BENGALURU, INDIA
                </p>

                <h1>I build mobile and web applications with <span>.NET.</span></h1>

                <h2 className="hero-subheading">
                    From business workflows to working software.
                </h2>

                <div className="hero-intro">
                    <p>
                        I'm Stanley (Standli) Metray, a Software Engineer with 2 years of
                        professional experience, working primarily with C# and .NET.
                        My experience includes developing enterprise mobile applications
                        using .NET MAUI, contributing to ASP.NET Core web applications,
                        and integrating APIs with business systems.
                    </p>
                    <p>
                        I also work with JavaScript, React, Node.js and databases.
                        I have hands-on experience with the Model Context Protocol (MCP),
                        including building .NET MCP clients and servers to connect AI
                        applications with external tools and services.
                    </p>
                </div>

                <div className="hero-actions">
                    <a className="button button-primary" href="#projects">
                        Explore my work <i className="bi bi-arrow-down-right" />
                    </a>
                    <a className="button button-quiet" href="mailto:stanleymetray@gmail.com">
                        Get in touch <i className="bi bi-arrow-up-right" />
                    </a>
                </div>

                <div className="hero-socials">
                    <a
                        href="https://www.linkedin.com/in/stanley-metray-9ab469243/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Visit my LinkedIn profile"
                    >
                        <i className="bi bi-linkedin" /> LinkedIn
                        <i className="bi bi-arrow-up-right" />
                    </a>

                    <a
                        href="https://github.com/Stanley-Metray"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Visit my GitHub profile"
                    >
                        <i className="bi bi-github" /> GitHub
                        <i className="bi bi-arrow-up-right" />
                    </a>
                </div>

                <div className="hero-stack" aria-label="Technologies">
                    <span>C#</span>
                    <span>.NET MAUI</span>
                    <span>ASP.NET Core</span>
                    <span>React</span>
                    <span>Node.js</span>
                    <span>SQL</span>
                </div>
            </div>

            <div className="hero-visual">
                <div className="hero-orbit orbit-one" />
                <div className="hero-orbit orbit-two" />
                <img src={img} alt="Stanley Metray" />

                <div className="hero-note">
                    <span className="note-mark">✳</span>
                    <span>
                        Enterprise mobile<br />
                        Web applications<br />
                        <strong>API integrations</strong>
                    </span>
                </div>
            </div>
        </header>
    </>
);

export default Hero;
