import React from 'react';

const Projects = () => {
    return (
        <section>
            <h3 className="text-xl font-bold text-gray-800 uppercase border-b-2 border-gray-300 mb-1 pb-1">Projects</h3>
            <div className="space-y-5">

                <div>
                    <div className="flex flex-col md:flex-row justify-between md:items-baseline mb-1">
                        <h4 className="font-bold text-gray-900">Student Management System</h4>
                    </div>
                    <ul className="list-disc list-outside ml-4 text-sm text-gray-700 space-y-1">
                        <li>Developed a scalable web-based <strong>Student Management System</strong> to efficiently manage and maintain <strong>300+ student records</strong>, including personal and academic details.</li>
                        <li>Implemented <strong>full CRUD (Create, Read, Update, Delete) operations</strong> to enable seamless data handling, validation, and real-time updates.</li>
                        <li>Enhanced <strong>data accuracy</strong>, system reliability, and administrative efficiency by automating record management and reducing manual errors.</li>
                    </ul>
                </div>

                <div>
                    <div className="flex flex-col md:flex-row justify-between md:items-baseline mb-1">
                        <h4 className="font-bold text-gray-900">Online Shopping Website</h4>
                    </div>
                    <ul className="list-disc list-outside ml-4 text-sm text-gray-700 space-y-1">
                        <li>Developed a <strong>responsive e-commerce web application</strong> with product listings and shopping cart functionality using React.</li>
                        <li>Created <strong>reusable and modular UI components</strong>, ensuring clean code structure and smooth user navigation.</li>
                        <li>Ensured <strong>cross-browser and cross-device compatibility</strong> with a focus on modern UI/UX and performance optimization.</li>
                    </ul>
                </div>

                <div>
                    <div className="flex flex-col md:flex-row justify-between md:items-baseline mb-1">
                        <h4 className="font-bold text-gray-900">Student Performance Prediction (Machine Learning)</h4>
                    </div>
                    <ul className="list-disc list-outside ml-4 text-sm text-gray-700 space-y-1">
                        <li>Built a <strong>machine learning model</strong> to predict student academic performance, achieving <strong>around 80% accuracy</strong>.</li>
                        <li>Performed <strong>data preprocessing and feature engineering</strong> to improve model reliability and prediction quality.</li>
                        <li>Analyzed academic performance trends using <strong>Python and data science libraries</strong> to derive meaningful insights.</li>
                    </ul>
                </div>

            </div>
        </section>
    );
};

export default Projects;
