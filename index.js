import { motion } from "framer-motion";

export default function Portfolio() {
  const skills = [
    { name: "Bot Development", level: 80 },
    { name: "Discord Development", level: 80 },
    { name: "Web Development", level: 80 },
    { name: "GFX Design", level: 95 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-blue-900 text-white overflow-x-hidden">
      {/* Hero */}
      <div className="h-screen flex flex-col justify-center items-center text-center">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl font-bold"
        >
          Msty.dev
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 text-lg text-blue-300"
        >
          Bot Developer • Discord Dev • Web Dev • GFX Designer
        </motion.p>
      </div>

      {/* About Section */}
      <section className="py-20 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-blue-800/20 p-8 rounded-2xl backdrop-blur-lg shadow-lg"
        >
          <h2 className="text-3xl font-bold mb-4">About Me</h2>
          <p className="text-blue-200">
            I'm a developer who builds Discord bots, custom servers, websites,
            and high-quality GFX. I focus on clean design, performance, and
            making things look cool.
          </p>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">My Skills</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-black/40 p-6 rounded-2xl shadow-lg"
            >
              <h3 className="text-xl mb-2">{skill.name}</h3>
              <div className="w-full bg-gray-700 rounded-full h-4">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1 }}
                  className="h-4 bg-blue-500 rounded-full"
                />
              </div>
              <p className="mt-2 text-blue-300">{skill.level}%</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Floating Bubbles */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: "100vh", opacity: 0 }}
            animate={{ y: "-10vh", opacity: [0, 1, 0] }}
            transition={{
              duration: Math.random() * 10 + 5,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            className="absolute w-6 h-6 bg-blue-500/30 rounded-full blur-sm"
            style={{ left: `${Math.random() * 100}%` }}
          />
        ))}
      </div>

      {/* Footer */}
      <footer className="text-center py-10 text-blue-400">
        © 2026 Msty.dev
      </footer>
    </div>
  );
}
