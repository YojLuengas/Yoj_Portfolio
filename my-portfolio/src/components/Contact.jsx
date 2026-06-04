import { FaEnvelope, FaPhone, FaFacebook, FaInstagram } from "react-icons/fa";
import { motion } from "framer-motion";

const iconAnimation = {
  initial: { y: 0 },
  animate: {
    y: [0, -5, 0],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
  whileHover: {
    scale: 1.2,
    rotate: 5,
  },
};

export default function Contact() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-20 text-center" data-aos="fade-up">

      <h2 className="text-4xl font-bold mb-10" data-aos="fade-down">
        Contact Me
      </h2>

      <div className="flex flex-col gap-6 items-center">

        {/* Email */}
        <div className="flex items-center gap-4">
          <motion.div variants={iconAnimation} initial="initial" animate="animate" whileHover="whileHover">
            <FaEnvelope className="text-blue-500 text-2xl" />
          </motion.div>
          <p className="text-white-300 text-lg">
            yojluengas45@gmail.com
          </p>
        </div>

        {/* Phone */}
        <div className="flex items-center gap-4">
          <motion.div variants={iconAnimation} initial="initial" animate="animate" whileHover="whileHover">
            <FaPhone className="text-green-500 text-2xl" />
          </motion.div>
          <p className="text-white-300 text-lg">
            092234532
          </p>
        </div>

        {/* Facebook */}
        <div className="flex items-center gap-4">
          <motion.div variants={iconAnimation} initial="initial" animate="animate" whileHover="whileHover">
            <FaFacebook className="text-blue-600 text-2xl" />
          </motion.div>
          <a href="https://www.facebook.com/yoj.luengas/" target="_blank" rel="noopener noreferrer">
            Yoj Luengas
          </a>
        </div>

        {/* Instagram */}
        <div className="flex items-center gap-4">
          <motion.div variants={iconAnimation} initial="initial" animate="animate" whileHover="whileHover">
            <FaInstagram className="text-pink-500 text-2xl" />
          </motion.div>
          <a href="https://www.instagram.com/yojine.inejoy?igsh=MWg3aGEwMHdxa205OQ==" target="_blank" rel="noopener noreferrer">
            @yojine.enijoy
          </a>
        </div>

      </div>

    </div>
  );
}