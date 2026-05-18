import Image from "next/image"
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern"
import { Navbar } from "@/components/ui/navbar"

export default function ContribuicoesPage() {
  const backlogMetas = [
   
  "Aprofundar conhecimentos em arquitetura de sistemas e boas práticas backend",
  "Aprender na prática observabilidade, alertas e análise de incidentes com Datadog",
  "Fortalecer conhecimentos em APIs REST, integração entre sistemas e microsserviços",
  "Desenvolver maior domínio em cloud AWS aplicada ao ambiente corporativo",
  "Evoluir tecnicamente em automação, IA aplicada e produtividade em engenharia",
]
  

  const metasEmAndamento = [
    "Aprender a integrar pipelines de CI/CD entre ambientes corporativos",
  "Contribuir cada vez mais com entregas e melhorias da squad",
  "Aprimorar conhecimentos em observabilidade e monitoramento de aplicações",
  "Praticar Clean Code e organização de código",
  "Fortalecer lógica de backend utilizando Java e Spring Boot",
  "Aplicar conceitos de APIs, automações e integração entre sistemas",
  ]

  const metasAlcancadas = [
    "Participou de comunidades de tecnologia do Itaú",
  "Contribuiu com ideias voltadas à automação e análise de incidentes",
  "Atuou com tratamento e análise de dados",
  "Desenvolveu estudos utilizando AWS e Terraform",
  "Concluiu treinamentos internos voltados à comunidade de seguros",
  "Desenvolveu maior familiaridade com metodologias ágeis e dinâmica de squad",
  "Evoluiu na comunicação técnica e colaboração em equipe",
  ]

  const certificationCards = {
    planejadas: [
      {
        title: "AWS Certified Cloud Practitioner",
        issuer: "Amazon Web Services",
        year: "2026",
        image: "/certifications/aws-cloud-practitioner.png",
        verifyUrl:
          "https://www.credly.com/earner/earned/badge/bee367d6-c106-4300-aa7c-0a35af2517c4",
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

  const badgesItau = [
    {
      title: "Practitioner - D&A Foundation",
      subtitle: "Practitioner - D&A Foundation",
      issuer: "Itaú Unibanco",
      issued: "Emitida 14 de out. de 2025",
      image: "/certifications/image (1).png",
      verifyUrl: "https://www.credly.com/badges/0c986400-bbdc-4400-b3ee-18c9ccd3c411/linked_in?t=t4l639",
    },
  ]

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
            {/* Badges Itaú */}
            <div className="mt-6">
              <h2 className="text-xl md:text-2xl font-bold text-zinc-900 dark:text-white mb-3">
                Badges Itaú
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 justify-items-center max-w-6xl mx-auto">
                {badgesItau.map((badge) => (
                  <div
                    key={badge.title}
                    className="w-full max-w-sm bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-lg"
                  >
                    <div className="w-full h-44 flex items-center justify-center overflow-hidden">
                      <Image
                        src={badge.image}
                        alt={badge.title}
                        width={500}
                        height={500}
                        className="w-full h-full object-contain object-center"
                      />
                    </div>
                    <div className="p-3 md:p-4">
                      <p className="text-xs font-semibold text-green-600 dark:text-green-400 mb-0.5">Badge</p>
                      {badge.verifyUrl ? (
                        <a
                          href={badge.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-base md:text-lg font-bold text-zinc-900 dark:text-white hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
                        >
                          {badge.title}
                        </a>
                      ) : (
                        <h3 className="text-base md:text-lg font-bold text-zinc-900 dark:text-white">{badge.title}</h3>
                      )}
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-tight">{badge.issuer}</p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-500 mt-1.5">{badge.issued}</p>
                      {/* botão 'Verificar' removido - título já linka para verifyUrl */}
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
