import profile from "../assets/profile.jpg";

const Home = () => {
  return (
<div className="relative min-h-[90vh] flex flex-col md:flex-row items-center justify-center px-6 bg-black text-white overflow-hidden">
    {/* LEFT SIDE GLOW */}
<div className="absolute top-0 left-0 w-[400px] h-[400px] bg-purple-600 opacity-20 blur-3xl rounded-full"></div>      
     
     <div className="flex-1 text-center md:text-left max-w-xl">
        
        <h1 className="text-4xl md:text-6xl font-bold leading-tight text-white">
  Hi, I'm{" "}
  <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
    Diya U
  </span>{" "}
  👋
</h1>

        <h2 className="text-lg md:text-2xl mt-4 text-gray-300">
          Frontend Developer | MERN Stack Learner
        </h2>

        <p className="mt-6 max-w-lg text-gray-400">
          I build modern, responsive and user-friendly web applications using React,
          Node.js, and MongoDB.
        </p>

        {/* BUTTONS */}
        <div className="mt-8 flex gap-4 justify-center md:justify-start">
          
          {/* PRIMARY */}
         <button className="px-6 py-3 bg-purple-500 text-white rounded-lg shadow hover:bg-purple-600 transition transform hover:scale-105">
  View Projects
</button>

          {/* SECONDARY */}
         <button className="px-6 py-3 border border-purple-400 text-purple-400 rounded-lg hover:bg-purple-500 hover:text-white transition transform hover:scale-105">
  Contact Me
</button>

        </div>

      </div>

      {/* RIGHT SIDE (IMAGE) */}
      <div className="flex-1 flex justify-center mt-10 md:mt-0">
  
  <div className="relative">

    {/* PURPLE GLOW */}
    <div className="absolute inset-0 rounded-full bg-purple-500 blur-3xl opacity-40"></div>

    {/* IMAGE */}
    <img
      src={profile}
      alt="Diya"
      className="relative w-64 h-64 md:w-80 md:h-80 object-cover rounded-full border-4 border-purple-400 shadow-[0_0_50px_rgba(168,85,247,0.8)]"
    />

  </div>

</div>

    </div>
  );
};

export default Home;