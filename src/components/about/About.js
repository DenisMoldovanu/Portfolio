import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload } from "@fortawesome/free-solid-svg-icons";
import "./style.scss";
import photo from "../../assets/img/profile3.JPG";
import Skills from "../skills/skills";

function About({ yearsOfExperience }) {
    return (
        <div className="about-section" id="about">
            <div className="box-container">
                <div className="img-box">
                    <img data-aos="fade-right" src={photo} alt="Denis Moldovanu" />
                    <div className="info hidden-xm">
                        <h4>
                            Role: <span>Software Developer</span>
                        </h4>
                        <h4>
                            Focus: <span>Web &amp; Mobile</span>
                        </h4>
                        <h4>
                            Languages:
                            <span>English C1, Romanian, Russian</span>
                        </h4>
                        <h4>
                            Availability: <span>Full-time remote</span>
                        </h4>
                        <a
                            href={require("../../assets/img/Denis_Moldovanu_CV.pdf")}
                            download="Denis_Moldovanu_CV.pdf"
                            className="btn"
                        >
                            Download CV <FontAwesomeIcon icon={faDownload} />
                        </a>
                    </div>
                </div>
                <div data-aos="fade-left" className="content">
                    <h2>About me</h2>
                    <p>
                        Software Developer with {yearsOfExperience}+ years of
                        professional experience, primarily focused on front-end
                        development and building responsive web applications.
                        Experienced with React, Next.js, JavaScript, and
                        TypeScript, plus professional mobile work for iOS and
                        Android with React Native. Used Prisma and PostgreSQL
                        on professional projects. Contributed to 30+ projects
                        across e-commerce, SaaS, and corporate sectors. Daily
                        workflow includes Sanity, Vercel, and Cursor AI.
                        Focused on clean code, accessibility, performance, and
                        reliable user interfaces. Open to full-time remote
                        roles.
                    </p>
                    <div className="about-info">
                        <div className="info hidden-xd">
                            <h4>
                                Role: <span>Software Developer</span>
                            </h4>
                            <h4>
                                Focus: <span>Web &amp; Mobile</span>
                            </h4>
                            <h4>
                                Languages:
                                <span>English C1, Romanian, Russian</span>
                            </h4>
                            <h4>
                                Availability: <span>Full-time remote</span>
                            </h4>
                            <a
                                href={require("../../assets/img/Denis_Moldovanu_CV.pdf")}
                                download="Denis_Moldovanu_CV.pdf"
                                className="btn"
                            >
                                Download CV{" "}
                                <FontAwesomeIcon icon={faDownload} />
                            </a>
                        </div>
                        <div className="counting">
                            <div className="box">
                                <h1 className="count">{yearsOfExperience}+</h1>
                                <h3>Years of experience</h3>
                            </div>

                            <div className="box">
                                <h1 className="count">30+</h1>
                                <h3>Projects completed</h3>
                            </div>

                            <div className="box">
                                <h1 className="count">10+</h1>
                                <h3>Client projects</h3>
                            </div>

                            <div className="box">
                                <h1 className="count">12+</h1>
                                <h3>Technologies</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Skills />
        </div>
    );
}

export default About;
