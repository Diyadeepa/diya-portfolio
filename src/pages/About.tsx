import profile from "../assets/profile.jpg";
import { FaDownload } from "react-icons/fa";

const About = () => {
  return (
    <div className="bg-black text-white min-h-screen px-6 md:px-16 py-16">
      
      {/* TITLE */}
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-12">
        About <span className="text-purple-400">Me</span>
      </h1>

      <div className="flex flex-col md:flex-row items-center gap-12">
        
        {/* LEFT (IMAGE) */}
        <div className="flex-1 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-purple-500 blur-3xl opacity-30 rounded-full"></div>

            <img
              src={profile}
              alt="Diya"
              className="relative w-64 h-64 md:w-80 md:h-80 object-cover rounded-xl border-2 border-purple-400"
            />
          </div>
        </div>

        {/* RIGHT (TEXT) */}
        <div className="flex-1">
          
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">
            I'm a <span className="text-purple-400">Frontend Developer</span>
          </h2>

          <p className="text-gray-400 mb-6">
            I am a passionate MERN stack learner who enjoys building modern,
            responsive and user-friendly web applications. I love solving real-world
            problems and continuously improving my skills.
          </p>

          <p className="text-gray-400 mb-6">
            Currently, I am focusing on mastering React, Node.js, and MongoDB while
            building real-world projects to strengthen my development skills.
          </p>

          {/* SKILLS */}
          <div className="flex flex-wrap gap-3">
            {["React", "JavaScript", "TypeScript", "Node.js", "MongoDB", "Tailwind"].map((skill) => (
              <span
                key={skill}
                className="bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
       <a
  href="/resume.pdf"
  download
  className="inline-flex items-center mt-6 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:opacity-90 transition transform hover:scale-105"
>
  <FaDownload className="mr-2" />
  Download Resume
</a>

        </div>
      </div>
    </div>
  );
};

export default About;