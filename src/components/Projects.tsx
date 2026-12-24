const projects = [
  {
    title: "Austin Wheels",
    description:
      "A full-stack accessibility platform serving 500+ users with real-time information about wheelchair-accessible locations and transportation options in the Greater Austin Area.",
    technologies: ["React", "Flask", "AWS", "SQLAlchemy", "Google Maps API", "Selenium"],
    repoLink: "https://gitlab.com/Bidhan123/austin-wheels",
    repoHost: "GitLab",
  },
  {
    title: "March Madness Predictor",
    description:
      "A machine learning model that predicts the outcome of NCAA March Madness matchups with over 62% accuracy, using historical data from Kaggle.",
    technologies: ["Python", "pandas", "NumPy", "Matplotlib"],
    repoLink: "https://github.com/bibeast123/march_madness_predictor",
    repoHost: "GitHub",
  },
  {
    title: "AI Data Optimizer",
    description:
      "A machine learning model with a web front end that recommends internet plans. It helps people optimize their data usage and suggests better plans.",
    technologies: ["Python", "Flask", "HTML/CSS"],
    repoLink: "https://github.com/bibeast123/AI-Data-optimizer",
    repoHost: "GitHub",
  },
  {
    title: "Recell",
    description:
      "A marketplace where people can list, discover and safely dispose of electronics, with secure transactions, user ratings and environmental impact tracking.",
    technologies: ["Angular", "Firebase", "Express", "MongoDB"],
    repoLink: "https://github.com/bibeast123/Recell",
    repoHost: "GitHub",
  },
  {
    title: "Tuner",
    description:
      "Takes in audio from wav files and displays the note being played. Built on a custom operating system with real-time audio processing.",
    technologies: ["C/C++", "Custom OS", "DSP"],
    repoLink: "https://github.com/bibeast123/Tuner",
    repoHost: "GitHub",
  },
  {
    title: "Amazon Price Tracker",
    description:
      "A web scraper that tracks product prices on Amazon and alerts people when a price drops below their target.",
    technologies: ["Python", "Selenium"],
    repoLink: "https://github.com/bibeast123/AmazonPriceTracker",
    repoHost: "GitHub",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="bg-secondary">
      <div className="wrap py-16 sm:py-24">
        <h2 className="section-title">Projects</h2>
        <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.title} className="rule-draw">
              <h3 className="text-2xl">{project.title}</h3>
              <p className="mt-3 max-w-lg leading-relaxed">{project.description}</p>
              <p className="mt-3 text-muted-foreground">
                {project.technologies.join(", ")}
              </p>
              <a
                href={project.repoLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} code on ${project.repoHost}`}
                className="text-link mt-4 inline-block font-medium"
              >
                Code on {project.repoHost}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
