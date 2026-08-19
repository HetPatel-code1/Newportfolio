import React from 'react';
import { X, Download, Printer, ExternalLink, Mail, Phone, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-4xl bg-white text-slate-900 rounded-3xl shadow-2xl overflow-hidden my-8 border border-slate-200">
        
        {/* Top Action Bar */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between no-print">
          <div className="flex items-center gap-2 font-bold text-lg">
            <span>Het Bhut - Resume</span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/Het_Bhut_Resume.pdf"
              download="Het_Bhut_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-white shadow-md transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </a>
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>Print</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Sheet Content (Exact format as uploaded PDF) */}
        <div className="p-8 sm:p-12 font-sans space-y-6 text-slate-900 text-sm max-h-[80vh] overflow-y-auto print:max-h-none print:p-0">
          
          {/* Header */}
          <div className="text-center border-b pb-4 space-y-1">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Het Bhut
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-slate-600 font-medium pt-1">
              <span>+91-7861900411</span>
              <span>|</span>
              <a href="mailto:hetpatel3044@gmail.com" className="text-blue-600 hover:underline">
                hetpatel3044@gmail.com
              </a>
              <span>|</span>
              <span>Rajkot, Gujarat</span>
            </div>
          </div>

          {/* Career Objective */}
          <div className="space-y-1.5">
            <h2 className="text-base font-bold text-slate-900 uppercase tracking-wide border-b border-slate-300 pb-1">
              Career Objective
            </h2>
            <p className="text-slate-700 leading-relaxed text-xs sm:text-sm">
              Motivated BCA student with hands-on experience as a Flutter Developer Intern and a strong foundation in web and mobile application development. Seeking an opportunity to contribute to innovative projects while enhancing my skills in Flutter, Firebase, React, and modern development technologies.
            </p>
          </div>

          {/* Education */}
          <div className="space-y-2">
            <h2 className="text-base font-bold text-slate-900 uppercase tracking-wide border-b border-slate-300 pb-1">
              Education
            </h2>
            <div className="space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between items-baseline font-semibold text-slate-900">
                <div>
                  <span>Bachelor of Computer Application (BCA)</span> - <span className="text-slate-600 font-normal">Darshan University, Rajkot</span>
                </div>
                <div className="text-right shrink-0">
                  <span>(2023 - 2026) | CGPA: 7.78</span>
                </div>
              </div>

              <div className="flex justify-between items-baseline text-slate-800">
                <div>
                  <span>Higher Secondary Certificate (HSC-2023)</span> - <span className="text-slate-600 font-normal">Uma Vidhya Sankul</span>
                </div>
                <div className="text-right shrink-0 font-semibold">
                  <span>70%</span>
                </div>
              </div>

              <div className="flex justify-between items-baseline text-slate-800">
                <div>
                  <span>Secondary School Certificate (SSC-2021)</span> - <span className="text-slate-600 font-normal">Uma Vidhya Sankul</span>
                </div>
                <div className="text-right shrink-0 font-semibold">
                  <span>76%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="space-y-1.5">
            <h2 className="text-base font-bold text-slate-900 uppercase tracking-wide border-b border-slate-300 pb-1">
              Technical Skills
            </h2>
            <div className="space-y-1 text-xs sm:text-sm text-slate-800">
              <p><strong>Programming:</strong> C, Python, Dart, Java, Data Structures (DS)</p>
              <p><strong>Web Development:</strong> HTML, CSS, Bootstrap, PHP, JavaScript, React</p>
              <p><strong>App Development:</strong> Flutter Framework (Android & iOS)</p>
              <p><strong>Database:</strong> MySQL, SQLite, MSSQL, Cloud Firestore / Firebase</p>
              <p><strong>Tools:</strong> Git & GitHub, Android Studio, VS Code, Postman</p>
            </div>
          </div>

          {/* Internship Experience */}
          <div className="space-y-2">
            <h2 className="text-base font-bold text-slate-900 uppercase tracking-wide border-b border-slate-300 pb-1">
              Internship Experience
            </h2>
            <div className="space-y-1 text-xs sm:text-sm">
              <div className="flex justify-between items-baseline font-bold text-slate-900">
                <span>Flutter Developer Intern — King Technology, Rajkot</span>
                <span className="text-slate-600 font-normal text-xs">December 2025 – June 2026</span>
              </div>
              <ul className="list-disc list-inside text-slate-700 space-y-1 pl-1 text-xs sm:text-sm leading-relaxed">
                <li>Completed a 6-month internship as a Flutter Developer Intern.</li>
                <li>Worked on real-world mobile application development and project implementation in Flutter & Dart.</li>
                <li>Gained hands-on experience in Flutter, Dart, UI development, and application workflows.</li>
                <li>Participated in Project Development Training including orientation, practical exposure, and development activities.</li>
                <li>Collaborated with team members and enhanced problem-solving and software development skills.</li>
              </ul>
            </div>
          </div>

          {/* Projects */}
          <div className="space-y-3">
            <h2 className="text-base font-bold text-slate-900 uppercase tracking-wide border-b border-slate-300 pb-1">
              Projects
            </h2>
            
            <div className="space-y-3 text-xs sm:text-sm">
              <div>
                <div className="flex justify-between font-bold text-slate-900">
                  <span>Matrimony App</span>
                  <span className="text-slate-500 font-normal text-xs">Flutter, Dart, SQLite</span>
                </div>
                <p className="text-slate-700 mt-0.5 text-xs">
                  Developed a responsive Matrimony application featuring user registration, user list, favorite users, and About Us section, integrated with a local SQLite database for efficient data management.
                </p>
              </div>

              <div>
                <div className="flex justify-between font-bold text-slate-900">
                  <span>Text Sharing Application</span>
                  <span className="text-slate-500 font-normal text-xs">Flutter, Firebase, Dart</span>
                </div>
                <p className="text-slate-700 mt-0.5 text-xs">
                  Built a real-time text sharing platform that allows users to transfer and access text seamlessly across devices. Integrated Firebase for instant synchronization, secure data management, and efficient communication, providing a fast and reliable user experience.
                </p>
              </div>

              <div>
                <div className="flex justify-between font-bold text-slate-900">
                  <span>Quiz Website</span>
                  <span className="text-slate-500 font-normal text-xs">CSS, JavaScript</span>
                </div>
                <p className="text-slate-700 mt-0.5 text-xs">
                  Designed an interactive quiz platform with dynamic UI elements, text effects, responsive design and also have timer facility for users and 3 modes (Easy, Medium, Hard).
                </p>
              </div>

              <div>
                <div className="flex justify-between font-bold text-slate-900">
                  <span>Movie Download Website</span>
                  <span className="text-slate-500 font-normal text-xs">HTML, CSS, Bootstrap</span>
                </div>
                <p className="text-slate-700 mt-0.5 text-xs">
                  Built a responsive, modern movie download interface that prioritizes usability and avoids frequent redirections, enhancing the overall user experience.
                </p>
              </div>

              <div>
                <div className="flex justify-between font-bold text-slate-900">
                  <span>Restaurant Management Website</span>
                  <span className="text-slate-500 font-normal text-xs">NodeJS, ReactJS, Express, MySQL</span>
                </div>
                <p className="text-slate-700 mt-0.5 text-xs">
                  Built a full-stack Restaurant Management System using Node.js, Express, JavaScript, and MySQL with a responsive front-end (React, HTML, CSS), featuring menu, orders, customer records, and secure role-based authentication.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default ResumeModal;
