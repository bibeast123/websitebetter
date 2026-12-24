import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from "@/lib/links";

const Hero = () => {
  return (
    <section id="about" className="wrap py-12 sm:py-16 lg:py-20">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_18rem] lg:grid-cols-[1fr_24rem] lg:gap-16">
        <div>
          <h1 className="enter text-5xl leading-none sm:text-6xl lg:text-8xl">
            Bidhan Devkota
          </h1>
          <p className="enter [animation-delay:80ms] mt-6 max-w-xl text-xl leading-relaxed text-muted-foreground sm:text-2xl sm:leading-relaxed">
            I'm a software engineer at Visa in Austin, Texas, where I build
            tools and automation for Kafka and Hadoop. I studied computer
            science at UT Austin.
          </p>
          <div className="enter [animation-delay:160ms] mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 text-lg">
            <a
              href={RESUME_URL}
              download
              className="rounded-md bg-primary px-5 py-3 font-medium text-primary-foreground transition-colors hover:bg-accent"
            >
              Download resume
            </a>
            <a href={`mailto:${EMAIL}`} className="text-link">
              Email
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="text-link">
              LinkedIn
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="text-link">
              GitHub
            </a>
          </div>
        </div>
        <img
          src="/profilePic.jpg"
          alt="Bidhan Devkota"
          className="enter-photo aspect-square w-full max-w-sm rounded-md object-cover object-[62%_50%] md:aspect-[4/5]"
        />
      </div>
    </section>
  );
};

export default Hero;
