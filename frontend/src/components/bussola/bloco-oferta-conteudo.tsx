import { motion } from "framer-motion";
import {
  Clock,
  DoorOpen,
  Compass,
  CalendarDays,
  NotebookPen,
  History,
} from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, ease: EASE },
};

const MOMENTOS = [
  "ter aquela conversa",
  "mandar a proposta",
  "se expor",
  "mudar de casa",
  "começar aquilo que você vem adiando",
  "se recolher sem se sentir culpada por isso",
];

/**
 * As telas do aplicativo.
 *
 * Não inventei nenhuma: são as do design system do app
 * (bussola-design-system/project/components) — Cover, BigThree,
 * TransitCard, DayScrubber, Diário e Histórico.
 *
 * A ordem é a da pergunta que a pessoa faz, não a do menu: primeiro
 * "o que está acontecendo comigo HOJE", depois o mapa, depois as
 * outras datas, e só então o que ela registra.
 */
const TELAS = [
  {
    icon: Compass,
    title: "A leitura de hoje",
    body: "Você abre e já está lá: o que o céu está fazendo com você agora, e até quando. Cada trânsito vem com a duração e com o nome do que é — porta aberta ou atrito —, não com “energias intensas se aproximam”.",
  },
  {
    icon: DoorOpen,
    title: "Minha Bússola",
    body: "O seu mapa de nascimento montado uma vez e pronto para sempre: o anel do seu céu, o seu Sol, a sua Lua e o seu Ascendente, cada um com a frase que resume o que ele faz em você.",
  },
  {
    icon: CalendarDays,
    title: "Qualquer data, antes de decidir",
    body: "Arraste até o dia da reunião, da viagem, da conversa. O app lê aquele dia contra o seu mapa antes de você marcar, em vez de explicar depois por que não deu certo.",
  },
  {
    icon: NotebookPen,
    title: "Diário",
    body: "Você anota o que aconteceu e o app guarda ao lado do céu daquele dia. Em poucas semanas você para de acreditar e começa a reconhecer: o seu padrão, escrito por você.",
  },
  {
    icon: History,
    title: "Histórico",
    body: "Toda leitura que você já abriu continua lá, para você voltar e comparar um ciclo com o outro.",
  },
];

export default function BlocoOfertaConteudo() {
  return (
    <section
      aria-label="Tudo que você vai receber"
      className="relative isolate w-full overflow-hidden bg-background pb-20 md:pb-28"
    >
      <div className="relative mx-auto max-w-3xl px-6">
        {/* Um cartão só, porque o produto é um só: o aplicativo.
            Não há bônus, apostila nem aula — se houvesse, estariam aqui. */}
        <motion.div {...fadeUp} className="ds-vidro relative overflow-hidden p-7 sm:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full"
            style={{
              background:
                "radial-gradient(closest-side, color-mix(in oklab, var(--gold) 22%, transparent), transparent 75%)",
            }}
          />

          <div className="relative flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-gold/30 bg-gold/10">
              <Compass className="h-7 w-7 text-gold" />
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold-soft/80">
                O aplicativo
              </p>
              <h3 className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
                Bússola Astrológica
              </h3>
            </div>
          </div>

          <p className="relative mt-6 text-[15.5px] leading-relaxed text-muted-foreground sm:text-base">
            Não é curso, não é apostila e não tem aula para assistir. É um aplicativo que abre no
            seu celular e responde uma pergunta só:{" "}
            <span className="font-semibold text-foreground">
              o que o céu está fazendo comigo agora, e até quando?
            </span>
          </p>

          {/* As telas */}
          <div className="relative mt-8 grid gap-3">
            {TELAS.map((t) => {
              const Icon = t.icon;
              return (
                <div
                  key={t.title}
                  className="flex items-start gap-4 rounded-2xl border border-border/60 bg-background/40 p-5"
                >
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <h4 className="font-display text-lg font-semibold text-foreground">
                      {t.title}
                    </h4>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">
                      {t.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Para que serve, na prática */}
          <div className="relative mt-6 rounded-2xl border border-gold/15 bg-background/40 p-5 sm:p-6">
            <p className="text-[15px] font-semibold text-foreground">
              Você vai saber a hora certa de:
            </p>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {MOMENTOS.map((m) => (
                <li key={m} className="flex items-start gap-2.5 text-[14px] text-muted-foreground">
                  <span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-gold" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.p
          {...fadeUp}
          className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground/80"
        >
          <Clock className="h-3.5 w-3.5 text-gold" />
          Acesso imediato após a confirmação, sem espera.
        </motion.p>
      </div>
    </section>
  );
}
