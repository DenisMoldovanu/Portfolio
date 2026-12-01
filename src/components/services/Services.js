import "./style.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faMobileScreen,
    faUniversalAccess,
    faCode,
    faLaptopCode,
} from "@fortawesome/free-solid-svg-icons";
import { faReact, faJsSquare } from "@fortawesome/free-brands-svg-icons";

function Services() {
    return (
        <div className="services-section" id="services">
            <div className="heading">
                <h2 data-aos="fade-up">
                    My <span>Expertise</span>
                </h2>
            </div>

            <div className="box-container">
                <div data-aos="fade-up" className="service-item">
                    <FontAwesomeIcon icon={faReact} />
                    <h3>React &amp; Next.js applications</h3>
                    <p>
                        Component-driven UIs and production Next.js apps —
                        reusable patterns, solid state flows, and interfaces
                        that stay maintainable as products grow.
                    </p>
                </div>

                <div
                    data-aos="fade-up"
                    data-aos-delay="200"
                    className="service-item"
                >
                    <FontAwesomeIcon icon={faLaptopCode} />
                    <h3>Responsive UI &amp; design-to-code</h3>
                    <p>
                        Translate Figma and design files into pixel-aware,
                        responsive layouts that work across browsers and
                        breakpoints without sacrificing performance.
                    </p>
                </div>

                <div
                    data-aos="fade-up"
                    data-aos-delay="400"
                    className="service-item"
                >
                    <FontAwesomeIcon icon={faMobileScreen} />
                    <h3>React Native (iOS &amp; Android)</h3>
                    <p>
                        Professional mobile application work with React Native
                        — shared UI patterns and reliable screens for iOS and
                        Android product teams.
                    </p>
                </div>

                <div data-aos="fade-up" className="service-item">
                    <FontAwesomeIcon icon={faUniversalAccess} />
                    <h3>Accessibility (WCAG)</h3>
                    <p>
                        Build inclusive interfaces with WCAG checks, keyboard
                        support, and semantic markup so products work for more
                        users and meet compliance expectations.
                    </p>
                </div>

                <div
                    data-aos="fade-up"
                    data-aos-delay="200"
                    className="service-item"
                >
                    <FontAwesomeIcon icon={faJsSquare} />
                    <h3>TypeScript &amp; modern JavaScript</h3>
                    <p>
                        Ship typed, readable front-end code with ES6+ patterns
                        that reduce bugs in larger codebases and make
                        collaboration smoother for the whole team.
                    </p>
                </div>

                <div
                    data-aos="fade-up"
                    data-aos-delay="400"
                    className="service-item"
                >
                    <FontAwesomeIcon icon={faCode} />
                    <h3>CMS &amp; shipping (Sanity, Vercel)</h3>
                    <p>
                        Connect content workflows with Sanity and ship on
                        Vercel. Comfortable supporting WordPress and Squarespace
                        when projects need platform-level updates.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Services;
