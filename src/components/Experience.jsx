import React from 'react';

const Experience = () => {
    const experiences = [
        {
            role: "Full Stack Developer Intern",
            period: "Feb 2025 – Jul 2025",
            company: "Besant Technologies",
            location: "Bengaluru, India",
            bullets: [
                "Designed, tested, and debugged CRUD API endpoints on a Java and MySQL backend, reducing data-handling defects by 30% during QA, and delivered 3 web applications across Agile sprint cycles."
            ]
        },
        {
            role: "Machine Learning Trainee",
            period: "Jun 2024 – Jul 2024",
            company: "TVS Training and Services Ltd.",
            location: "Chennai, India",
            bullets: [
                "Applied regression and classification algorithms using NumPy, Pandas, and scikit-learn, improving model accuracy by ~12% through feature engineering and evaluating via precision and recall."
            ]
        }
    ];

    return (
        <section>
            <h3 className="text-base md:text-lg font-bold text-gray-800 uppercase border-b-2 border-gray-300 mb-1.5 pb-0.5">Internship Experience</h3>
            <div className="space-y-2.5">
                {experiences.map((exp) => (
                    <div key={`${exp.company}-${exp.role}`}>
                        <div className="flex flex-col md:flex-row justify-between md:items-baseline">
                            <h4 className="text-xs md:text-sm font-bold text-gray-900">{exp.role}</h4>
                            <span className="text-xs md:text-sm text-gray-600 font-medium">{exp.period}</span>
                        </div>
                        <div className="flex flex-col md:flex-row justify-between md:items-baseline mb-1">
                            <span className="text-xs md:text-sm italic text-gray-800">{exp.company}</span>
                            <span className="text-xs md:text-sm italic text-gray-600">{exp.location}</span>
                        </div>
                        <ul className="list-disc list-outside ml-4 text-xs md:text-sm text-gray-700 space-y-0.5">
                            {exp.bullets.map((bullet, idx) => (
                                <li key={idx}>{bullet}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Experience;
