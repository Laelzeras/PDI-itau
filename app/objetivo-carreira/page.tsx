import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { Navbar } from "@/components/ui/navbar";

export default function ObjetivoCarreiraPage() {
  const basePath = [
    {
      role: "Estagiário",
      focus: "Backend | APIs | Observabilidade | Cloud",
      state: "current",
    },
    {
      role: "Júnior",
      focus: "Java | AWS | Arquitetura de Sistemas",
      state: "next_highlight",
    },
    { role: "Pleno", focus: "Microsserviços | CI/CD | Escalabilidade", state: "next" },
    { role: "Sênior", focus: "Arquitetura | Liderança Técnica | Estratégia", state: "next" },
  ];

  return (
    <div className="relative min-h-screen bg-zinc-50 dark:bg-black overflow-hidden">
      <AnimatedGridPattern maxOpacity={0.1} />
      <Navbar />

      <main className="relative z-10 flex flex-col w-full p-4 pt-32 md:pt-24 md:p-8">
        <div className="flex items-center justify-center w-full">
          <div className="w-full max-w-4xl space-y-6 md:space-y-8 py-8 md:py-12">
            {/* Header Section */}
            <div className="text-center mb-8 md:mb-12">
              <h1 className="px-4 md:p-8 text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent mb-2 dark:from-orange-400 dark:to-yellow-400">
                Objetivo de Carreira
              </h1>
              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400">
                Mapeamento de Trajetória Profissional
              </p>
            </div>

            {/* Career Path Timeline */}
            <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 md:p-8 shadow-lg">
              <h3 className="text-xl md:text-2xl font-bold text-zinc-900 dark:text-white mb-6 md:mb-8">
                Objetivo de Carreira
              </h3>
              <p className="max-w-3xl rounded-md border-l-4 border-orange-500 bg-orange-50 px-4 py-3 text-sm text-slate-700">
                Meu objetivo é evoluir continuamente como engenheiro de software,
                fortalecendo minha base em backend, arquitetura de sistemas,
                observabilidade e computação em nuvem. Quero construir soluções
                escaláveis, resilientes e que gerem impacto real para o negócio,
                enquanto desenvolvo maturidade técnica, visão de produto e
                capacidade de colaboração dentro das squads do Itaú.
  
                Tenho grande interesse em tecnologias como Java, AWS, APIs,
                Terraform, Datadog e inteligência artificial aplicada à automação
                de processos. Meu foco é crescer de forma consistente, absorvendo
                conhecimento com o time e transformando aprendizado em entrega.
              </p>
              <p className="mt-4 text-base md:text-lg text-orange-600 dark:text-orange-400 font-semibold mb-6">
                Trilha de Evolução em Engenharia de Software
              </p>
              <div className="space-y-4 md:space-y-5">
                {basePath.map((item, index) => (
                  <div key={item.role} className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                          item.state === "current"
                            ? "bg-green-500 ring-4 ring-green-200 dark:ring-green-900/40"
                            : item.state === "next_highlight"
                              ? "bg-orange-500 ring-4 ring-orange-200 dark:ring-orange-900/40"
                            : "bg-zinc-500"
                        }`}
                      >
                        {index + 1}
                      </div>

                    <div className="pt-1 min-w-0">
                      <p className="text-base md:text-lg font-bold text-zinc-900 dark:text-white">
                        {item.role}
                      </p>
                      <p className="text-xs md:text-sm text-zinc-600 dark:text-zinc-400">
                        Foco: {item.focus}
                      </p>
                    </div>
                    </div>

                    {item.state === "current" && (
                      <span className="mt-1 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full text-xs font-semibold whitespace-nowrap">
                        Posição Atual ✓
                      </span>
                    )}
                    {item.state === "next_highlight" && (
                      <span className="mt-1 px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 rounded-full text-xs font-semibold whitespace-nowrap">
                        Próxima Posição
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* Focus Timeline */}
              <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-zinc-200 dark:border-zinc-800">
                <h4 className="text-lg md:text-xl font-bold text-zinc-900 dark:text-white mb-4 md:mb-6">
                  Carreira em Y (Previsão de Evolução)
                </h4>

                <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 md:p-8 bg-white dark:bg-zinc-900 shadow-lg">
                  <svg
                    viewBox="0 0 420 260"
                    className="w-full h-72 md:h-80"
                    aria-label="Estrutura da carreira em Y"
                  >
                    <line
                      x1="210"
                      y1="220"
                      x2="210"
                      y2="95"
                      className="stroke-zinc-400 dark:stroke-zinc-600"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <line
                      x1="210"
                      y1="95"
                      x2="95"
                      y2="35"
                      className="stroke-zinc-400 dark:stroke-zinc-600"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <line
                      x1="210"
                      y1="95"
                      x2="325"
                      y2="35"
                      className="stroke-zinc-400 dark:stroke-zinc-600"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />

                    <circle cx="210" cy="220" r="6" className="fill-green-500" />
                    <circle cx="210" cy="178" r="6" className="fill-orange-500" />
                    <circle cx="210" cy="136" r="6" className="fill-orange-500" />
                    <circle cx="210" cy="95" r="6" className="fill-orange-500" />
                    <circle cx="95" cy="35" r="6" className="fill-orange-500" />
                    <circle cx="325" cy="35" r="6" className="fill-orange-500" />

                    <text x="228" y="224" className="fill-zinc-700 dark:fill-zinc-200 text-[12px] md:text-[13px] font-medium">
                      Estagiário (atual)
                    </text>
                    <text x="228" y="182" className="fill-zinc-600 dark:fill-zinc-300 text-[11px] md:text-[12px]">
                      Júnior (1 ano e meio)
                    </text>
                    <text x="228" y="140" className="fill-zinc-600 dark:fill-zinc-300 text-[11px] md:text-[12px]">
                      Pleno (2 anos)
                    </text>
                    <text x="228" y="99" className="fill-zinc-700 dark:fill-zinc-200 text-[12px] md:text-[13px] font-medium">
                      Sênior (3 anos)
                    </text>
                    <text x="22" y="28" className="fill-zinc-800 dark:fill-zinc-100 text-[12px] md:text-[13px] font-semibold">
                      Especialista
                    </text>
                    <text x="275" y="28" className="fill-zinc-800 dark:fill-zinc-100 text-[12px] md:text-[13px] font-semibold">
                      Coordenação
                    </text>
                  </svg>

                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
