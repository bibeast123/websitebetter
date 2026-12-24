import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { RESUME_URL } from "@/lib/links";

const sections = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "background", label: "Background" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Mark the last section whose top has passed the upper third of the screen
  useEffect(() => {
    const update = () => {
      const { innerHeight, scrollY } = window;
      const atBottom =
        innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      const passed = sections.filter(({ id }) => {
        const element = document.getElementById(id);
        return element && element.getBoundingClientRect().top <= innerHeight / 3;
      });
      const current = atBottom ? sections[sections.length - 1] : passed.pop();
      setActive(current?.id ?? "");
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b bg-background">
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#about" className="text-lg font-semibold tracking-tight">
          Bidhan Devkota
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-current={active === section.id ? "location" : undefined}
              className="transition-colors hover:text-accent aria-[current]:text-accent"
            >
              {section.label}
            </a>
          ))}
          <a href={RESUME_URL} download className="text-link font-medium">
            Resume
          </a>
        </nav>

        <button
          type="button"
          className="-mr-2 p-2 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="wrap absolute inset-x-0 top-full flex flex-col border-b bg-background pb-4 md:hidden"
        >
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="py-3 text-lg"
              onClick={() => setOpen(false)}
            >
              {section.label}
            </a>
          ))}
          <a
            href={RESUME_URL}
            download
            className="py-3 text-lg font-medium text-accent"
            onClick={() => setOpen(false)}
          >
            Download resume
          </a>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
