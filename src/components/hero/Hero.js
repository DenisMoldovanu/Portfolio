import "./style.scss";
import { TypeAnimation } from "react-type-animation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faLinkedin,
    faGithub,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import background from "../../assets/img/4.jpg";

function Hero({ yearsOfExperience }) {
    return (
        <div className="hero" id="home">
            <img className="imgbackground" src={background} alt="" />
            <div className="hero-overlay" aria-hidden="true" />
            <div className="content">
                <p className="eyebrow">Open to full-time remote</p>
                <h2>Denis Moldovanu</h2>
                <h1>
                    Software Developer
                    <TypeAnimation
                        sequence={[
                            "Web Applications",
                            1200,
                            "React & Next.js",
                            1200,
                            "React Native",
                            1200,
                        ]}
                        wrapper="span"
                        speed={40}
                        style={{
                            fontSize: "0.55em",
                            display: "block",
                            marginLeft: 0,
                            marginTop: 6,
                            fontWeight: 500,
                        }}
                        omitDeletionAnimation={true}
                        repeat={Infinity}
                    />
                </h1>
                <p>
                    Building responsive web and mobile experiences with{" "}
                    {yearsOfExperience}+ years of professional focus on React,
                    Next.js, and clean, accessible interfaces.
                </p>
                <div className="hero-actions">
                    <a
                        className="btn-primary"
                        href={require("../../assets/img/Denis_Moldovanu_CV.pdf")}
                        download="Denis_Moldovanu_CV.pdf"
                    >
                        Download CV
                    </a>
                    <a
                        className="btn-secondary"
                        href="mailto:denismoldovanu8@gmail.com"
                    >
                        Contact me
                    </a>
                </div>
                <div className="contact-section">
                    <div className="contact-info">
                        <div className="info-item">
                            <div className="detail">
                                <a
                                    href="mailto:denismoldovanu8@gmail.com"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="Email"
                                >
                                    <FontAwesomeIcon icon={faEnvelope} />
                                </a>
                            </div>
                        </div>

                        <div className="info-item">
                            <div className="detail">
                                <a
                                    href="https://www.linkedin.com/in/denis-moldovanu-7a3ab520b/"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="LinkedIn"
                                >
                                    <FontAwesomeIcon icon={faLinkedin} />
                                </a>
                            </div>
                        </div>

                        <div className="info-item">
                            <div className="detail">
                                <a
                                    href="https://github.com/DenisMoldovanu"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="GitHub"
                                >
                                    <FontAwesomeIcon icon={faGithub} />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Hero;
