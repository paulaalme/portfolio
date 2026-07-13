import { motion } from "motion/react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card } from "../ui/card";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { projects } from "../../data/projects";
import { projectThumbnails } from "../../data/images";
import type { Project } from "../../data/projects";

type Props = {
  project: Project;
  onBack: () => void;
  onOpenProject: (id: string) => void;
};

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5, ease: "easeOut" },
};

function SectionHeading({ step, title }: { step: string; title: string }) {
  return (
    <div className="mb-6">
      <span className="text-brand" style={{ fontSize: "14px", letterSpacing: "0.06em" }}>
        {step}
      </span>
      <h2 className="mt-1" style={{ fontSize: "clamp(24px, 3.5vw, 32px)", fontWeight: 600 }}>
        {title}
      </h2>
    </div>
  );
}

export function CaseStudy({ project, onBack, onOpenProject }: Props) {
  const nextProject = projects[project.index % projects.length]; // next in list, wraps around

  return (
    <main className="pt-16">
      {/* HERO DO PROJETO */}
      <section className="border-b border-border bg-card/50">
        <div className="mx-auto max-w-5xl px-6 pt-16 pb-14">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-10"
          >
            <ArrowLeft className="size-4" /> Voltar aos projetos
          </button>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="text-brand" style={{ fontSize: "14px", letterSpacing: "0.04em" }}>
              {project.category}
            </span>
            <h1
              className="mt-3 max-w-4xl tracking-tight"
              style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 600, lineHeight: 1.1 }}
            >
              {project.title}
            </h1>
            <p className="mt-6 max-w-2xl text-muted-foreground" style={{ fontSize: "18px", lineHeight: 1.6 }}>
              {project.shortDescription}
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
            <MetaItem label="Duração" value={project.duration} />
            <MetaItem label="Papel" value={project.role} />
            <MetaItem label="Equipe" value={project.team} />
            <MetaItem label="Ferramentas" value={project.tools.join(", ")} />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6">
        {/* HERO IMAGE */}
        <motion.div {...fadeUp} className="py-14">
          <ImageWithFallback
            src={projectThumbnails[project.id]}
            alt={`Imagem principal do projeto: ${project.title}`}
            className="w-full aspect-[16/8] object-cover rounded-2xl"
          />
        </motion.div>

        {/* VISÃO GERAL */}
        <motion.section {...fadeUp} className="py-14 border-t border-border">
          <SectionHeading step="01 — Visão Geral" title="Contexto do projeto" />
          <p className="max-w-3xl text-muted-foreground" style={{ fontSize: "17px", lineHeight: 1.7 }}>
            {project.overview}
          </p>
          {!project.hideOverviewImage && (
            <div className="mt-8">
              <ImagePlaceholder label="Espaço para imagem de contexto" />
            </div>
          )}
        </motion.section>

        {/* PROBLEMA */}
        <motion.section {...fadeUp} className="py-14 border-t border-border">
          <SectionHeading step="02 — Problema" title="O desafio a ser resolvido" />
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <p className="text-muted-foreground" style={{ fontSize: "17px", lineHeight: 1.7 }}>
              {project.problem}
            </p>
            {project.problemImage ? (
              <figure>
                <ImageWithFallback
                  src={project.problemImage}
                  alt={project.problemImageCaption ?? "Imagem do problema"}
                  className="w-full rounded-2xl border border-border object-cover"
                />
                {project.problemImageCaption && (
                  <figcaption
                    className="mt-3 text-muted-foreground text-center"
                    style={{ fontSize: "14px" }}
                  >
                    {project.problemImageCaption}
                  </figcaption>
                )}
              </figure>
            ) : (
              <ImagePlaceholder label="Espaço para imagem do problema" aspect="aspect-[4/3]" />
            )}
          </div>
        </motion.section>

        {/* OBJETIVOS */}
        <motion.section {...fadeUp} className="py-14 border-t border-border">
          <SectionHeading step="03 — Objetivos" title="O que buscávamos alcançar" />
          <div className="grid sm:grid-cols-2 gap-4">
            {project.objectives.map((obj, i) => (
              <Card key={obj} className="p-6 rounded-2xl flex gap-4">
                <span
                  className="size-8 rounded-full bg-secondary text-brand flex items-center justify-center shrink-0"
                  style={{ fontSize: "14px", fontWeight: 600 }}
                >
                  {i + 1}
                </span>
                <p style={{ fontSize: "16px", lineHeight: 1.5 }}>{obj}</p>
              </Card>
            ))}
          </div>
        </motion.section>

        {/* PROCESSO — TIMELINE */}
        <motion.section {...fadeUp} className="py-14 border-t border-border">
          <SectionHeading step="04 — Processo" title="A jornada do projeto" />
          <ol className="relative border-l border-border ml-3 mt-8">
            {project.process.map((p, i) => (
              <li key={p.phase} className="mb-10 ml-8 last:mb-0">
                <span className="absolute -left-[9px] flex size-4 items-center justify-center rounded-full bg-brand ring-4 ring-background" />
                <span className="text-muted-foreground" style={{ fontSize: "13px", letterSpacing: "0.06em" }}>
                  ETAPA {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-1" style={{ fontSize: "20px", fontWeight: 600 }}>
                  {p.phase}
                </h3>
                <p className="mt-2 max-w-2xl text-muted-foreground" style={{ fontSize: "16px", lineHeight: 1.6 }}>
                  {p.description}
                </p>
              </li>
            ))}
          </ol>
        </motion.section>

        {/* DESENVOLVIMENTO */}
        <motion.section {...fadeUp} className="py-14 border-t border-border">
          <SectionHeading step="05 — Desenvolvimento" title="Como o projeto foi construído" />
          <div className="space-y-16 mt-8">
            {project.development.map((section) => (
              <div key={section.title} className="max-w-3xl">
                <h3 style={{ fontSize: "24px", fontWeight: 600 }}>{section.title}</h3>
                <p className="mt-4 text-muted-foreground" style={{ fontSize: "16px", lineHeight: 1.7 }}>
                  {section.body}
                </p>
                {section.placeholder && (
                  <div className="mt-6">
                    <ImagePlaceholder label={`Espaço para: ${section.placeholder}`} />
                  </div>
                )}
                {section.flows && (
                  <div className="mt-6 space-y-6">
                    {section.flows.map((flow) => (
                      <div key={flow.href}>
                        <div className="flex items-center justify-between gap-4 mb-3">
                          <h4 style={{ fontSize: "16px", fontWeight: 600 }}>{flow.title}</h4>
                          <Button variant="outline" size="sm" className="rounded-2xl gap-1.5 shrink-0" asChild>
                            <a href={flow.href} target="_blank" rel="noreferrer">
                              Abrir no FigJam <ArrowUpRight className="size-4" />
                            </a>
                          </Button>
                        </div>
                        <ImagePlaceholder label={`Fluxo AS-IS: ${flow.title}`} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.section>

        {/* RESULTADOS */}
        <motion.section {...fadeUp} className="py-14 border-t border-border">
          <SectionHeading step="06 — Resultados" title="Impacto gerado" />
          <p className="max-w-3xl text-muted-foreground" style={{ fontSize: "17px", lineHeight: 1.7 }}>
            {project.results}
          </p>

          {project.kpis && (
            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
              {project.kpis.map((kpi) => (
                <Card key={kpi.label} className="p-6 rounded-2xl">
                  <div className="text-brand" style={{ fontSize: "32px", fontWeight: 600 }}>
                    {kpi.value}
                  </div>
                  <p className="mt-1 text-muted-foreground" style={{ fontSize: "14px" }}>
                    {kpi.label}
                  </p>
                </Card>
              ))}
            </div>
          )}

          {project.chartData && (
            <Card className="mt-8 p-6 md:p-8 rounded-2xl">
              <h3 className="mb-6" style={{ fontSize: "18px", fontWeight: 600 }}>
                {project.chartTitle}
              </h3>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={project.chartData} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                    <XAxis dataKey="name" stroke="var(--muted-foreground)" tickLine={false} axisLine={false} />
                    <YAxis stroke="var(--muted-foreground)" tickLine={false} axisLine={false} />
                    <Tooltip
                      cursor={{ fill: "var(--muted)" }}
                      contentStyle={{
                        background: "var(--card)",
                        border: "1px solid var(--border)",
                        borderRadius: "12px",
                      }}
                    />
                    <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                      {project.chartData.map((entry) => (
                        <Cell key={entry.name} fill="var(--brand)" />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          )}

          {project.deliverables && (
            <div className="mt-8">
              <h3 className="mb-4" style={{ fontSize: "18px", fontWeight: 600 }}>
                Principais Entregas
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {project.deliverables.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4"
                  >
                    <span className="mt-1.5 size-1.5 rounded-full bg-brand shrink-0" />
                    <p className="text-muted-foreground" style={{ fontSize: "15px", lineHeight: 1.5 }}>
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.section>

        {/* APRENDIZADOS */}
        <motion.section {...fadeUp} className="py-14 border-t border-border">
          <SectionHeading step="07 — Aprendizados" title="O que ficou dessa jornada" />
          <p className="max-w-3xl text-muted-foreground" style={{ fontSize: "17px", lineHeight: 1.7 }}>
            {project.learnings}
          </p>
        </motion.section>
      </div>

      {/* PRÓXIMO PROJETO */}
      <section className="border-t border-border bg-card/50">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <span className="text-muted-foreground" style={{ fontSize: "14px", letterSpacing: "0.06em" }}>
            PRÓXIMO PROJETO
          </span>
          <Card
            onClick={() => onOpenProject(nextProject.id)}
            className="group mt-4 cursor-pointer rounded-2xl p-8 md:p-10 hover:shadow-md transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div>
              <Badge variant="secondary" className="rounded-full mb-3" style={{ fontWeight: 400 }}>
                {nextProject.category}
              </Badge>
              <h3
                className="max-w-2xl group-hover:text-brand transition-colors"
                style={{ fontSize: "24px", fontWeight: 600, lineHeight: 1.3 }}
              >
                {nextProject.title}
              </h3>
            </div>
            <Button className="rounded-2xl gap-2 shrink-0">
              Ver Projeto <ArrowUpRight className="size-4" />
            </Button>
          </Card>
        </div>
      </section>
    </main>
  );
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-muted-foreground" style={{ fontSize: "13px", letterSpacing: "0.04em" }}>
        {label}
      </p>
      <p className="mt-1" style={{ fontSize: "16px", fontWeight: 500, lineHeight: 1.4 }}>
        {value}
      </p>
    </div>
  );
}
