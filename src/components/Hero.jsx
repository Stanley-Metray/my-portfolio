
import { useEffect, useRef } from "react";
import img from "./files/myPic2.png";

const Hero = () => {
    const heroRef = useRef(null);

    useEffect(() => {
        const hero = heroRef.current;
        if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

        let frame = 0;
        const updateScrollEffect = () => {
            frame = 0;
            const scrolled = Math.max(0, -hero.getBoundingClientRect().top);
            const progress = Math.min(1, scrolled / Math.max(hero.offsetHeight, 1));
            hero.style.setProperty("--hero-scroll-shift", `${(progress * 16).toFixed(1)}px`);
            hero.style.setProperty("--hero-copy-opacity", (1 - progress * 0.16).toFixed(2));
        };
        const scheduleUpdate = () => {
            if (!frame) frame = window.requestAnimationFrame(updateScrollEffect);
        };

        updateScrollEffect();
        window.addEventListener("scroll", scheduleUpdate, { passive: true });
        window.addEventListener("resize", scheduleUpdate);

        return () => {
            window.removeEventListener("scroll", scheduleUpdate);
            window.removeEventListener("resize", scheduleUpdate);
            if (frame) window.cancelAnimationFrame(frame);
        };
    }, []);

    return (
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

        <header className="hero" id="home" ref={heroRef}>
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
                <img className="hero-portrait" src={img} alt="Stanley Metray" />

                <div className="hero-note">
                    <span className="note-mark">✳</span>
                    <span>
                        Enterprise mobile<br />
                        Web applications<br />
                        <strong>AI & MCP Integration</strong>
                    </span>
                </div>
            </div>
        </header>
    </>
    );
};

export default Hero;
