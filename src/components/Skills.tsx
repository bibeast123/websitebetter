const skills = [
  {
    name: "Languages",
    items: "Java, Python, C/C++, Kotlin, TypeScript, JavaScript, HTML/CSS, SQL",
  },
  {
    name: "Frameworks and libraries",
    items:
      "React, Angular, Node.js, Flask, FastAPI, Selenium, TensorFlow, pandas, NumPy, Matplotlib",
  },
  {
    name: "Platforms and tools",
    items:
      "Kafka, Hadoop, MySQL, Ambari, AWS, Azure Databricks, Kubernetes, Docker, Git",
  },
];

const Skills = () => {
  return (
    <section id="background" className="wrap py-16 sm:py-24">
      <h2 className="section-title">Background</h2>
      <div className="space-y-12 sm:space-y-16">
        <div className="split">
          <h3 className="text-2xl">Education</h3>
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h4 className="text-xl">The University of Texas at Austin</h4>
              <p className="text-muted-foreground">May 2025</p>
            </div>
            <p className="mt-2 leading-relaxed">
              B.S. in Computer Science, Minor in Business. GPA: 3.82
            </p>
          </div>
        </div>

        <div className="split">
          <h3 className="text-2xl">Leadership</h3>
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h4 className="text-xl">President, Nepali Student Association</h4>
              <p className="text-muted-foreground">August 2023 – May 2025</p>
            </div>
            <p className="mt-2 max-w-2xl leading-relaxed">
              Led a 15-member board organizing cultural, networking, and
              fundraising events for 200+ members at UT Austin.
            </p>
          </div>
        </div>

        <div className="split">
          <h3 className="text-2xl">Skills</h3>
          <dl className="max-w-2xl space-y-6">
            {skills.map((group) => (
              <div key={group.name}>
                <dt className="text-muted-foreground">{group.name}</dt>
                <dd className="mt-1 text-lg leading-relaxed">{group.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default Skills;
