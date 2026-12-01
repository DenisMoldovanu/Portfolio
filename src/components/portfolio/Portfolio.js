import React, { useState } from "react";
import "./styles.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye } from "@fortawesome/free-solid-svg-icons";
import { projects, categories } from "../../helpers/utils";

function Portfolio() {
    const [activeCategory, setActiveCategory] = useState("All");
    const filteredProjects =
        activeCategory === "All"
            ? projects
            : projects.filter((project) => project.category === activeCategory);

    const handleCategoryClick = (category) => {
        setActiveCategory(category);
    };

    return (
        <div className="portfolio-section" id="portfolio">
            <div className="heading">
                <h2 data-aos="fade-up">
                    Selected <span>Work</span>
                </h2>
            </div>

            <div className="gallery">
                <ul data-aos="fade-up" className="controls">
                    {categories.map((category) => (
                        <li
                            key={category}
                            className={
                                activeCategory === category
                                    ? "button btn active"
                                    : "button btn"
                            }
                            onClick={() => handleCategoryClick(category)}
                        >
                            {category}
                        </li>
                    ))}
                </ul>

                <div className="box-container">
                    {filteredProjects.map((project) => (
                        <div
                            data-aos="zoom-in"
                            key={project.id}
                            className={`portfolio-item image ${project.category
                                .toLowerCase()
                                .replace(/\//g, "-")}`}
                        >
                            <img
                                src={require(`../../assets/img/portfolio-${project.id}.png`)}
                                alt={project.title}
                            />
                            <div className="content">
                                <h4>{project.title}</h4>
                                <p className="project-description">
                                    {project.description}
                                </p>
                                <span className="project-stack">
                                    {project.stack}
                                </span>
                                <a
                                    data-effect="mfp-newspaper"
                                    href={project.link}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="view-btn"
                                >
                                    <FontAwesomeIcon icon={faEye} />
                                    View project
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Portfolio;
