import { motion } from "framer-motion";
import { MapPin, Sparkles, CalendarCheck, X } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;

const fadeUp = (i = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.65, ease: EASE, delay: i * 0.08 },
});

/**
 * Como funciona.
 *
 * A versão anterior tinha cinco passos — "acesse o guia", "você vai
 * aprender passo a passo", "com o guia você entende" — e em todos eles
 * quem trabalhava era a pessoa. Essa é a gramática de um curso, e era
 * exatamente o que fazia a seção parecer aula longa.
 *
 * Agora são três, e o que o `quem` marca é a informação de verdade:
 * a pessoa faz UMA coisa, uma vez, em dois minutos. O app faz o resto,
 * todo dia, para sempre. É esse deslocamento do esforço que vende um
 * aplicativo — não a lista de funções.
 */
const PASSOS = [
  {
    Icon: MapPin,
    quem: "você" as const,
    quando: "Uma vez, em 2 minutos",
    title: "Você diz onde e quando nasceu",
    body: "Data, hora e cidade. Só isso. Você não precisa entender nada de astrologia para preencher, e nunca mais vai precisar fazer de novo.",
  },
  {
    Icon: Sparkles,
    quem: "app" as const,
    quando: "Todo dia, sozinho",
    title: "O app cruza o céu de hoje com o seu mapa",
    body: "Enquanto você dorme. Quando abre, o que está mexendo com você já está na primeira tela, com nome e com prazo: até quando dura.",
  },
  {
    Icon: CalendarCheck,
    quem: "você" as const,
    quando: "30 segundos",
    title: "Você lê e decide",
    body: "Hoje é dia de cobrar ou de esperar? Antes de marcar a reunião, arraste até aquele dia e leia. Você sai sabendo, não achando.",
  },
];

const NAO_TEM = [
  "aula para assistir",
  "apostila para ler",
  "termo para decorar",
  "plano de estudo para abandonar em março",
];

export default function BlocoComoFunciona() {
  return (
    <section
      aria-label="Como funciona na prática"
      className="relative isolate w-full overflow-hidden bg-background py-16 md:py-24"
    >
      <div className="relative mx-auto max-w-3xl px-6">
        <motion.div {...fadeUp(0)} className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold-soft/80">
            Quanto trabalho isso te dá
          </p>
          <h2 className="mt-3 font-display text-[2rem] leading-[1.1] text-foreground sm:text-4xl">
            Você faz uma coisa.
            <br />
            <span className="text-gold">O app faz o resto.</span>
          </h2>
        </motion.div>

        <div className="mt-10 flex flex-col gap-4 md:mt-14">
          {PASSOS.map((p, i) => {
            const doApp = p.quem === "app";
            return (
              <motion.div
                key={p.title}
                {...fadeUp(i + 1)}
                className="ds-vidro flex items-start gap-5 p-5 sm:p-6"
                {...(doApp
                  ? {
                      style: {
                        borderColor: "color-mix(in oklab, var(--ds-amber) 38%, transparent)",
                        background:
                          "linear-gradient(168deg, color-mix(in oklab, var(--ds-amber) 7%, transparent) 0%, var(--ds-glass) 70%)",
                      },
                    }
                  : {})}
              >
                <div className="flex flex-col items-center gap-2">
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border"
                    style={{
                      borderColor: doApp
                        ? "color-mix(in oklab, var(--ds-amber) 45%, transparent)"
                        : "var(--ds-glass-border)",
                      background: doApp
                        ? "color-mix(in oklab, var(--ds-amber) 14%, transparent)"
                        : "var(--ds-glass)",
                      color: doApp ? "var(--ds-amber)" : "var(--ds-ink-muted)",
                    }}
                  >
                    <p.Icon className="h-5 w-5" />
                  </span>
                  {/* O rótulo de quem trabalha é o que esta seção tem a
                      dizer. Âmbar = está acontecendo com você sem você. */}
                  <span
                    className="whitespace-nowrap text-[9.5px] font-bold uppercase tracking-[0.16em]"
                    style={{ color: doApp ? "var(--ds-amber)" : "var(--ds-ink-muted)" }}
                  >
                    {doApp ? "o app" : "você"}
                  </span>
                </div>

                <div className="pt-0.5">
                  <span
                    className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                    style={{ color: doApp ? "var(--ds-amber)" : "var(--ds-ink-muted)" }}
                  >
                    {p.quando}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-foreground sm:text-xl">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* O antídoto direto para quem já comprou curso e não terminou. */}
        <motion.div {...fadeUp(4)} className="mt-9 text-center">
          <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            O que não existe aqui dentro
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2.5">
            {NAO_TEM.map((x) => (
              <span
                key={x}
                className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13.5px]"
                style={{
                  borderColor: "var(--ds-glass-border)",
                  background: "var(--ds-glass)",
                  color: "var(--ds-ink-muted)",
                }}
              >
                <X className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--ds-rebel)" }} />
                <span className="line-through decoration-[1px]">{x}</span>
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
