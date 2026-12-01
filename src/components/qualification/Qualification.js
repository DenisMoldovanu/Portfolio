import "./style.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faGraduationCap,
    faBriefcase,
} from "@fortawesome/free-solid-svg-icons";

function Qualification() {
    return (
        <div className="qualification-section" id="qualification">
            <div className="heading">
                <h2 data-aos="fade-up">
                    My <span>Experience</span>
                </h2>
            </div>

            <div className="box-container">
                <div data-aos="fade-right" className="education">
                    <div className="experience-item">
                        <div className="icon-block">
                            <FontAwesomeIcon icon={faGraduationCap} />
                        </div>
                        <div className="content">
                            <span>2010 – 2013</span>
                            <h3>
                                High School Diploma <br />
                                Elena Alistar Theoretical Lyceum of Arts
                            </h3>
                            <p>
                                Successful completion of secondary education,
                                signifying the acquisition of essential
                                knowledge and skills.
                            </p>
                        </div>
                    </div>

                    <div className="experience-item">
                        <div className="icon-block">
                            <FontAwesomeIcon icon={faGraduationCap} />
                        </div>
                        <div className="content">
                            <span>2013 – 2016</span>
                            <h3>
                                BSc (Hons) Business and Administration <br />
                                State University of Moldova
                            </h3>
                            <p>
                                Built a foundation in business principles and
                                administration that supports clear
                                communication with stakeholders and product
                                teams.
                            </p>
                        </div>
                    </div>

                    <div className="experience-item">
                        <div className="icon-block">
                            <FontAwesomeIcon icon={faGraduationCap} />
                        </div>
                        <div className="content">
                            <span>2017 – 2018</span>
                            <h3>
                                Web Development Course <br />
                                Udemy
                            </h3>
                            <p>
                                Hands-on training in HTML, CSS, JavaScript, and
                                modern front-end workflows that launched a
                                career in web development.
                            </p>
                        </div>
                    </div>
                </div>

                <div data-aos="fade-left" className="experience">
                    <div className="experience-item">
                        <div className="icon-block">
                            <FontAwesomeIcon icon={faBriefcase} />
                        </div>
                        <div className="content">
                            <span>Apr 2021 – Present</span>
                            <h3>
                                Front-End Developer <br />
                                CreativSoft
                            </h3>
                            <p>
                                Build and maintain responsive web apps from
                                design to production with React, Next.js,
                                TypeScript, and Tailwind. Ship reusable UI that
                                cut development time by ~20%. Contribute to
                                React Native, Prisma, and PostgreSQL work;
                                support A/B tests and WCAG-minded UI across
                                devices.
                            </p>
                        </div>
                    </div>

                    <div className="experience-item">
                        <div className="icon-block">
                            <FontAwesomeIcon icon={faBriefcase} />
                        </div>
                        <div className="content">
                            <span>Ongoing</span>
                            <h3>
                                Front-End Developer (Freelance) <br />
                                Upwork
                            </h3>
                            <p>
                                Delivered 10+ client projects including
                                e-commerce sites, corporate websites, and
                                landing pages — layouts, responsive interfaces,
                                and front-end updates end to end.
                            </p>
                        </div>
                    </div>

                    <div className="experience-item">
                        <div className="icon-block">
                            <FontAwesomeIcon icon={faBriefcase} />
                        </div>
                        <div className="content">
                            <span>Feb 2020 – Apr 2021</span>
                            <h3>
                                Front-End Developer <br />
                                IT System
                            </h3>
                            <p>
                                Built website UI with HTML, CSS, JavaScript, and
                                jQuery. Created responsive desktop/mobile
                                layouts, supported WCAG requirements, and
                                maintained client sites on Squarespace and
                                WordPress.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Qualification;
