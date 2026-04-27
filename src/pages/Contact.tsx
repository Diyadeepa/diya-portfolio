const Contact = () => {
  return (
    <div className="bg-black text-white min-h-screen px-6 md:px-16 py-16">
      
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Contact <span className="text-purple-400">Me</span>
      </h1>

      <div className="max-w-xl mx-auto bg-gray-900 p-8 rounded-xl shadow-lg border border-gray-800 hover:shadow-purple-500/20 transition">
          <form
    className="flex flex-col gap-6"
    onSubmit={(e) => {
      e.preventDefault();
      alert("Message sent 🚀");
    }}
  >


          {/* NAME */}
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 rounded bg-black border border-gray-700 placeholder-gray-500 focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-500"         />

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Your Email"
            className="p-3 rounded bg-black border border-gray-700 placeholder-gray-500 focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-500"          />

          {/* MESSAGE */}
          <textarea
            placeholder="Your Message"
            rows={5}
           className="p-3 rounded bg-black border border-gray-700 placeholder-gray-500 focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-500"
          />

          {/* BUTTON */}
          <button
  type="submit"
  className="bg-gradient-to-r from-purple-500 to-pink-500 py-3 rounded text-white font-semibold hover:opacity-90 hover:shadow-lg hover:shadow-purple-500/30 transition transform hover:scale-105"
>
  Send Message
</button>
          

          <p className="text-center mt-6 text-gray-400"> Or reach me at{" "}
            <span className="text-purple-400">diyauday21@gmail.com</span>
            </p>

        </form>

      </div>
    </div>
  );
};

export default Contact;