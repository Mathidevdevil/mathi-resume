import React from 'react';

const Experience = () => {
    return (
        <section>
            <h3 className="text-xl font-bold text-gray-800 uppercase border-b-2 border-gray-300 mb-1 pb-1">Internship and Training</h3>
            <div className="space-y-6">

                <div>
                    <div className="flex flex-col md:flex-row justify-between md:items-baseline mb-1">
                        <h4 className="font-bold text-gray-900">TVS Training and Services Limited – Chennai</h4>
                        <span className="text-sm text-gray-600 font-medium">June 2024 – July 2024</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-800 mb-2">Machine Learning Trainee</p>
                    <ul className="list-disc list-outside ml-4 text-sm text-gray-700 space-y-1">
                        <li>Applied supervised learning techniques including <strong>regression and classification</strong>.</li>
                        <li>Performed data preprocessing and model evaluation using Python, NumPy, Pandas, and scikit-learn. Worked on real-world datasets to extract meaningful insights.</li>
                        <li>Gained practical exposure to analytical thinking and problem-solving using real-world datasets. Evaluated models using accuracy and performance metrics with <strong>scikit-learn</strong>.</li>
                    </ul>
                </div>

                <div>
                    <div className="flex flex-col md:flex-row justify-between md:items-baseline mb-1">
                        <h4 className="font-bold text-gray-900">Besant Technologies – Bangalore</h4>
                        <span className="text-sm text-gray-600 font-medium">Feb 2025 – July 2025</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-800 mb-2">Full Stack Developer Trainee – Intern</p>
                    <ul className="list-disc list-outside ml-4 text-sm text-gray-700 space-y-1">
                        <li>Developed responsiveness web applications using HTML, CSS, JavaScript, and React.</li>
                        <li>Implemented backend logic using <strong>Java</strong> and integrated <strong>MySQL</strong> databases.</li>
                        <li>Designed and executed <strong>CRUD operations</strong> for real-time data handling.</li>
                        <li>Collaborated in an <strong>Agile</strong> development environment.</li>
                    </ul>
                </div>

            </div>
        </section>
    );
};

export default Experience;
