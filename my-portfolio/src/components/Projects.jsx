import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import rentRecording from "../assets/rent_recording2.mp4";
import sentraDemo from "../assets/Sentra_Demo.mp4";
import payrollDemo from "../assets/Payroll_Demo.mp4";

const projects = [
  {
    title: "HCDC Sport Rental System",
    desc: "Laravel system for managing school sports equipment rentals",
    media: rentRecording,
    mediaType: "video",
    github: "https://github.com/YojLuengas/sports-gear-rental.git",
  },
  {
    title: "Payroll Management System For Mesh Milktea Shop",
    desc: "Daily time record system for a local milk tea shop",
    media: payrollDemo,
    mediaType: "video",
    github: "https://github.com/YojLuengas/Payroll.git",
  },
  {
    title: "Sentra: Real-Time Monitoring for Academic Integrity",
    desc: "Monitoring system for detecting academic dishonesty with machine learning",
    media: sentraDemo,
    mediaType: "video",
    github: "https://github.com/YojLuengas/Setra-Cheating-Detection.git",
  },
];

export default function Projects() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 0", "1 1"],
  });

  const progress1 = useTransform(scrollYProgress, [0, 1 / 3], [0, 1]);
  const progress2 = useTransform(scrollYProgress, [1 / 3, 2 / 3], [0, 1]);
  const progress3 = useTransform(scrollYProgress, [2 / 3, 1], [0, 1]);

  const textOpacity1 = useTransform(progress1, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const textOpacity2 = useTransform(progress2, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const textOpacity3 = useTransform(progress3, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const clip1 = useTransform(
    progress1,
    [0, 0.2, 0.8, 1],
    ["inset(100%)", "inset(0%)", "inset(0%)", "inset(100%)"]
  );

  const clip2 = useTransform(
    progress2,
    [0, 0.2, 0.8, 1],
    ["inset(100%)", "inset(0%)", "inset(0%)", "inset(100%)"]
  );

  const clip3 = useTransform(
    progress3,
    [0, 0.2, 0.8, 1],
    ["inset(100%)", "inset(0%)", "inset(0%)", "inset(100%)"]
  );

  return (
    <div ref={ref} className="min-h-[400vh] text-white">

      {/* PROJECT 1 */}
      <div className="sticky top-0 h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-12 items-center">

          <motion.div style={{ opacity: textOpacity1 }} className="w-full lg:w-1/2">
            <h3 className="text-5xl lg:text-7xl font-bold mb-6">
              {projects[0].title}
            </h3>

            <p className="text-xl text-gray-300 mb-6 text-justify leading-relaxed">
              {projects[0].desc}
            </p>

            <a
              href={projects[0].github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 bg-white text-black rounded-full font-semibold hover:bg-gray-300 transition pointer-events-auto cursor-pointer z-10"
              style={{ pointerEvents: 'auto' }}
            >
              View on GitHub
            </a>
          </motion.div>

          <div className="w-full lg:w-1/2 h-[400px] lg:h-[500px] relative overflow-hidden rounded-3xl">
            <motion.div style={{ clipPath: clip1 }} className="absolute inset-0">
              {renderMedia(projects[0])}
            </motion.div>
          </div>

        </div>
      </div>

      {/* PROJECT 2 */}
      <div className="sticky top-0 h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-7xl flex flex-col lg:flex-row-reverse gap-12 items-center">

          <motion.div style={{ opacity: textOpacity2 }} className="w-full lg:w-1/2 text-right">
            <h3 className="text-5xl lg:text-7xl font-bold mb-6">
              {projects[1].title}
            </h3>

            <p className="text-xl text-gray-300 mb-6 text-justify leading-relaxed">
              {projects[1].desc}
            </p>

            <a
              href={projects[1].github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 bg-white text-black rounded-full font-semibold hover:bg-gray-300 transition pointer-events-auto cursor-pointer z-10 text-right"
              style={{ pointerEvents: 'auto' }}
            >
              View on GitHub
            </a>
          </motion.div>

          <div className="w-full lg:w-1/2 h-[400px] lg:h-[500px] relative overflow-hidden rounded-3xl">
            <motion.div style={{ clipPath: clip2 }} className="absolute inset-0">
              {renderMedia(projects[1])}
            </motion.div>
          </div>

        </div>
      </div>

      {/* PROJECT 3 */}
      <div className="sticky top-0 h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-12 items-center">

          <motion.div style={{ opacity: textOpacity3 }} className="w-full lg:w-1/2">
            <h3 className="text-5xl lg:text-7xl font-bold mb-6">
              {projects[2].title}
            </h3>

            <p className="text-xl text-gray-300 mb-6 text-justify leading-relaxed">
              {projects[2].desc}
            </p>

            <a
              href={projects[2].github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 bg-white text-black rounded-full font-semibold hover:bg-gray-300 transition pointer-events-auto cursor-pointer z-10"
              style={{ pointerEvents: 'auto' }}
            >
              View on GitHub
            </a>
          </motion.div>

          <div className="w-full lg:w-1/2 h-[400px] lg:h-[500px] relative overflow-hidden rounded-3xl">
            <motion.div style={{ clipPath: clip3 }} className="absolute inset-0">
              {renderMedia(projects[2])}
            </motion.div>
          </div>

        </div>
      </div>

    </div>
  );
}

function renderMedia(project) {
  if (project.mediaType === "video") {
    return (
      <video
        src={project.media}
        autoPlay
        muted
        loop
        playsInline
        className="w-full h-full object-cover"
      />
    );
  }

  return (
    <img
      src={project.media}
      alt={project.title}
      className="w-full h-full object-cover"
    />
  );
}