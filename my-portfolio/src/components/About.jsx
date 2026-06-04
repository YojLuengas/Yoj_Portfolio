import pic from "../assets/pic.jpg";
import resume from "../assets/Resume.pdf";

export default function About() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-12" data-aos="fade-up">
      
      {/* Left: Image */}
      <div className="flex-shrink-0" data-aos="fade-right">
        <img 
          src={pic} 
          alt="Profile" 
          className="w-80 h-80 lg:w-96 lg:h-96 object-cover rounded-2xl shadow-2xl border-4 border-white/20"
        />
      </div>

      {/* Right: Text */}
      <div className="flex-1 text-left lg:text-left">
        
        <h2 className="text-4xl lg:text-5xl font-bold mb-8" data-aos="fade-up" data-aos-delay="100">
          About Me
        </h2>

        <p
          className="text-xl text-gray-300 leading-relaxed text-justify max-w-2xl"
          data-aos="fade-left"
          data-aos-delay="200"
        >
          I am a BSIT student with a strong passion for learning and continuous growth in the field of technology. 
          I am always eager to explore new concepts, improve my skills, and take on challenges that help me grow as a developer. 
          I enjoy building real-world applications using technologies like React and Laravel, and I am particularly interested 
          in developing systems that solve practical problems, especially web-based platforms.
        </p>

        {/* Resume Button */}
        <div className="mt-8" data-aos="fade-up" data-aos-delay="300">
          <a
            href={resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 transition rounded-xl text-white font-semibold shadow-lg"
          >
            View Resume
          </a>
        </div>

      </div>

    </div>
  );
}