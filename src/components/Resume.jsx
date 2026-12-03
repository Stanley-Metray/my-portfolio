
import resumePDF from "./files/Standli_FlowCV_Resume_2026-12-02-3.pdf";

const Resume = () => (
    <section id="resume" className="resume-section">
        <div className="section-heading">
            <div>
                <p className="eyebrow">CAREER SNAPSHOT</p>
                <h2>Resume</h2>
            </div>
            <span className="section-number">06 / 06</span>
        </div>

        <div className="resume-content">
            <div className="resume-current">
                <div className="resume-copy">
                    <span className="resume-badge">
                        <i className="bi bi-file-earmark-person" />
                        CURRENT · DEC 2026
                    </span>

                    <h3>Stanley Metray</h3>

                    <p>
                        Software Engineer · C# / .NET · Enterprise Mobile & Web Applications
                    </p>

                    <a className="button button-light" href={resumePDF} download>
                        Download Resume <i className="bi bi-download" />
                    </a>

                    <a
                        className="resume-open"
                        href={resumePDF}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Open PDF in new tab <i className="bi bi-arrow-up-right" />
                    </a>
                </div>

                <iframe
                    className="resume-preview"
                    title="Current resume preview"
                    src={`${resumePDF}#toolbar=0&view=FitH`}
                />
            </div>
        </div>
    </section>
);

export default Resume;
