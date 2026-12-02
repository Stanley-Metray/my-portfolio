import resumePDF from "./files/Standli_FlowCV_Resume_2026-12-02-3.pdf";
const Resume = () => <section id="resume" className="resume-section"><div><p className="eyebrow">WANT THE DETAILS?</p><h2>Let’s make something<br /><span>meaningful.</span></h2></div><a className="button button-light" href={resumePDF} download>Download my resume <i className="bi bi-download" /></a></section>;
export default Resume;
