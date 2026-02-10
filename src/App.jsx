import React, { useRef } from 'react';
import ResumeHeader from './components/ResumeHeader';
import Profile from './components/Profile';
import Education from './components/Education';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';

function App() {
  const resumeRef = useRef(null);

  const handleDownload = () => {
    const element = resumeRef.current;

    // Check if html2pdf is loaded
    if (typeof window.html2pdf === 'undefined') {
      alert('PDF library not waiting. Falling back to Print mode. Please select "Save as PDF".');
      window.print();
      return;
    }

    const opt = {
      margin: 0,
      filename: 'Mathiyarasu_Arumugam_Resume.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    try {
      window.html2pdf().set(opt).from(element).save().catch(err => {
        console.error('PDF Generation Error:', err);
        // Fallback to print if generation fails
        alert('PDF generation failed. Opening print dialog instead (Select "Save as PDF").');
        window.print();
      });
    } catch (error) {
      console.error('Download Error:', error);
      alert('Error initiating download. Opening print dialog instead.');
      window.print();
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen py-10 print:bg-white print:py-0">
      <div ref={resumeRef} className="max-w-[210mm] mx-auto bg-white shadow-xl print:shadow-none p-4 md:p-10 print:p-0">
        <ResumeHeader />
        <div className="space-y-3">
          <Profile />
          <Education />
          <Experience />
          <Projects />
          <Skills />
        </div>
      </div>

      {/* Download Button */}
      <button
        onClick={handleDownload}
        className="fixed bottom-8 right-8 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition print:hidden z-50 flex items-center gap-2 cursor-pointer"
        title="Download Resume"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
      </button>
    </div>
  );
}

export default App;
