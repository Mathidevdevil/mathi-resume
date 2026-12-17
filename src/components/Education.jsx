import React from 'react';

const Education = () => {
    const educationList = [
        {
            institution: "Government College of Engineering, Erode (Anna University)",
            period: "Aug 2022 – May 2025",
            degree: "B.E. Electronics & Communication Engineering | CGPA: 7.56 / 10 (Digital Electronics, Data Structures)",
            location: "Erode, India"
        },
        {
            institution: "The Kavery Polytechnic College",
            period: "Jun 2018 – May 2021",
            degree: "Diploma in Electronics & Communication Engineering | Percentage: 87%",
            location: "Salem, India"
        }
    ];

    return (
        <section>
            <h3 className="text-base md:text-lg font-bold text-gray-800 uppercase border-b-2 border-gray-300 mb-1.5 pb-0.5">Education</h3>
            <div className="space-y-2">
                {educationList.map((edu) => (
                    <div key={edu.institution}>
                        <div className="flex flex-col md:flex-row justify-between md:items-baseline">
                            <h4 className="text-xs md:text-sm font-bold text-gray-900">{edu.institution}</h4>
                            <span className="text-xs md:text-sm text-gray-600 font-medium">{edu.period}</span>
                        </div>
                        <div className="flex flex-col md:flex-row justify-between md:items-baseline">
                            <span className="text-xs md:text-sm italic text-gray-700">{edu.degree}</span>
                            <span className="text-xs md:text-sm italic text-gray-600 shrink-0">{edu.location}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Education;
