
const ContactMe = () => (
    <>
        <style>{`
            .contact-footer {
                position: relative;
                padding: 55px 0 25px;
                border-top: 1px solid rgba(255, 255, 255, 0.1);
                text-align: center;
            }

            .contact-heading {
                font-size: clamp(1.5rem, 3vw, 2rem);
                font-weight: 600;
                margin-bottom: 10px;
            }

            .contact-subtitle {
                color: var(--text-secondary);
                font-size: 0.95rem;
                margin-bottom: 28px;
            }

            .footer-links {
                display: flex;
                justify-content: center;
                align-items: center;
                flex-wrap: wrap;
                gap: 14px;
                margin-bottom: 32px;
            }

            .footer-links a,
            .footer-links .footer-location {
                display: inline-flex;
                align-items: center;
                gap: 9px;
                padding: 11px 18px;
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: 10px;
                color: var(--text-secondary);
                background: rgba(255, 255, 255, 0.025);
                text-decoration: none;
                font-size: 0.9rem;
                transition: all 0.25s ease;
            }

            .footer-links a i {
                font-size: 1.1rem;
            }

            .footer-links a:hover {
                color: var(--text-primary);
                border-color: var(--accent, #a8cf45);
                background: rgba(168, 207, 69, 0.08);
                transform: translateY(-4px);
            }

            .footer-links a:focus-visible {
                outline: 2px solid var(--accent, #a8cf45);
                outline-offset: 4px;
            }

            .footer-links a .footer-arrow {
                font-size: 0.75rem;
                opacity: 0;
                transform: translate(-3px, 3px);
                transition: all 0.25s ease;
            }

            .footer-links a:hover .footer-arrow {
                opacity: 1;
                transform: translate(0, 0);
            }

            .footer-location i {
                color: var(--accent, #a8cf45);
            }

            .contact-footer > p {
                margin: 0;
                color: var(--text-secondary);
                font-size: 0.8rem;
                opacity: 0.75;
            }

            @media (max-width: 480px) {
                .contact-footer {
                    padding: 40px 15px 22px;
                }

                .footer-links {
                    gap: 10px;
                }

                .footer-links a,
                .footer-links .footer-location {
                    padding: 10px 13px;
                    font-size: 0.82rem;
                }
            }

            @media (prefers-reduced-motion: reduce) {
                .footer-links a,
                .footer-links a .footer-arrow {
                    transition: none;
                }
            }
        `}</style>

        <footer id="contact-me" className="contact-footer">
            <h2 className="contact-heading">Let's Connect</h2>

            <p className="contact-subtitle">
                Have a project or opportunity in mind? Feel free to reach out.
            </p>

            <div className="footer-links">
                <a
                    href="mailto:stanleymetray@gmail.com"
                    aria-label="Contact me through Gmail"
                >
                    <i className="bi bi-envelope-fill" />
                    Gmail
                    <i className="bi bi-arrow-up-right footer-arrow" />
                </a>

                <a
                    href="https://www.linkedin.com/in/stanley-metray/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit my LinkedIn profile"
                >
                    <i className="bi bi-linkedin" />
                    LinkedIn
                    <i className="bi bi-arrow-up-right footer-arrow" />
                </a>

                <a
                    href="https://github.com/Stanley-Metray"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit my GitHub profile"
                >
                    <i className="bi bi-github" />
                    GitHub
                    <i className="bi bi-arrow-up-right footer-arrow" />
                </a>

                <span className="footer-location">
                    <i className="bi bi-geo-alt-fill" />
                    Bengaluru, India
                </span>
            </div>

            <p>
                © {new Date().getFullYear()} Stanley Metray · Built with care.
            </p>
        </footer>
    </>
);

export default ContactMe;




