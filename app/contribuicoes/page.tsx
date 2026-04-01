import Image from "next/image"
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern"
import { Navbar } from "@/components/ui/navbar"

export default function ContribuicoesPage() {
  const backlogMetas = [
    "Aprender a integrar pipelines de CI/CD entre ambientes (dev, homologação e produção)",
    "Estudar arquitetura hexagonal",
    "Contribuir com a comunidade de seguros",
    "Aprender na prática observabilidade, alertas e análise de incidentes com Datadog",
    "Aprimorar práticas de testes automatizados e cobertura de código",
    "..."
  ]

  const metasEmAndamento = [
    "Participar de comunidades de tecnologia do Itaú",
    "Estudando para a AWS Certified Developer - Associate",
    "Após o primeiro 1:1 atualizar backlog metas e metas em andamento",
    "..."
  ]

  const metasAlcancadas = [

    "Automatizou códigos dos sistemas de war room",
    "Criou a arquitetura do agente de inteligência artificial de análise de incidentes",
    "Reestruturou códigos da squad com DevSecOps e seguindo boas práticas",
    "Atuou com ETL e tratamento de dados",
    "Desenvolveu serviços em AWS",
    "Concluiu os cursos preparatórios para a comunidade de seguros",
    "Tirou a certificação AWS Certified Cloud Practitioner",
     "Tirou a certificação AWS Scrum Fundamentals Certified",
  ]

  const certificationCards = {
    obtidas: [
      {
        title: "Scrum Fundamentals Certified",
        issuer: "SCRUMstudy",
        year: "2026",
        image: "/certifications/scrum-fundamentals-certified.png",
      },
      {
        title: "AWS Certified Cloud Practitioner",
        issuer: "Amazon Web Services",
        year: "2026",
        image: "/certifications/aws-cloud-practitioner.png",
        verifyUrl:
          "https://www.credly.com/earner/earned/badge/bee367d6-c106-4300-aa7c-0a35af2517c4",
      },
    ],
    planejadas: [
      {
        title: "AWS Certified Developer - Associate",
        issuer: "Amazon Web Services",
        year: "2026",
        image: "/certifications/aws-certified-developer-associate.png",
      },
      {
        title: "AWS Certified AI Practitioner",
        issuer: "Amazon Web Services",
        year: "2026",
        image: "/certifications/aws-certified-ai-practitioner.png",
      },
      {
        title: "Datadog Fundamentals",
        issuer: "Datadog",
        year: "2026",
        image: "/certifications/datadog-fundamentals.png",
      },
    ],
  }

  return (
    <div className="relative min-h-screen bg-zinc-50 dark:bg-black overflow-hidden">
      <AnimatedGridPattern maxOpacity={0.1} />
      <Navbar />
      
      <main className="relative z-10 flex flex-col w-full p-4 pt-32 md:pt-24 md:p-8">
        <div className="w-full max-w-7xl mx-auto space-y-8 md:space-y-12 py-4 md:py-8">
            <div className="text-center">
              <h1 className="px-4 text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent mb-2 dark:from-orange-400 dark:to-yellow-400">
                Metas
              </h1>
              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400">Este espaço reúne minhas metas, entregas de valor, tecnologias e habilidades em constante evolução ao longo do PDI.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 justify-items-center mt-8 md:mt-10">
            {/* Backlog de Metas */}
            <div className="w-full max-w-sm bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 md:p-6 shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-orange-500 dark:bg-orange-600 inline-block"></span>
                <h2 className="text-base md:text-lg font-bold text-zinc-900 dark:text-white">
                  Backlog de Metas
                </h2>
              </div>
              <ul className="space-y-2">
                {backlogMetas.map((meta, idx) => (
                  <li key={idx} className="flex gap-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                    <span className="text-orange-600 dark:text-orange-400 mt-0.5 flex-shrink-0">
                      ○
                    </span>
                    <span>{meta}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Metas em andamento */}
            <div className="w-full max-w-sm bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 md:p-6 shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500 dark:bg-yellow-600 inline-block"></span>
                <h2 className="text-base md:text-lg font-bold text-zinc-900 dark:text-white">
                  Metas em andamento
                </h2>
              </div>
              <ul className="space-y-2">
                {metasEmAndamento.map((meta, idx) => (
                  <li key={idx} className="flex gap-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                    <span className="text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0">
                      →
                    </span>
                    <span>{meta}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Metas alcançadas */}
            <div className="w-full max-w-sm bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 md:p-6 shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block"></span>
                <h2 className="text-base md:text-lg font-bold text-zinc-900 dark:text-white">
                  Metas Alcançadas
                </h2>
              </div>
              <ul className="space-y-2">
                {metasAlcancadas.map((meta, idx) => (
                  <li key={idx} className="flex gap-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                    <span className="text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0">
                      ✓
                    </span>
                    <span>{meta}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
          <div className="w-full space-y-6 md:space-y-8">
            <div className="text-center">
              <h1 className="px-4 text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent mb-2 dark:from-orange-400 dark:to-yellow-400">
                Certificações
              </h1>
            </div>

            <div>
              <h2 className="text-xl md:text-2xl font-bold text-zinc-900 dark:text-white mb-3">
                Conquistadas
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 justify-items-center max-w-6xl mx-auto">
                {certificationCards.obtidas.map((cert) => (
                  <div
                    key={cert.title}
                    className="w-full max-w-sm min-h-[20rem] bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-lg"
                  >
                    <div className="w-full h-44 flex items-center justify-center overflow-hidden">
                      <Image
                        src={cert.image}
                        alt={cert.title}
                        width={500}
                        height={500}
                        className={`w-full h-full object-contain object-center mix-blend-multiply ${
                          cert.title === "Scrum Fundamentals Certified"
                            ? "scale-85"
                            : "scale-125"
                        }`}
                      />
                    </div>
                    <div className="p-3 md:p-4">
                      <p className="text-xs font-semibold text-green-600 dark:text-green-400 mb-0.5">
                        Conquistada
                      </p>
                      {"verifyUrl" in cert ? (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-base md:text-lg font-bold text-zinc-900 dark:text-white hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
                        >
                          {cert.title}
                        </a>
                      ) : (
                        <h3 className="text-base md:text-lg font-bold text-zinc-900 dark:text-white">
                          {cert.title}
                        </h3>
                      )}
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-tight">
                        {cert.issuer}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-500 mt-1.5">
                        {cert.year}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl md:text-2xl font-bold text-zinc-900 dark:text-white mb-3">
                Certificações planejadas 
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 justify-items-center max-w-6xl mx-auto">
                {certificationCards.planejadas.map((cert) => (
                  <div
                    key={cert.title}
                    className="w-full max-w-sm min-h-[20rem] bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-lg"
                  >
                    <div className="w-full h-44 flex items-center justify-center overflow-hidden">
                      <Image
                        src={cert.image}
                        alt={cert.title}
                        width={500}
                        height={500}
                        className={`w-full h-full object-contain object-center mix-blend-multiply ${
                          cert.title === "Datadog Fundamentals"
                            ? "scale-85"
                            : "scale-125"
                        }`}
                      />
                    </div>
                    <div className="p-3 md:p-4">
                      <p className="text-xs font-semibold text-orange-600 dark:text-orange-400 mb-0.5">
                        Planejada
                      </p>
                      <h3 className="text-base md:text-lg font-bold text-zinc-900 dark:text-white">
                        {cert.title}
                      </h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-tight">
                        {cert.issuer}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-500 mt-1.5">
                        {cert.year}
                      </p>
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
