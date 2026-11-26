import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;

const fadeUp = (i = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.7, ease: EASE, delay: i * 0.08 },
});

const PARA_VOCE = [
  "Quer parar de decidir no escuro e saber os dias exatos em que o dinheiro, os negócios e os relacionamentos fluem a seu favor.",
  "Já cansou de horóscopo genérico de rede social que fala a mesma coisa para milhões de pessoas.",
  "Sente que trabalha muito e se esforça, mas às vezes parece estar dando murro em ponta de faca na semana errada.",
  "Quer abrir o celular pela manhã e ter uma resposta pronta, direta e com data de início e fim, sem precisar estudar astrologia.",
  "Deseja proteger o seu dinheiro de acordos feitos na hora errada e proteger seus relacionamentos de conversas tidas em dias de curto-circuito.",
  "Quer finalmente dormir em paz entendendo por que certas semanas pesam mais e exatamente em que dia essa pressão vai acabar.",
];

const NAO_E_PRA_VOCE = [
  "Quer fazer um curso teórico longo cheio de apostilas, cálculos e termos técnicos para decorar.",
  "Procura misticismo vago ou acredita que o dinheiro vai cair do céu sem precisar agir quando a sua porta estiver aberta.",
  "Prefere continuar tomando decisões importantes de dinheiro, carreira e amor na base da tentativa e erro.",
];

export default function BlocoParaQuemE() {
  return (
    <section
      aria-label="Para quem é a Bússola Astrológica"
      className="relative isolate w-full overflow-hidden bg-background py-16 md:py-24"
    >
      <div className="relative mx-auto max-w-4xl px-6">
        <motion.h2
          {...fadeUp(0)}
          className="text-center font-display text-[2rem] leading-[1.1] text-foreground sm:text-4xl"
        >
          Para quem é a <span className="text-gold">Bússola Astrológica</span>
        </motion.h2>

        <div className="mt-10 grid gap-5 md:mt-14 md:grid-cols-2">
          <motion.div
            {...fadeUp(1)}
            className="rounded-[22px] border border-gold/22 p-6 sm:p-8"
            style={{
              background:
                "linear-gradient(168deg, color-mix(in oklab, var(--gold) 6%, var(--background)) 0%, var(--background) 100%)",
            }}
          >
            <h3 className="font-body text-sm font-semibold uppercase tracking-[0.2em] text-gold">
              Isso é pra você que...
            </h3>
            <ul className="mt-5 space-y-3.5">
              {PARA_VOCE.map((t) => (
                <li key={t} className="flex items-start gap-3 text-[14.5px] leading-relaxed text-foreground/85">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            {...fadeUp(2)}
            className="rounded-[22px] border border-white/10 bg-background/60 p-6 sm:p-8"
          >
            <h3 className="font-body text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Isso não é pra você que...
            </h3>
            <ul className="mt-5 space-y-3.5">
              {NAO_E_PRA_VOCE.map((t) => (
                <li key={t} className="flex items-start gap-3 text-[14.5px] leading-relaxed text-muted-foreground">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/70" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
