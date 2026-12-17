import React from 'react';

const Skills = () => {
    const coreSkills = [
        {
            category: "Electronics & Physical Design",
            items: "Digital electronics, logic design, RTL-to-GDSII flow, floorplanning, placement & routing, DRC, signal and communication systems"
        },
        {
            category: "Verification / HDL",
            items: "Verilog / VHDL (academic, self-study), SystemVerilog and UVM (in progress), Icarus Verilog, Verilator, Yosys, OpenLane, EDA Playground"
        },
        {
            category: "EDA Tools",
            items: "Cadence Virtuoso, LTspice, Electric VLSI, Xilinx Vivado"
        },
        {
            category: "Programming & Web",
            items: "Python, C++, C, SQL, Java, Node.js/Express, React.js; Shell scripting and TCL (learning)"
        },
        {
            category: "Data Analysis & Workflow",
            items: "NumPy, Pandas, scikit-learn, PyTorch (SNR, BER, MSE, Accuracy); Debugging, Root-Cause Analysis, Linux, Git, Agile"
        }
    ];

    return (
        <section>
            <h3 className="text-base md:text-lg font-bold text-gray-800 uppercase border-b-2 border-gray-300 mb-1.5 pb-0.5">Core Skills</h3>
            <ul className="space-y-1 text-xs md:text-sm text-gray-700">
                {coreSkills.map(({ category, items }) => (
                    <li key={category} className="leading-snug">
                        <span className="font-bold text-gray-900">{category}:</span> {items}
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Skills;
