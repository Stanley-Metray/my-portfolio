import img from "./files/myPic.png";

const Hero = () => <header className="hero" id="home">
    <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> SOFTWARE ENGINEER · BENGALURU, INDIA</p>
        <h1>Building software<br /><span>that works in the real world.</span></h1>
        <p className="hero-intro">I’m Stanley (Standli) Metray — a C# and .NET engineer working across enterprise mobile apps, web platforms, and backend integrations.</p>
        <div className="hero-actions">
            <a className="button button-primary" href="#experience">Explore my work <i className="bi bi-arrow-down-right" /></a>
            <a className="button button-quiet" href="mailto:stanleymetray@gmail.com">Get in touch <i className="bi bi-arrow-up-right" /></a>
        </div>
        <div className="hero-stack"><span>C#</span><span>.NET MAUI</span><span>ASP.NET Core</span><span>React</span></div>
    </div>
    <div className="hero-visual">
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        <img src={img} alt="Stanley Metray" />
        <div className="hero-note"><span className="note-mark">✳</span><span>Turning complex<br />workflows into<br /><strong>useful software.</strong></span></div>
        <div className="hero-index">01 <span>—</span> ENGINEERING</div>
    </div>
</header>;

export default Hero;
