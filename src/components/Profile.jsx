import React from 'react';

const Profile = () => {
    return (
        <section>
            <h3 className="text-base md:text-lg font-bold text-gray-800 uppercase border-b-2 border-gray-300 mb-1.5 pb-0.5">Professional Summary</h3>
            <p className="text-xs md:text-sm text-gray-700 leading-relaxed text-justify">
                Electronics and Communication Engineering graduate with a strong digital electronics base and hands-on experience in RTL-to-GDSII EDA flows, functional verification, performance evaluation, and data analysis. Basic knowledge of Cadence Virtuoso. Built a web-based VLSI Studio integrating OpenLane/Yosys synthesis, placement &amp; routing, DRC, and 3D silicon layer visualization; developing a UVM verification environment; and built a gate-level logic simulator and deep learning model for 1-bit Massive MIMO evaluated with SNR, BER, and MSE. Applying for the Intern - EDA/CAD Services role at Cadence.
            </p>
        </section>
    );
};

export default Profile;
