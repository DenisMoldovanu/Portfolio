import React, { useEffect, useRef, useState } from "react";

const SkillBox = ({ label, percent }) => {
    const [inView, setInView] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.3 }
        );

        if (ref.current) observer.observe(ref.current);

        return () => observer.disconnect();
    }, []);

    return (
        <div data-aos="fade-up" className="box" ref={ref}>
            <h3>
                {label}
                <span> {percent}% </span>
            </h3>
            <div className="progress-bar">
                <span
                    style={{
                        width: inView ? `${percent}%` : "0%",
                        transition: "width 1.5s ease-in-out",
                    }}
                ></span>
            </div>
        </div>
    );
};

const Skills = () => {
    const leftSkills = [
        { label: "HTML5 / CSS3", percent: 95 },
        { label: "JavaScript", percent: 92 },
        { label: "React", percent: 90 },
        { label: "TypeScript", percent: 82 },
        { label: "Next.js", percent: 80 },
        { label: "WCAG / Accessibility", percent: 88 },
    ];

    const rightSkills = [
        { label: "Tailwind CSS / SCSS", percent: 88 },
        { label: "Bootstrap", percent: 85 },
        { label: "React Native", percent: 75 },
        { label: "Prisma / PostgreSQL", percent: 70 },
        { label: "Sanity / Vercel", percent: 78 },
        { label: "GSAP Animations", percent: 72 },
    ];

    return (
        <div className="skill-container">
            <div className="heading">
                <h2 data-aos="fade-up">
                    My <span>Skills</span>
                </h2>
            </div>

            <div className="skills">
                <div className="skill-item item1">
                    {leftSkills.map((skill) => (
                        <SkillBox
                            key={skill.label}
                            label={skill.label}
                            percent={skill.percent}
                        />
                    ))}
                </div>

                <div className="skill-item item2">
                    {rightSkills.map((skill) => (
                        <SkillBox
                            key={skill.label}
                            label={skill.label}
                            percent={skill.percent}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Skills;
