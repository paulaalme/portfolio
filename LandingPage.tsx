import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Download,
  Mail,
  Linkedin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card } from "../ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "../ui/carousel";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { projects, skills } from "../../data/projects";
import { projectThumbnails } from "../../data/images";
import heroPortrait from "../../../imports/image-1.png";
import type { Project } from "../../data/projects";

type Props = {
  onOpenProject: (id: string) => void;
};

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.5, ease: "easeOut" },
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 text-brand mb-4">
      <span className="h-px w-8 bg-brand" />
      <span style={{ fontSize: "14px", letterSpacing: "0.08em" }} className="uppercase">
        {children}
      </span>
    </div>
  );
}

export function LandingPage({ onOpenProject }: Props) {
  return (
    <main className="pt-16">
      {/* HERO */}
      <section className="mx-auto max-w-4xl px-6 pt-20 pb-16 md:pt-24 md:pb-20 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-8"
        >
          <ImageWithFallback
            src={heroPortrait}
            alt="Foto de Paula Almeida, UX/UI Designer"
            className="size-20 md:size-24 rounded-full object-cover ring-4 ring-brand/15 shadow-sm"
          />
        </motion.div>

        <motion.div {...fadeUp} className="flex flex-col items-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-secondary text-secondary-foreground px-4 py-1.5 mb-6">
            <Sparkles className="size-4" />
            <span style={{ fontSize: "14px" }}>Disponível para novos desafios</span>
          </div>
          <h1
            style={{ fontSize: "clamp(40px, 6vw, 64px)", fontWeight: 600, lineHeight: 1.05 }}
            className="tracking-tight max-w-3xl"
          >
            Transformo problemas complexos em produtos digitais{" "}
            <span className="text-brand">centrados no usuário</span>.
          </h1>
          <p
            className="mt-6 max-w-xl text-muted-foreground"
            style={{ fontSize: "18px", lineHeight: 1.6 }}
          >
            UX/UI Designer com foco em Product Design, atuando da descoberta à entrega de
            interfaces de alta fidelidade — equilibrando usuários, negócio e viabilidade técnica.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <Button size="lg" className="rounded-2xl gap-2" asChild>
              <a href="#projetos">
                Ver Projetos <ArrowUpRight className="size-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="rounded-2xl gap-2" asChild>
              <a href="#contato">Entre em Contato</a>
            </Button>
          </div>
        </motion.div>
      </section>

      {/* SOBRE MIM */}
      <section id="sobre" className="scroll-mt-20 border-t border-border bg-card/50">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <motion.div {...fadeUp} className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div>
              <SectionLabel>Sobre Mim</SectionLabel>
              <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 600 }} className="max-w-3xl">
                Design orientado por pesquisa, pensamento sistêmico e colaboração
              </h2>
            </div>
            {/* Substitua o href pelo arquivo do currículo quando disponível. */}
            <Button
              variant="outline"
              className="rounded-2xl gap-1.5 shrink-0 border-brand text-brand hover:bg-brand/10 hover:text-brand"
              asChild
            >
              <a
                href="https://fax-slaw-64623266.figma.site/"
                target="_blank"
                rel="noreferrer"
                aria-label="Abrir currículo"
              >
                <Download className="size-4" /> Currículo
              </a>
            </Button>
          </motion.div>

          <motion.div
            {...fadeUp}
            className="mt-12 max-w-3xl space-y-5 text-muted-foreground"
            style={{ fontSize: "18px", lineHeight: 1.7 }}
          >
            <p>
              Designer com experiência na criação de produtos digitais e soluções visuais,
              combinando estratégia, experiência do usuário e design de interfaces para desenvolver
              experiências intuitivas e visualmente consistentes.
            </p>
            <p>
              Minha atuação envolve pesquisa com usuários, Product Discovery, definição de fluxos,
              wireframes e prototipação de interfaces. Atualmente, aprofundo meus conhecimentos em
              UX e Produtos Digitais por meio da prática profissional e da especialização na área.
            </p>
            <p>
              Acredito que um bom design vai além da estética: ele deve resolver problemas reais,
              facilitar a experiência das pessoas e gerar valor para usuários e negócios. É essa
              visão que busco aplicar em cada projeto.
            </p>
          </motion.div>

          {/* Competências */}
          <motion.div {...fadeUp} className="mt-12">
            <h3 className="mb-4 text-foreground" style={{ fontSize: "20px", fontWeight: 600 }}>
              Competências
            </h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="rounded-full px-4 py-2 bg-secondary text-secondary-foreground hover:bg-accent transition-colors"
                  style={{ fontSize: "14px", fontWeight: 400 }}
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROJETOS */}
      <section id="projetos" className="scroll-mt-20">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <motion.div {...fadeUp}>
            <SectionLabel>Projetos</SectionLabel>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 600 }} className="max-w-3xl">
              Projetos selecionados
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl" style={{ fontSize: "18px" }}>
              Cada projeto conta uma história completa: o problema, o processo e o impacto gerado.
            </p>
          </motion.div>

          {/* Desktop: lista empilhada */}
          <div className="mt-12 hidden md:grid gap-8">
            {projects.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                onOpen={() => onOpenProject(project.id)}
              />
            ))}
          </div>

          {/* Mobile: carrossel infinito com autoplay */}
          <div className="mt-12 md:hidden">
            <ProjectsCarousel onOpenProject={onOpenProject} />
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <ContactSection />
    </main>
  );
}

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  return (
    <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: index * 0.05 }}>
      <Card
        onClick={onOpen}
        className="group cursor-pointer overflow-hidden rounded-2xl p-0 hover:shadow-md transition-shadow"
      >
        <div className="grid md:grid-cols-[1fr_1.3fr] md:h-[360px]">
          <div className="relative overflow-hidden">
            <ImageWithFallback
              src={projectThumbnails[project.id]}
              alt={`Thumbnail do projeto: ${project.title}`}
              className="h-56 md:h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
          <div className="p-8 md:p-10 flex flex-col justify-between overflow-hidden">
            <div>
              <div className="flex items-center gap-3">
                <span className="text-brand" style={{ fontSize: "14px", letterSpacing: "0.04em" }}>
                  {project.category}
                </span>
              </div>
              <h3
                className="mt-3 group-hover:text-brand transition-colors"
                style={{ fontSize: "24px", fontWeight: 600, lineHeight: 1.3 }}
              >
                {project.title}
              </h3>
              <p className="mt-4 text-muted-foreground" style={{ fontSize: "16px", lineHeight: 1.6 }}>
                {project.shortDescription}
              </p>
            </div>
            <div className="mt-8 inline-flex items-center gap-2 text-foreground font-medium">
              Ver Projeto
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

function ProjectsCarousel({
  onOpenProject,
}: {
  onOpenProject: (id: string) => void;
}) {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Autoplay: avança sozinho a cada 10s; com loop, volta ao primeiro no fim.
  useEffect(() => {
    if (!api) return;

    const onSelect = () => setSelected(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);

    const start = () => {
      stop();
      timerRef.current = setInterval(() => api.scrollNext(), 10000);
    };
    const stop = () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };

    start();
    // Reinicia o timer quando o usuário interage arrastando.
    api.on("pointerDown", stop);
    api.on("pointerUp", start);

    return () => {
      stop();
      api.off("select", onSelect);
      api.off("pointerDown", stop);
      api.off("pointerUp", start);
    };
  }, [api]);

  return (
    <div>
      <Carousel setApi={setApi} opts={{ loop: true, align: "center" }} className="-mx-2">
        <CarouselContent className="px-2">
          {projects.map((project) => (
            <CarouselItem key={project.id} className="basis-full">
              <ProjectCard
                project={project}
                index={0}
                onOpen={() => onOpenProject(project.id)}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* Indicadores */}
      <div className="mt-6 flex justify-center gap-2">
        {projects.map((project, i) => (
          <button
            key={project.id}
            aria-label={`Ir para o projeto ${i + 1}`}
            onClick={() => api?.scrollTo(i)}
            className={`h-2 rounded-full transition-all ${
              selected === i ? "w-6 bg-brand" : "w-2 bg-border"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

const contacts = [
  {
    icon: Mail,
    label: "E-mail",
    description: "Para propostas e conversas mais detalhadas.",
    action: "paula.lagos987@gmail.com",
    href: "mailto:paula.lagos987@gmail.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    description: "Vamos nos conectar profissionalmente.",
    action: "/in/pauladsg0",
    href: "https://www.linkedin.com/in/pauladsg0/",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    description: "Para um papo rápido e direto.",
    action: "+55 (92) 99489-3552",
    href: "https://wa.me/5592994893552",
  },
];

function ContactSection() {
  return (
    <section id="contato" className="scroll-mt-20 border-t border-border bg-card/50">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <motion.div {...fadeUp} className="max-w-3xl">
          <SectionLabel>Entre em Contato</SectionLabel>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 600 }}>
            Vamos construir algo juntos?
          </h2>
          <p className="mt-4 text-muted-foreground" style={{ fontSize: "18px" }}>
            Estou aberta a oportunidades de Product Design, UX Research e projetos de design de
            produto. Escolha o canal que preferir.
          </p>
        </motion.div>

        <div className="mt-12 divide-y divide-border border-y border-border">
          {contacts.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.06 }}
                className="group block transition-colors hover:bg-accent/40"
              >
                <div className="max-w-3xl mx-auto flex items-center gap-4 sm:gap-5 py-4 sm:py-6">
                  <div className="size-10 sm:size-12 rounded-2xl bg-secondary text-brand flex items-center justify-center shrink-0">
                    <Icon className="size-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-3">
                      <h3 className="text-base sm:text-xl" style={{ fontWeight: 600 }}>
                        {c.label}
                      </h3>
                      <span className="text-muted-foreground truncate" style={{ fontSize: "14px" }}>
                        {c.action}
                      </span>
                    </div>
                    <p className="mt-1 text-muted-foreground" style={{ fontSize: "14px" }}>
                      {c.description}
                    </p>
                  </div>
                  <ArrowUpRight className="size-5 text-muted-foreground shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-foreground" />
                </div>
              </motion.a>
            );
          })}
        </div>

        <footer className="mt-20 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-muted-foreground" style={{ fontSize: "14px" }}>
          <span>© 2026 Paula Almeida — UX/UI Designer</span>
          <span>Feito com foco em pesquisa e acessibilidade.</span>
        </footer>
      </div>
    </section>
  );
}
