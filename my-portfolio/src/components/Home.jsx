import { useEffect, useState } from "react";

export default function Home() {
  const finalText = "BSIT Student | Web Developer | Tehnical Support";
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890";
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let iteration = 0;

    const interval = setInterval(() => {
      const newText = finalText
        .split("")
        .map((char, index) => {
          if (index < iteration) {
            return finalText[index];
          }
          return letters[Math.floor(Math.random() * letters.length)];
        })
        .join("");

      setDisplayText(newText);

      if (iteration >= finalText.length) {
        clearInterval(interval);
      }

      iteration += 1 / 2; // speed control
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-center w-full">

      <h1 className="text-5xl font-bold mb-4">
        Hi, I'm <span className="text-blue-400">Adcor Ernest Yoj L. Luengas</span>
      </h1>

      <p className="text-gray-400 text-lg mb-6 font-mono tracking-wide">
        {displayText}
      </p>

      <a
        href="#projects"
        className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg transition"
      >
        View My Work
      </a>

    </div>
  );
}