import { useEffect, useState } from "react";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { Button } from "../ui/button";

type Props = {
  onNavigate: (sectionId: string) => void;
  onHome: () => void;
};

const links = [
  { id: "sobre", label: "Sobre Mim" },
  { id: "projetos", label: "Projetos" },
  { id: "contato", label: "Entre em Contato" },
];

export function Navbar({ onNavigate, onHome }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <button
          onClick={onHome}
          className="flex flex-col leading-tight text-left"
          aria-label="Ir para o início"
        >
          <span style={{ fontSize: "18px", fontWeight: 600 }}>Paula Almeida</span>
          <span className="text-caption text-muted-foreground" style={{ fontSize: "13px" }}>
            UX/UI Designer
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              {l.label}
            </button>
          ))}
          {/* Substitua o href pelo arquivo do currículo quando disponível. */}
          <Button variant="outline" className="rounded-2xl gap-1.5 border-brand text-brand hover:bg-brand/10 hover:text-brand" asChild>
            <a
              href="https://fax-slaw-64623266.figma.site/"
              target="_blank"
              rel="noreferrer"
              aria-label="Abrir currículo"
            >
              <Download className="size-4" /> Currículo
            </a>
          </Button>
          <Button className="rounded-2xl gap-1" onClick={() => go("contato")}>
            Vamos conversar <ArrowUpRight className="size-4" />
          </Button>
        </nav>

        <button
          className="md:hidden p-2 -mr-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background border-b border-border px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="text-left text-muted-foreground hover:text-foreground"
            >
              {l.label}
            </button>
          ))}
          {/* Substitua o href pelo arquivo do currículo quando disponível. */}
          <Button variant="outline" className="rounded-2xl gap-1.5 w-full border-brand text-brand hover:bg-brand/10 hover:text-brand" asChild>
            <a
              href="https://fax-slaw-64623266.figma.site/"
              target="_blank"
              rel="noreferrer"
              aria-label="Abrir currículo"
            >
              <Download className="size-4" /> Currículo
            </a>
          </Button>
          <Button className="rounded-2xl gap-1 w-full" onClick={() => go("contato")}>
            Vamos conversar <ArrowUpRight className="size-4" />
          </Button>
        </div>
      )}
    </header>
  );
}
