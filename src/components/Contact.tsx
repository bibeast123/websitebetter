import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from "@/lib/links";

const Contact = () => {
  return (
    <section id="contact" className="bg-primary text-primary-foreground">
      <div className="wrap py-16 sm:py-24">
        <h2 className="text-3xl sm:text-4xl">Get in touch</h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-primary-foreground/80">
          Have a question about my work, or just want to connect? Email is the
          best way to reach me.
        </p>
        <a
          href={`mailto:${EMAIL}`}
          className="mt-8 inline-block text-xl font-semibold tracking-tight underline decoration-accent decoration-2 underline-offset-8 hover:decoration-primary-foreground sm:text-4xl"
        >
          {EMAIL}
        </a>
        <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-lg">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
            LinkedIn
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
            GitHub
          </a>
          <a href={RESUME_URL} download className="hover:underline underline-offset-4">
            Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
