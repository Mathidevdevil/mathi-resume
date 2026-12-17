import React from 'react';

const Projects = () => {
    const projects = [
        {
            title: "VLSI Studio – OpenLane RTL-to-GDSII Web Platform",
            tech: "Yosys, OpenLane, Node.js/Express, React, Vercel",
            linkLabel: "Live Demo",
            linkHref: "#",
            bullets: [
                "Engineered a browser-based EDA platform supporting end-to-end RTL-to-GDSII flows—covering Yosys logic synthesis, placement & routing, automated DRC, schematic capture, and SPICE transient simulation without local Linux toolchains.",
                "Built an Express-based OpenLane backend service and interactive 3D physical silicon layer viewer synchronized with RTL and gate-level views, enabling GDSII and MAG layout exports."
            ]
        },
        {
            title: "UART UVM Verification (In Progress)",
            tech: "SystemVerilog, UVM, Icarus Verilog, Verilator, EDA Playground",
            bullets: [
                "Building a modular UVM testbench (scoreboards, monitors, sequence items) for a UART design to verify functional behavior against expected protocol timing using open-source simulators."
            ]
        },
        {
            title: "Logic Circuit Simulator and Netlist Parser",
            tech: "C++, Digital Logic, Data Structures",
            bullets: [
                "Built a C++ gate-level simulator (AND, OR, NOT, XOR, NAND, NOR) validating outputs against truth tables, paired with a string-parsing netlist parser to extract topological circuit connectivity."
            ]
        },
        {
            title: "One-Bit Massive MIMO Precoding Using Deep Learning",
            tech: "Final Year Project, PyTorch, Python",
            bullets: [
                "Designed a neural network precoding model with ResNet blocks, depthwise convolution, and lightweight attention to mitigate 1-bit quantization noise; evaluated via MSE, SNR, BER, and cosine similarity."
            ]
        },
        {
            title: "Student Performance Prediction",
            tech: "Python, scikit-learn, Pandas, NumPy",
            bullets: [
                "Built a supervised machine learning model achieving ~80% accuracy through exploratory data analysis, data preprocessing, and feature engineering."
            ]
        }
    ];

    return (
        <section>
            <h3 className="text-base md:text-lg font-bold text-gray-800 uppercase border-b-2 border-gray-300 mb-1.5 pb-0.5">Key Projects</h3>
            <div className="space-y-2.5">
                {projects.map((project) => (
                    <div key={project.title}>
                        <div className="flex flex-col md:flex-row justify-between md:items-baseline mb-0.5">
                            <h4 className="text-xs md:text-sm font-bold text-gray-900">
                                {project.title}
                                {project.tech && (
                                    <span className="font-normal italic text-gray-700"> | {project.tech}</span>
                                )}
                            </h4>
                            {project.linkLabel && (
                                <a
                                    href={project.linkHref}
                                    className="text-xs md:text-sm text-gray-700 underline hover:text-black transition shrink-0"
                                >
                                    {project.linkLabel}
                                </a>
                            )}
                        </div>
                        <ul className="list-disc list-outside ml-4 text-xs md:text-sm text-gray-700 space-y-0.5">
                            {project.bullets.map((bullet, idx) => (
                                <li key={idx}>{bullet}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
