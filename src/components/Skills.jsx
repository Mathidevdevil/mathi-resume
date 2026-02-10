import React from 'react';

const Skills = () => {
    const technologies = {
        Languages: "Java, JavaScript (ES6+), Python (Machine Learning Basics)",
        Frontend: "HTML, CSS, JavaScript, React, Bootstrap, Tailwind CSS",
        Database: "MySQL, MongoDB",
        Tools: "VS Code, Eclipse, GitHub",
        "Automation Tool": "n8n (Basic)",
        "Design Tools": "Figma, Canva"
    };

    const competencies = [
        "Object-Oriented Programming (OOPs)", "SDLC", "Debugging", "Basic Data Structures",
        "Unit Testing (Basics)", "Problem Solving", "Analytical Thinking", "Team Collaboration",
        "Communication Skills", "Adaptability", "Business & Data Analysis",
        "Continuous Learning", "Leadership Potential"
    ];

    return (
        <section>
            <h3 className="text-xl font-bold text-gray-800 uppercase border-b-2 border-gray-300 mb-1 pb-1">Technologies</h3>
            <div className="mb-2">
                <ul className="list-disc list-outside ml-4 text-sm text-gray-700 space-y-1">
                    {Object.entries(technologies).map(([category, skills]) => (
                        <li key={category}>
                            <span className="font-bold text-gray-900">{category}:</span> {skills}
                        </li>
                    ))}
                </ul>
            </div>

            <h3 className="text-xl font-bold text-gray-800 uppercase border-b-2 border-gray-300 mb-1 pb-1">Core Competencies</h3>
            <p className="text-sm text-gray-700 leading-relaxed">
                {competencies.join(", ")}.
            </p>
        </section>
    );
};

export default Skills;
