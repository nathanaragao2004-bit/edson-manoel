import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE } from "@/lib/site";

const NAV = [
  { label: "Sobre", href: "#sobre" },
  { label: "Para quem é", href: "#para-quem" },
  { label: "Serviços", href: "#servicos" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Contato", href: "#contato" },
];


export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-cream/90 backdrop-blur-md border-b border-border/60"
          : "bg-transparent"
      }`}
    >
      <div className="container-editorial flex h-20 items-center justify-between gap-6">
        <a href="#top" className="flex items-baseline gap-2 min-w-0">
          <span className="font-serif text-2xl tracking-tight text-marrom">
            Edson Manoel
          </span>
          <span className="hidden sm:inline text-[0.65rem] uppercase tracking-[0.28em] text-muted-foreground">
            Psicologia
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-9">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-[0.78rem] tracking-[0.12em] text-marrom/80 hover:text-terracota transition-colors"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center rounded-sm bg-marrom px-5 py-3 text-[0.7rem] uppercase tracking-[0.24em] text-cream transition hover:bg-terracota"
          >
            Agendar sessão
          </a>
          <button
            aria-label="Abrir menu"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2 text-marrom"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden bg-cream border-b border-border transition-[max-height] duration-500 ${
          open ? "max-h-[480px]" : "max-h-0"
        }`}
      >
        <nav className="container-editorial flex flex-col gap-1 py-6">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="py-3 text-sm tracking-wide text-marrom border-b border-border/50 last:border-0"
            >
              {n.label}
            </a>
          ))}
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center justify-center rounded-sm bg-marrom px-5 py-3 text-[0.7rem] uppercase tracking-[0.24em] text-cream"
          >
            Agendar sessão
          </a>
        </nav>
      </div>
    </header>
  );
}
