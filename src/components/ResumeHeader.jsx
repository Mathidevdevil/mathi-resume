import React from 'react';

const ResumeHeader = () => {
    return (
        <header className="mb-3 text-center border-b-2 border-gray-300 pb-3">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 uppercase tracking-wider mb-1">Mathiyarasu Arumugam</h1>
            <h2 className="text-sm md:text-base text-gray-700 font-medium mb-1.5">
                Electronics Engineer | EDA/CAD Services | Digital Design, Python
            </h2>

            <div className="flex flex-wrap justify-center items-center gap-x-2 text-xs md:text-sm text-gray-600">
                <span>Salem, Tamil Nadu</span>
                <span className="text-gray-400">|</span>
                <a href="mailto:mathiyarasuarumugamk@gmail.com" className="hover:text-black transition">mathiyarasuarumugamk@gmail.com</a>
                <span className="text-gray-400">|</span>
                <a href="tel:+919159018280" className="hover:text-black transition">+91 9159018280</a>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-x-2 text-xs md:text-sm text-gray-600 mt-1">
                <a href="#" className="underline hover:text-black transition">LinkedIn</a>
                <span className="text-gray-400">|</span>
                <a href="#" className="underline hover:text-black transition">GitHub</a>
                <span className="text-gray-400">|</span>
                <a href="#" className="underline hover:text-black transition">Personal Portfolio</a>
            </div>
        </header>
    );
};

export default ResumeHeader;
