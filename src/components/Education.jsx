import React from 'react';

const Education = () => {
    return (
        <section>
            <h3 className="text-xl font-bold text-gray-800 uppercase border-b-2 border-gray-300 mb-1 pb-1">Education</h3>
            <div className="space-y-4">
                <div>
                    <div className="flex flex-col md:flex-row justify-between md:items-baseline">
                        <h4 className="font-bold text-gray-900">Anna University</h4>
                        <span className="text-sm text-gray-600 font-medium">Aug 2022 – May 2025</span>
                    </div>
                    <div className="flex flex-col md:flex-row justify-between md:items-baseline">
                        <span className="text-sm font-semibold text-gray-800">B.E. Electronics & Communication Engineering</span>
                        <span className="text-sm text-gray-700">CGPA: 7.2</span>
                    </div>
                    <p className="text-sm text-gray-600 italic">Government College of Engineering, Erode.</p>
                </div>

                <div>
                    <div className="flex flex-col md:flex-row justify-between md:items-baseline">
                        <h4 className="font-bold text-gray-900">DOTE</h4>
                        <span className="text-sm text-gray-600 font-medium">June 2018 – May 2021</span>
                    </div>
                    <div className="flex flex-col md:flex-row justify-between md:items-baseline">
                        <span className="text-sm font-semibold text-gray-800">Diploma in Electronics & Communication Engineering</span>
                        <span className="text-sm text-gray-700">Percentage: 87%</span>
                    </div>
                    <p className="text-sm text-gray-600 italic">The Kavery Polytechnic College, Salem.</p>
                </div>
            </div>
        </section>
    );
};

export default Education;
