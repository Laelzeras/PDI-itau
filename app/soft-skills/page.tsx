import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { Navbar } from "@/components/ui/navbar";

export default function SoftSkillsPage() {
  const developmentItems = [
    {
      title: "Alinhamentos técnicos",
      description: "Troca de conhecimento com a squad para alinhar entregas, dependências, tirar dúvidas e ganhar autonomia.",
      icon: "🤝",
    },
    {
      title: "Observabilidade na prática",
      description: "Desenvolver capacidade analítica de interpretar logs, métricas e alertas para apoiar o time.",
      icon: "📈",
    },
    {
      title: "Comunicação técnica",
      description: "Conseguir explicar de forma clara e objetiva meu código, a solução técnica e o progresso das entregas.",
      icon: "🗣️",
    },
    {
      title: "Protagonismo e autonomia",
      description:
        "Resolver problemas com mais independência, pegando tarefas, ir fazendo sozinha e, se surgir dúvida, buscar apoio da squad.",
      icon: "🚀",
    },
    {
      title: "Comunicação assertiva",
      description:
        "Explicar impedimentos, avanços e alinhamentos de forma objetiva em rituais e alinhamentos técnicos.",
      icon: "🗣️",
    },
    {
      title: "Pensamento sistêmico",
      description:
        "Entender o impacto do que construímos no backend na arquitetura, nas integrações, na observabilidade e no custo da solução.",
      icon: "🧠",
    },
    {
      title: "Colaboração e mentoria",
      description:
        "Aprender o máximo possível com o Matheus e cada membro da squad, compartilhar aprendizados com o time para fortalecer a evolução e pedir feedbacks de melhorias.",
      icon: "🧩",
    },
    {
      title: "Qualidade e responsabilidade",
      description:
        "Manter atenção em qualidade, segurança, organização e entrega com foco no cliente.",
      icon: "🏛️",
    },
  ];

  return (
    <div className="relative min-h-screen bg-zinc-50 dark:bg-black overflow-hidden">
      <AnimatedGridPattern maxOpacity={0.1} />
      <Navbar />

      <main className="relative z-10 flex flex-col w-full p-4 pt-32 md:pt-24 md:p-8">
        <div className="flex items-center justify-center w-full">
          <div className="w-full max-w-4xl space-y-6 md:space-y-8 py-8 md:py-12">
            <div className="text-center">
              <h1 className="px-4 md:p-8 text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent mb-2 dark:from-orange-400 dark:to-yellow-400">
                Soft Skills
              </h1>
              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400">
                Desenvolvimento comportamental voltado ao plano de carreira em backend e observabilidade
              </p>
            </div>

            <div className="space-y-6 md:space-y-8">
              <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 md:p-6 shadow-lg">
                <div className="flex items-center gap-2 mb-5">
                  <span className="w-2.5 h-2.5 rounded-full bg-orange-500 inline-block"></span>
                  <h2 className="text-base md:text-lg font-bold text-zinc-900 dark:text-white">
                    Em desenvolvimento
                  </h2>
                </div>
                <p className="text-xs md:text-sm text-zinc-600 dark:text-zinc-400 mb-5">
                  Itens alinhados à demanda da nova squad.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                  {developmentItems.map((item, index) => (
                    <div
                      key={index}
                      className="bg-zinc-50 dark:bg-zinc-950 rounded-xl border border-zinc-200 dark:border-zinc-800 p-4"
                    >
                      <div className="flex items-start gap-3">
                        <div className="text-xl flex-shrink-0">{item.icon}</div>
                        <div>
                          <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                            {item.title}
                          </p>
                          <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
