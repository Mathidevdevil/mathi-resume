import React from 'react';

const ResumeHeader = () => {
    return (
        <header className="mb-4 text-center border-b-2 border-gray-300 pb-4">
            <h1 className="text-2xl md:text-4xl font-bold text-gray-900 uppercase tracking-wider mb-1">Mathiyarasu Arumugam</h1>
            <h2 className="text-lg md:text-xl text-gray-700 font-medium mb-2">Graduate Software Engineer</h2>

            <div className="flex flex-wrap justify-center items-center gap-x-4 text-sm text-gray-600">
                <span>Salem, Tamil Nadu</span>
                <span className="text-gray-400">|</span>
                <a href="mailto:mathiyarasuarumugamk@gmail.com" className="hover:text-black transition">mathiyarasuarumugamk@gmail.com</a>
                <span className="text-gray-400">|</span>
                <a href="tel:+919363250852" className="hover:text-black transition">+91 9363250852</a>
                <span className="text-gray-400">|</span>
                <a href="#" className="hover:text-black transition">LinkedIn</a>
                <span className="text-gray-400">|</span>
                <a href="#" className="hover:text-black transition">GitHub</a>
            </div>
        </header>
    );
};

export default ResumeHeader;
