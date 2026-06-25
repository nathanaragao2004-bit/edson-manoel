import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ChevronDown,
  Heart,
  Brain,
  Users,
  Sparkles,
  MapPin,
  
  Phone,
  Clock,
  Instagram,
  ArrowUpRight,
  Quote,
  Calendar,
  Video,
  Home as HomeIcon,
  Star,
} from "lucide-react";
import { Header } from "@/components/site/Header";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import { Reveal } from "@/components/site/Reveal";
import { SITE } from "@/lib/site";
import retrato from "@/assets/edson-retrato.jpg.asset.json";
import palestra from "@/assets/edson-palestra.webp.asset.json";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Edson Manoel — Psicólogo de Adultos e Casais em Foz do Iguaçu | CRP-08/32776" },
      {
        name: "description",
        content:
          "Psicoterapia para adultos e casais em Foz do Iguaçu, presencial e online. +500 vidas atendidas. Agende uma sessão pelo WhatsApp.",
      },
      { property: "og:title", content: "Edson Manoel — Psicologia para Adultos e Casais" },
      {
        property: "og:description",
        content:
          "Espaço de escuta e cuidado para adultos e casais que buscam clareza, equilíbrio e transformação.",
      },
      { property: "og:image", content: retrato.url },
      { name: "twitter:image", content: retrato.url },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <div id="top" className="bg-background text-foreground">
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Sobre />
        <ParaQuem />
        <Servicos />
        <Depoimentos />
        <Faq />
        <Contato />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

/* ----------------------------- HERO ----------------------------- */
function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden">
      <div className="container-editorial grid lg:grid-cols-12 gap-12 items-center">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow flex items-center gap-3">
            <span className="hairline" /> Psicologia Clínica · {SITE.crp}
          </p>
          <h1 className="mt-6 font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-marrom">
            Terapia para <em className="italic text-terracota">adultos e casais</em> que buscam clareza.
          </h1>
          <p className="mt-8 max-w-xl text-base sm:text-lg leading-relaxed text-marrom/75 font-light">
            Acompanhamento psicoterapêutico individual e de casais, presencial em Foz do Iguaçu e
            online para todo o Brasil. Um percurso sereno, ético e profundo — no seu tempo,
            no seu ritmo.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={SITE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-sm bg-marrom px-7 py-4 text-[0.72rem] uppercase tracking-[0.24em] text-cream transition hover:bg-terracota"
            >
              Agendar pelo WhatsApp
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#sobre"
              className="inline-flex items-center gap-3 px-2 py-4 text-[0.72rem] uppercase tracking-[0.24em] text-marrom border-b border-marrom/40 hover:border-terracota hover:text-terracota transition"
            >
              Conhecer o trabalho
            </a>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 max-w-md">
            {[
              { k: "+500", v: "vidas atendidas" },
              { k: "+10", v: "anos de prática" },
              { k: "100%", v: "ético e sigiloso" },
            ].map((s) => (
              <div key={s.v}>
                <p className="font-serif text-3xl text-terracota">{s.k}</p>
                <p className="mt-1 text-xs tracking-wide text-marrom/60">{s.v}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.2} className="lg:col-span-5">
          <div className="relative">
            <div className="absolute -inset-6 bg-nude/30 rounded-sm translate-x-6 translate-y-6" />
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-marrom">
              <img
                src={retrato.url}
                alt="Edson Manoel, psicólogo clínico"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute top-6 right-6 h-16 w-16 border-t border-r border-cream/50" />
              <div className="absolute bottom-6 left-6 h-16 w-16 border-b border-l border-cream/50" />
            </div>
          </div>
        </Reveal>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-marrom/50">
        <span className="text-[0.65rem] uppercase tracking-[0.3em]">Role</span>
        <ChevronDown size={16} className="animate-bounce" />
      </div>
    </section>
  );
}

/* ----------------------------- SOBRE ----------------------------- */
function Sobre() {
  return (
    <section id="sobre" className="py-28 bg-bege/60">
      <div className="container-editorial grid lg:grid-cols-12 gap-16 items-center">
        <Reveal className="lg:col-span-5">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-sm bg-marrom">
              <img
                src={palestra.url}
                alt="Edson Manoel ministrando palestra"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-6 hidden md:block bg-cream p-6 rounded-sm shadow-xl shadow-marrom/10 max-w-[240px] border border-border">
              <p className="eyebrow">CRP</p>
              <p className="mt-2 font-serif text-2xl text-marrom">{SITE.crp}</p>
              <p className="mt-1 text-xs text-muted-foreground">Conselho Regional de Psicologia</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-7">
          <p className="eyebrow flex items-center gap-3">
            <span className="hairline" /> Sobre
          </p>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl leading-[1.1] text-marrom">
            Um caminho construído com escuta, técnica e presença.
          </h2>
          <div className="mt-8 space-y-5 text-marrom/75 leading-relaxed font-light">
            <p>
              Sou Edson Manoel, psicólogo clínico inscrito no {SITE.crp}, dedicado ao
              atendimento de adultos e casais — presencial em Foz do Iguaçu e online para
              todo o Brasil. Já acompanhei mais de 500 pessoas em momentos de transição,
              sofrimento e reconstrução.
            </p>
            <p>
              Minha prática se apoia em fundamentos consistentes da psicoterapia
              contemporânea, sempre respeitando a singularidade de cada história e a
              ética que o cuidado psicológico exige.
            </p>
          </div>

          <figure className="mt-10 border-l-2 border-terracota pl-6">
            <Quote className="text-terracota mb-3" size={20} />
            <blockquote className="font-serif italic text-xl sm:text-2xl text-marrom leading-snug">
              "O encontro terapêutico é, antes de tudo, um espaço onde se pode
              ser inteiro — sem pressa, sem julgamento."
            </blockquote>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------- PARA QUEM --------------------------- */
const AUDIENCE = [
  {
    icon: Heart,
    title: "Ansiedade e angústia",
    desc: "Para quem vive com a sensação constante de aceleração interna ou aperto no peito.",
  },
  {
    icon: Brain,
    title: "Excesso de pensamentos",
    desc: "Quando a mente não desliga e o ruído mental impede descanso e clareza.",
  },
  {
    icon: Users,
    title: "Conflitos no casal",
    desc: "Comunicação travada, repetição de brigas, distanciamento afetivo ou crises de confiança.",
  },
  {
    icon: Sparkles,
    title: "Transições de vida",
    desc: "Mudanças de carreira, relacionamentos, paternidade, luto — momentos de reorganização.",
  },
];

function ParaQuem() {
  return (
    <section id="para-quem" className="py-28">
      <div className="container-editorial">
        <Reveal className="max-w-2xl">
          <p className="eyebrow flex items-center gap-3">
            <span className="hairline" /> Para quem é
          </p>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl leading-[1.1] text-marrom">
            Talvez você se reconheça em algum destes momentos.
          </h2>
        </Reveal>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
          {AUDIENCE.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.08}>
              <div className="group h-full bg-cream p-10 transition-colors duration-500 hover:bg-bege">
                <a.icon
                  size={28}
                  strokeWidth={1.2}
                  className="text-terracota transition-transform duration-500 group-hover:scale-110"
                />
                <h3 className="mt-8 font-serif text-2xl text-marrom">{a.title}</h3>
                <p className="mt-3 text-sm text-marrom/70 leading-relaxed font-light">
                  {a.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- SERVIÇOS ---------------------------- */
const SERVICES = [
  {
    icon: Calendar,
    n: "01",
    title: "Terapia Individual",
    desc: "Acompanhamento psicoterapêutico contínuo, semanal, dedicado exclusivamente a você.",
  },
  {
    icon: Users,
    n: "02",
    title: "Terapia de Casal",
    desc: "Sessões para reabrir o diálogo, reorganizar conflitos e fortalecer o vínculo afetivo.",
  },
  {
    icon: Video,
    n: "03",
    title: "Atendimento Online",
    desc: "Via plataforma segura, com a mesma profundidade e ética da sessão presencial.",
  },
  {
    icon: HomeIcon,
    n: "04",
    title: "Atendimento Presencial",
    desc: "No consultório em Foz do Iguaçu, em um ambiente reservado e acolhedor.",
  },
];

function Servicos() {
  return (
    <section id="servicos" className="py-28 bg-marrom text-cream">
      <div className="container-editorial">
        <Reveal className="max-w-2xl">
          <p className="eyebrow flex items-center gap-3 text-nude">
            <span className="hairline" /> Serviços
          </p>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl leading-[1.1] text-cream">
            Modalidades de cuidado.
          </h2>
          <p className="mt-6 text-cream/70 font-light">
            Cada formato é desenhado para diferentes momentos da vida — o que
            permanece é o compromisso com a sua escuta.
          </p>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-2 gap-6">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <article className="group relative h-full p-10 border border-cream/15 hover:border-terracota transition-colors duration-500">
                <div className="flex items-start justify-between">
                  <s.icon size={28} strokeWidth={1.2} className="text-nude" />
                  <span className="font-serif text-sm text-cream/40">{s.n}</span>
                </div>
                <h3 className="mt-10 font-serif text-3xl text-cream">{s.title}</h3>
                <p className="mt-3 text-sm text-cream/65 leading-relaxed font-light">
                  {s.desc}
                </p>
                <a
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.22em] text-nude hover:text-terracota transition"
                >
                  Saber mais <ArrowUpRight size={14} />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------- DEPOIMENTOS --------------------------- */
const TESTIMONIALS = [
  {
    name: "Paciente",
    role: "Avaliação Google",
    text: "Clínica aconchegante e profissional ótimo.",
  },
  {
    name: "Paciente",
    role: "Avaliação Google",
    text: "Com o incentivo dele, comecei a cuidar da minha saúde e iniciei uma faculdade.",
  },
  {
    name: "Paciente",
    role: "Avaliação Google",
    text: "A clínica é muito aconchegante.",
  },
];

function Depoimentos() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="depoimentos" className="py-28 bg-bege/60">
      <div className="container-editorial">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="eyebrow flex items-center justify-center gap-3">
            <span className="hairline" /> Depoimentos <span className="hairline" />
          </p>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl leading-[1.1] text-marrom">
            O que dizem quem viveu o processo.
          </h2>
        </Reveal>

        <div className="mt-16 max-w-3xl mx-auto">
          <div className="relative min-h-[280px]">
            {TESTIMONIALS.map((t, idx) => (
              <article
                key={idx}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  i === idx ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              >
                <div className="flex justify-center gap-1 text-terracota">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} size={18} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <blockquote className="mt-6 text-center font-serif italic text-2xl sm:text-3xl leading-relaxed text-marrom">
                  "{t.text}"
                </blockquote>
                <div className="mt-8 text-center">
                  <p className="font-serif text-lg text-marrom">{t.name}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mt-1">
                    {t.role}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex items-center justify-center gap-3">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                aria-label={`Depoimento ${idx + 1}`}
                className={`h-[2px] transition-all duration-500 ${
                  i === idx ? "w-10 bg-terracota" : "w-5 bg-marrom/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ FAQ ------------------------------ */
const FAQS = [
  {
    q: "Como funciona a primeira sessão?",
    a: "A primeira sessão é um encontro de conhecimento mútuo, onde você apresenta o que o(a) traz à terapia e juntos avaliamos como podemos seguir. Não há compromisso de continuidade.",
  },
  {
    q: "Qual a duração e frequência das sessões?",
    a: "As sessões têm duração de 50 minutos e acontecem, em geral, semanalmente. A frequência pode ser ajustada conforme a necessidade clínica.",
  },
  {
    q: "Como funciona a terapia de casal?",
    a: "É um espaço para os dois falarem com escuta mediada — focado em comunicação, vínculo e padrões que se repetem. As sessões podem ser presenciais ou online.",
  },
  {
    q: "Atendimento online é tão eficaz quanto o presencial?",
    a: "Sim. Pesquisas atuais mostram equivalência terapêutica entre os dois formatos, desde que haja ambiente adequado e plataforma segura — o que é garantido aqui.",
  },
  {
    q: "Vocês emitem recibo para reembolso?",
    a: "Sim, emito recibos formais que podem ser apresentados ao plano de saúde ou imposto de renda.",
  },
];

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-28 bg-bege/60">
      <div className="container-editorial grid lg:grid-cols-12 gap-12">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow flex items-center gap-3">
            <span className="hairline" /> Dúvidas frequentes
          </p>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl leading-[1.1] text-marrom">
            Esclarecer também é cuidar.
          </h2>
          <p className="mt-6 text-marrom/70 font-light">
            Se sua pergunta não estiver aqui, fale comigo diretamente pelo
            WhatsApp.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-8">
          <div className="divide-y divide-border border-t border-b border-border">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-6 py-6 text-left group"
                  >
                    <span className="font-serif text-lg sm:text-xl text-marrom">
                      {f.q}
                    </span>
                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-terracota transition-transform duration-500 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-500 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100 pb-6" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-marrom/75 font-light leading-relaxed pr-10">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------- CONTATO ---------------------------- */
function Contato() {
  return (
    <section id="contato" className="py-28">
      <div className="container-editorial">
        <Reveal className="text-center max-w-3xl mx-auto">
          <p className="eyebrow flex items-center justify-center gap-3">
            <span className="hairline" /> Contato <span className="hairline" />
          </p>
          <h2 className="mt-5 font-serif text-4xl sm:text-6xl leading-[1.05] text-marrom">
            O primeiro passo pode acontecer{" "}
            <em className="italic text-terracota">hoje</em>.
          </h2>
          <p className="mt-6 text-marrom/75 font-light text-lg">
            Atendimento presencial em Foz do Iguaçu e online para todo o Brasil.
          </p>

          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-4 rounded-sm bg-terracota px-10 py-6 text-sm uppercase tracking-[0.28em] text-cream transition hover:bg-marrom"
          >
            Agendar pelo WhatsApp
            <ArrowUpRight size={18} />
          </a>
        </Reveal>

        <div className="mt-20 grid sm:grid-cols-3 gap-px bg-border border border-border">
          {[
            { icon: MapPin, label: "Localização", value: SITE.addressShort },
            { icon: Clock, label: "Atendimento", value: SITE.hours },
            { icon: Phone, label: "WhatsApp", value: SITE.whatsappDisplay },
          ].map((b) => (
            <div key={b.label} className="bg-cream p-10 text-center">
              <b.icon size={22} strokeWidth={1.2} className="mx-auto text-terracota" />
              <p className="mt-5 eyebrow">{b.label}</p>
              <p className="mt-2 font-serif text-lg text-marrom leading-snug">{b.value}</p>
            </div>
          ))}
        </div>

        <Reveal className="mt-16">
          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 bg-bege/60 p-10 rounded-sm flex flex-col justify-between">
              <div>
                <p className="eyebrow flex items-center gap-3">
                  <span className="hairline" /> Onde estou
                </p>
                <h3 className="mt-5 font-serif text-3xl text-marrom leading-tight">
                  Clínica Iguaçu
                </h3>
                <p className="mt-4 text-marrom/75 font-light leading-relaxed">
                  R. Liverpool, 237 — Campos do Iguaçu<br />
                  Foz do Iguaçu / PR · 85858-060
                </p>
                <p className="mt-4 text-sm text-marrom/65 flex items-center gap-2">
                  <Clock size={14} /> {SITE.hours}
                </p>
              </div>
              <a
                href={SITE.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.24em] text-marrom border-b border-marrom/40 pb-1 self-start hover:text-terracota hover:border-terracota transition"
              >
                Abrir no Google Maps <ArrowUpRight size={14} />
              </a>
            </div>
            <div className="lg:col-span-7 overflow-hidden rounded-sm border border-border min-h-[360px]">
              <iframe
                title="Mapa — Clínica Iguaçu"
                src={SITE.mapsEmbed}
                className="h-full w-full min-h-[360px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------- FOOTER ----------------------------- */
function Footer() {
  return (
    <footer className="bg-marrom text-cream/80">
      <div className="container-editorial py-20 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <p className="font-serif text-3xl text-cream">Edson Manoel</p>
          <p className="mt-2 text-xs uppercase tracking-[0.28em] text-nude">
            Psicologia Clínica · {SITE.crp}
          </p>
          <p className="mt-6 max-w-sm text-sm font-light leading-relaxed text-cream/65">
            Atendimento de adultos e casais — presencial em Foz do Iguaçu e
            online para todo o Brasil.
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="eyebrow text-nude">Navegação</p>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              { label: "Sobre", href: "#sobre" },
              { label: "Serviços", href: "#servicos" },
              { label: "Depoimentos", href: "#depoimentos" },
              { label: "Contato", href: "#contato" },
            ].map((l) => (
              <li key={l.label}>
                <a href={l.href} className="hover:text-terracota transition">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="eyebrow text-nude">Contato</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <Phone size={14} /> {SITE.whatsappDisplay}
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={14} className="mt-1 shrink-0" /> {SITE.addressShort}
            </li>
            <li className="flex items-center gap-3">
              <Clock size={14} /> {SITE.hours}
            </li>
            <li className="flex items-center gap-3">
              <Instagram size={14} />
              <a
                href="https://instagram.com/verbalizeime"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-terracota transition"
              >
                @verbalizeime
              </a>
            </li>

          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-editorial py-6 flex flex-wrap items-center justify-between gap-3 text-xs text-cream/50">
          <p>© {new Date().getFullYear()} Edson Manoel · Todos os direitos reservados.</p>
          <p>{SITE.crp} · Psicólogo Clínico</p>
        </div>
      </div>
    </footer>
  );
}
