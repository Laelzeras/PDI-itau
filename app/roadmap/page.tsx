"use client";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { Navbar } from "@/components/ui/navbar";

export default function RoadmapPage() {
  const learningPath = [
    {
      fase: "Fase 1 - Treinamentos e Cursos",
      periodo: "Out - Dez/2025",
      hardSkills: ["Lógica de programação", "Python", "Git e versionamento", "Scrum", "SQL"],
      softSkills: ["Comunicação clara (escrita e verbal)", "Colaboração e trabalho em equipe", "Empatia com usuário e com o time"],
      certificacoes: ["Scrum Fundamentals Certified"],
    },
    {
      fase: "Fase 2 - Aplicação Prática",
      periodo: "Jan - Mar/2026",
      hardSkills: ["Python", "AWS", "Engenharia de Dados e Analytics", "Criação de agentes de inteligência artificial (StackSpot AI, Copilot)"],
      softSkills: ["Inteligência emocional", "Tomada de decisão com contexto de negócio", "Gestão de prioridades e tempo", "Capacidade de dar e receber feedback"],
      certificacoes: ["AWS Certified Cloud Practitioner"],
    },
    {
      fase: "Fase 3 - Nova Jornada de evolução",
      periodo: "Abr - Jun/2026",
      hardSkills: [
        "Pipelines de CI/CD",
        "Clean Code e refatoração sistemática",
        "SOLID",
        "Domain-Driven Design (DDD)",
      ],
      softSkills: [
        "Resolução de problemas com pensamento crítico",
        "Adaptabilidade e aprendizado contínuo",
        "Ownership (senso de dono e responsabilidade)",
        "Sempre perguntar e tirar dúvidas",
      ],
      certificacoes: [
        "Participar de eventos de tecnologia",
        "Colocar em prática tudo que aprender",
      ],
    },
    {
      fase: "Fase 4 - Evolução para o Próximo Ciclo",
      periodo: "Jul - Set/2026",
      hardSkills: ["Em breve..."],
      softSkills: ["Em breve..."],
      certificacoes: ["Em breve..."],
    },
  ];

  const softSkillsBlocks = [
    {
      title: "Já fiz",
      items: [
        {
          icon: "🤝",
          title: "Alinhamentos técnicos",
          description:
            "Troca de conhecimento com a squad para alinhar entregas, dependências, tirar dúvidas e ganhar autonomia.",
        },
        {
          icon: "⚛️",
          title: "Atomic Design",
          description: "Apresentação para outros frontends na comunidade do Command Center.",
        },
        {
          icon: "♿",
          title: "Acessibilidade (Hand Talk)",
          description: "Alinhamento com o time de acessibilidade para implementação do Maya.",
        },
      ],
    },
    {
      title: "Em desenvolvimento",
      items: [
        {
          icon: "📈",
          title: "Observabilidade na prática",
          description:
            "Desenvolver capacidade analítica de interpretar logs, métricas e alertas para apoiar o time.",
        },
        {
          icon: "🚀",
          title: "Protagonismo e Autonomia",
          description:
            "Resolver problemas com mais independência, pegando tarefas, ir fazendo sozinha e se surgir dúvida buscar apoio da squad.",
        },
        {
          icon: "🗣️",
          title: "Comunicação Assertiva em Rituais",
          description:
            "Clareza na exposição de impedimentos e avanços em Dailies e Plannings, focando no valor gerado.",
        },
        {
          icon: "🧠",
          title: "Pensamento Sistêmico",
          description:
            "Entender o impacto do que construímos no backend na arquitetura, nas integrações, na observabilidade e no custo da solução.",
        },
        {
          icon: "🧩",
          title: "Colaboração e mentoria",
          description:
            "Aprender o máximo possível com o Matheus e cada membro da squad, compartilhar aprendizados com o time para fortalecer a evolução e pedir feedbacks de melhorias.",
        },
        {
          icon: "🏛️",
          title: "Cultura Itaú",
          description: "Atitude de Dono, Foco no Cliente e Simplicidade.",
        },
      ],
    },
  ];

  const studiedTechBlocks = [
    {
      title: "Backend ",
      technologies: [
        "Java",
        "Programação Orientada a Objetos",
        "Spring Boot",
        "Spring Security",
        "Spring Data JPA",
        "Spring Cloud",
        "JUnit",
        "Mockito",
        "Testcontainers",
        "Microsserviços",
        "Python",
        "Spring Web",
        "Spring Validation",
        "Spring Actuator",
        "Spring Cache",
        "Flyway",
        "Lombok",
        "Arquitetura Limpa",
        "Hexagonal",
        "DDD",
        "SOLID",
      ],
    },
    {
      title: "Dados e Mensageria",
      technologies: [
        "PostgreSQL",
        "MongoDB",
        "DynamoDB",
        "Banco de Dados NoSQL",
        "Redis",
        "Kafka",
        "RabbitMQ",
      ],
    },
    {
      title: "Cloud e DevOps",
      technologies: [
        "AWS Lambda",
        "AWS (ECS/EKS, S3, IAM)",
        "API Gateway",
        "Docker",
        "CI/CD",
        "Terraform",
        "Git e Versionamento",
        "Insomnia",
        "Postman",
        "Kubernetes",
        "CloudFormation",
        "GitHub Actions",
        "Jenkins",
        "Prometheus",
        "SonarQube",
      ],
    },
    {
      title: "Observabilidade e Operação",
      technologies: ["Observabilidade", "Datadog", "ServiceNow", "OpenTelemetry", "CloudWatch"],
    },
    {
      title: "Fundamentos e Gestão",
      technologies: [
        "Lógica de Programação",
        "Scrum",
        "OKR",
        "Kanban",
        "Design Patterns",
        "Clean Code",
        "TDD",
        "Comunicação Técnica",
      ],
    },
    {
      title: "DevSecOps & Qualidade",
      technologies: [
        "SAST",
        "Análise de dependências (SCA)",
        "Code Review",
        "Cobertura de Testes",
        "Secrets Management",
        "Performance Testing",
        "Debugging & Troubleshooting",
        "Vulnerability Scanning",
      ],
    },
    {
      title: "Dados & IA",
      technologies: [
        "ETL",
        "Visão Computacional",
        "NLP",
        "LLMs",
        "MCP",
        "Google ADK",
        "Agent Development Kit",
        "scikit-learn",
        "TensorFlow",
        "PyTorch",
        "Pandas",
        "NumPy",
        "Matplotlib/Seaborn",
        "LangChain",
        "Hugging Face",
        "OpenAI API",
        "RAG",
        "Apache Spark",
        "BigQuery",
        "Snowflake",
        "Feature Engineering",
        "Model Training & Validation",
        "Data Visualization",
      ],
    },
  ] as const;

  const greenTechs = new Set([
    "Java",
    "Programação Orientada a Objetos",
    "Spring Boot",
    "Spring Cloud",
    "Spring Data JPA",
    "Spring Security",
    "Spring Actuator",
    "Spring Cache",
    "Microsserviços",
    "Python",
    "Swagger/OpenAPI",
    "Spring Web",
    "Spring Validation",
    "Lombok",
    "PostgreSQL",
    "MongoDB",
    "DynamoDB",
    "Banco de Dados NoSQL",
    "AWS Lambda",
    "AWS (ECS/EKS, S3, IAM)",
    "API Gateway",
    "CI/CD",
    "Terraform",
    "Git e Versionamento",
    "Observabilidade",
    "Datadog",
    "OpenTelemetry",
    "Lógica de Programação",
    "Scrum",
    "OKR",
    "Kanban",
    "Comunicação Técnica",
    "Insomnia",
    "Postman",
    "CloudFormation",
    "GitHub Actions",
    "SAST",
    "Análise de dependências (SCA)",
    "Cobertura de Testes",
    "Code Review",
    "Secrets Management",
    "ETL",
    "Visão Computacional",
    "NLP",
    "LLMs",
    "MCP",
    "Google ADK",
    "OpenAI API",
    "scikit-learn",
    "TensorFlow",
    "PyTorch",
    "Pandas",
    "NumPy",
    "Agent Development Kit",
    "Matplotlib/Seaborn",
    "LangChain",
    "Hugging Face",
    "RAG",
    "Snowflake",
    "Model Training & Validation",
    "Data Visualization",
  ]);

  return (
    <div className="relative min-h-screen bg-zinc-50 dark:bg-black overflow-hidden">
      <AnimatedGridPattern maxOpacity={0.1} />
      <Navbar />

      <main className="relative z-10 flex flex-col w-full p-4 pt-32 md:pt-24 md:p-8">
        <div className="flex items-center justify-center w-full">
          <div className="w-full max-w-7xl space-y-6 md:space-y-8 py-8 md:py-12">
            <div className="text-center">
              <h1 className="px-4 md:p-8 text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent mb-2 dark:from-orange-400 dark:to-yellow-400">
                Roadmap de Aprendizado
              </h1>
              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400">
                Learning Path com foco em hard skills, soft skills e certificações
              </p>
            </div>

            <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 md:p-6 shadow-lg">
              <h2 className="text-xl md:text-2xl font-bold text-zinc-900 dark:text-white mb-4">
                Learning Path
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {learningPath.map((item) => (
                  <div
                    key={item.fase}
                    className={`rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 md:p-5 ${
                      item.periodo === "Out - Dez/2025" ||
                      item.periodo === "Jan - Mar/2026"
                        ? "bg-green-50 dark:bg-green-900/20"
                        : item.periodo === "Abr - Jun/2026"
                          ? "bg-orange-50 dark:bg-orange-900/20"
                          : "bg-zinc-50 dark:bg-zinc-950/40"
                    }`}
                  >
                    <p className="text-xs font-semibold text-orange-600 dark:text-orange-400 mb-1">
                      {item.periodo}
                      {item.periodo === "Abr - Jun/2026" && (
                        <span className="text-green-700 dark:text-green-400"> - atual</span>
                      )}
                    </p>
                    <h3 className="text-base md:text-lg font-bold text-zinc-900 dark:text-white mb-3">
                      {item.fase}
                    </h3>

                    <div className="space-y-3 text-sm">
                      <div>
                        <p className="font-semibold text-zinc-800 dark:text-zinc-100">
                          Hard Skills
                        </p>
                        <p className="text-zinc-600 dark:text-zinc-400">
                          {item.hardSkills.join(" • ")}
                        </p>
                      </div>
                      <div>
                        <p className="font-semibold text-zinc-800 dark:text-zinc-100">
                          Soft Skills
                        </p>
                        <p className="text-zinc-600 dark:text-zinc-400">
                          {item.softSkills.join(" • ")}
                        </p>
                      </div>
                      <div>
                        <p className="font-semibold text-zinc-800 dark:text-zinc-100">
                          Objetivo | Certificação alvo
                        </p>
                        <p className="text-zinc-600 dark:text-zinc-400">
                          {item.certificacoes.join(" • ")}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 md:p-6 shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h2 className="text-xl md:text-2xl font-bold text-zinc-900 dark:text-white">
                  Tecnologias 
                </h2>
              </div>

              <div className="mb-5 space-y-1 text-[11px] leading-tight text-zinc-600 dark:text-zinc-400">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                  <span>Verde: Já estudei | trabalhei</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                  <span>Amarelo: Falta estudar</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                {studiedTechBlocks.map((block) => (
                  <div
                    key={block.title}
                    className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 bg-zinc-50 dark:bg-zinc-950/40"
                  >
                    <p className="text-sm font-bold text-zinc-900 dark:text-white mb-3">
                      {block.title}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {block.technologies.map((tech) => (
                        <span
                          key={tech}
                          className={`px-3 md:px-4 py-2 rounded-full text-xs md:text-sm font-medium border ${
                            greenTechs.has(tech)
                              ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border-green-300 dark:border-green-700"
                              : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 border-yellow-300 dark:border-yellow-700"
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
