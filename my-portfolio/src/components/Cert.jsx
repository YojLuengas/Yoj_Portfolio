import mlPython from '../assets/Machine Learning using Python.pdf';
import pythonDeveloper from '../assets/The Complete Python Developer From Zero to Mastery.pdf';
import cProgramming from '../assets/Learn C Programming, C++ Programming, OOP, Pointers, STL, and Build Real-World Applications..pdf';
import javaFullStack from '../assets/Getting Started with Full Stack Java Development.pdf';
import deepLearning from '../assets/Deep Learning with Tensorflow and Pytorch.pdf';

const certifications = [
  {
    title: "Machine Learning using Python",
    pdf: mlPython,
  },
  {
    title: "The Complete Python Developer From Zero to Mastery",
    pdf: pythonDeveloper,
  },
  {
    title: "Learn C Programming, C++ Programming, OOP, Pointers, STL, and Build Real-World Applications",
    pdf: cProgramming,
  },
  {
    title: "Getting Started with Full Stack Java Development",
    pdf: javaFullStack,
  },
  {
    title: "Deep Learning with Tensorflow and Pytorch",
    pdf: deepLearning,
  },
];

export default function Cert() {
  return (
    <div className="py-20">

      <h2 className="text-3xl font-bold mb-20 text-center">
        Certifications
      </h2>

      {/* SCROLL CONTAINER */}
      <div className="relative h-[400vh]"> 

        {certifications.map((cert, i) => (
          <div
            key={i}
            className="sticky top-24 flex justify-center px-4"
            style={{ zIndex: 10 + i }}
          >
            <div
              className="w-full max-w-3xl bg-gray-900 border border-gray-800 p-8 rounded-2xl shadow-2xl transition-all duration-500"
              style={{
                transform: `scale(${1 - i * 0.02})`,
              }}
            > 

              <h3 className="text-xl font-semibold text-green-400 mb-4">
                {cert.title}
              </h3>

              <iframe 
                src={cert.pdf + '#view=FitH'} 
                className="w-full h-80 object-cover rounded-lg shadow-lg border-0"
                title={cert.title}
                loading="lazy"
              />

              <a 
                href={cert.pdf} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block mt-4 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded text-center transition"
              >
                View Full PDF
              </a>

            </div>
          </div>
        ))}

      </div>

    </div>
  );
}
