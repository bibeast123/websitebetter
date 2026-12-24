const companies = [
  {
    name: "Visa",
    location: "Austin, TX",
    roles: [
      {
        title: "Software Engineer",
        period: "November 2025 – Present",
        points: [
          "Owned a Kafka onboarding platform (Python, FastAPI, MySQL) from design through testing and demo for **130+ clusters**, cutting information gathering from **days to minutes**.",
          "Automated **10 Hadoop incident types** end to end for SRE teams, cutting **10–30+ minute** manual fixes to seconds; one alert type alone saves an estimated **25+ hours a month**.",
          "Cut Kafka cluster validation latency from **40s to 3s (>90%)** with caching, optimized polling, timeout handling, and progressive rendering.",
          "Co-developed an AI-driven Kafka capacity planning tool at a Visa hackathon, combining telemetry, forecasting, and GenAI recommendations.",
          "Restored visibility to **14 inaccessible clusters** and added actionable error diagnostics for production troubleshooting.",
          "Wrote design and migration documentation and helped onboard two engineers.",
        ],
      },
    ],
  },
  {
    name: "AT&T",
    location: "Dallas, TX",
    roles: [
      {
        title: "Software Engineer",
        period: "June 2025 – November 2025",
        points: [
          "Helped redesign a legacy support platform in Salesforce (Apex, Lightning Web Components), moving from table-based to card-based views to modernize the experience for customers and service agents.",
          "Contributed to a **30+ second** reduction in handling time per session on a platform with **250,000+ daily interactions** and **80,000 agents**.",
          "Improved performance and UI/UX, with projected annual productivity savings of **$13M+**.",
        ],
      },
      {
        title: "Software Engineer Intern, Generative AI",
        period: "June 2024 – August 2024",
        points: [
          "Built and deployed a Generative AI platform (React, FastAPI, Azure, Databricks) automating tax audit workflows, improving processing speed by **35%**.",
          "Presented Generative AI automation tool to CEO and board, leading to company-wide adoption, with projected annual savings of **$100 million**.",
          "Developed a real-time transcription system (Flask, Python) that reduced call center response latency by **55%** (patent pending).",
        ],
      },
      {
        title: "Software Engineer Intern, Full-Stack",
        period: "June 2023 – August 2023",
        points: [
          "Created a proactive data usage optimizer (Flask, Python), boosting customer retention by **33%** (patent pending).",
          "Extended an internal job board (Angular, Java, SQL, REST APIs), increasing satisfaction by **50%** for **5,000 weekly** unique users.",
        ],
      },
    ],
  },
  {
    name: "Federal Aviation Administration",
    location: "Fort Worth, TX",
    roles: [
      {
        title: "Software Engineer Intern, Data Analytics",
        period: "June 2022 – May 2023",
        points: [
          "Created monthly Tableau dashboards to track **30,000+ clearance activities** for FAA security teams.",
          "Automated FAA document analysis using Python web scraping, identifying **over 3,000 instances** of exclusive language.",
          "Authored a policy recommendation to change the language used in all FAA policies to inclusive language, affecting the agency's **45,000 employees**.",
        ],
      },
    ],
  },
];

// Text between ** marks is shown in bold.
const withBold = (text: string) =>
  text.split("**").map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold">
        {part}
      </strong>
    ) : (
      part
    )
  );

const Experience = () => {
  return (
    <section id="experience" className="wrap py-16 sm:py-24">
      <h2 className="section-title">Experience</h2>
      <div className="space-y-14 sm:space-y-20">
        {companies.map((company) => (
          <div key={company.name} className="split">
            <div className="md:sticky md:top-24 md:self-start">
              <h3 className="text-2xl leading-tight">{company.name}</h3>
              <p className="mt-1 text-muted-foreground">{company.location}</p>
            </div>
            <div className="space-y-12">
              {company.roles.map((role) => (
                <div key={role.period}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h4 className="text-xl">{role.title}</h4>
                    <p className="text-muted-foreground">{role.period}</p>
                  </div>
                  <ul className="mt-4 max-w-2xl list-disc space-y-2.5 pl-5 leading-relaxed marker:text-accent">
                    {role.points.map((point) => (
                      <li key={point}>{withBold(point)}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
