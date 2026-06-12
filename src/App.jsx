export default function App() {
  const skills = {
    Languages: ["Python", "Java", "JavaScript"],
    ML: [
      "NumPy",
      "Pandas",
      "Scikit-Learn",
      "XGBoost",
      "Matplotlib",
      "Seaborn",
    ],
    Web: ["React", "Node.js", "Express", "MongoDB"],
    Tools: ["Git", "GitHub", "Streamlit"],
  };

  const projects = [
    {
      title: "Gamer Engagement Predictor",
      description:
        "Machine Learning application that predicts gamer engagement levels using multiclass classification with Random Forest and XGBoost.",
      tech: "Python • Scikit-Learn • XGBoost • Streamlit",
      live:
        "https://studentmarkspredictor-j7mnzmmjdpacf2bsgpo7ma.streamlit.app/",
      github:
        "https://github.com/KanhaiyaDutt/GamerEngagementPredictor",
    },
    {
      title: "WanderLust",
      description:
        "Full-stack accommodation listing platform inspired by Airbnb featuring authentication, reviews, property listings, search, and pricing.",
      tech: "React • Node.js • Express • MongoDB",
      live:
        "https://wander-lust-1-d2uo.onrender.com/listings",
      github:
        "https://github.com/KanhaiyaDutt/Wander_Lust",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <h1 className="text-xl font-bold text-cyan-400">
            Kanhaiya Dutt
          </h1>

          <div className="hidden gap-6 md:flex">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-3xl">
          <p className="mb-3 text-cyan-400">
            Hello, I'm
          </p>

          <h1 className="mb-4 text-5xl font-extrabold md:text-7xl">
            Kanhaiya Dutt
          </h1>

          <h2 className="mb-6 text-2xl text-slate-300">
            Machine Learning Enthusiast • Full Stack Developer
          </h2>

          <p className="mb-8 text-lg text-slate-400">
            Third-year Electronics & Communication Engineering
            student at PEC Chandigarh. Passionate about
            Machine Learning, AI, and building scalable web
            applications.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-black"
            >
              View Projects
            </a>

            <a
              href="mailto:kanhaiyadutt41@gmail.com"
              className="rounded-lg border border-slate-700 px-6 py-3"
            >
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="mx-auto max-w-6xl px-6 py-16"
      >
        <h2 className="mb-8 text-4xl font-bold">
          About Me
        </h2>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
          <p className="leading-8 text-slate-300">
            I am a third-year ECE student at Punjab
            Engineering College (PEC), Chandigarh.
            Currently exploring Machine Learning,
            Artificial Intelligence, Software Engineering,
            and Full-Stack Development.
          </p>

          <p className="mt-4 leading-8 text-slate-300">
            I enjoy building end-to-end solutions—from
            training ML models and deploying them using
            Streamlit to developing complete web
            applications with React, Node.js, and MongoDB.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="mx-auto max-w-6xl px-6 py-16"
      >
        <h2 className="mb-8 text-4xl font-bold">
          Skills
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {Object.entries(skills).map(([category, items]) => (
            <div
              key={category}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
            >
              <h3 className="mb-4 text-xl font-bold text-cyan-400">
                {category}
              </h3>

              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-slate-800 px-4 py-2 text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="mx-auto max-w-6xl px-6 py-16"
      >
        <h2 className="mb-8 text-4xl font-bold">
          Projects
        </h2>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.title}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-8"
            >
              <h3 className="mb-4 text-2xl font-bold">
                {project.title}
              </h3>

              <p className="mb-4 text-slate-300">
                {project.description}
              </p>

              <p className="mb-6 text-cyan-400">
                {project.tech}
              </p>

              <div className="flex gap-4">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg bg-cyan-500 px-4 py-2 font-semibold text-black"
                >
                  Live Demo
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-slate-700 px-4 py-2"
                >
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-8 text-4xl font-bold">
          Education
        </h2>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
          <h3 className="text-2xl font-bold">
            Punjab Engineering College
          </h3>

          <p className="mt-2 text-slate-300">
            B.Tech - Electronics & Communication
            Engineering
          </p>

          <p className="mt-2 text-slate-400">
            Expected Graduation: 2028 | CGPA: 7.5
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="mx-auto max-w-6xl px-6 py-16"
      >
        <h2 className="mb-8 text-4xl font-bold">
          Contact
        </h2>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
          <p className="mb-3">
            📧 Email: kanhaiyadutt41@gmail.com
          </p>

          <p className="mb-3">
            📞 Phone: +91 83609 57672
          </p>

          <p className="mb-6">
            📍 Chandigarh, India
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="https://github.com/KanhaiyaDutt"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-700 px-4 py-2"
            >
              GitHub
            </a>

            <a
              href="https://leetcode.com/u/QsKsC2PUa1/"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-700 px-4 py-2"
            >
              LeetCode
            </a>

            <a
              href="https://in.linkedin.com/in/kanhaiya-dutt-594b03313"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-700 px-4 py-2"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800 py-8 text-center text-slate-500">
        © 2026 Kanhaiya Dutt. Built with React &
        Tailwind CSS.
      </footer>
    </div>
  );
}