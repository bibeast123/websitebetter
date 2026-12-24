import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Results from "@/components/Results";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Results />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="bg-primary pb-8 text-primary-foreground/70">
        <div className="wrap">
          <p>© {new Date().getFullYear()} Bidhan Devkota</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
