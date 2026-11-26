import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  Heart,
  Crown,
  Coins,
  Brain,
  Home,
  Zap,
  ArrowRight,
  Check,
} from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;

type PontoChave = {
  titulo: string;
  texto: string;
};

type AreaBussola = {
  id: string;
  angulo: number;
  centroCurto: string;
  tituloEsfera: string;
  Icon: typeof Compass;
  headline: string;
  subtitulo: string;
  pontos: PontoChave[];
  posStyle: { top: string; left: string };
};

const AREAS: AreaBussola[] = [
  {
    id: "amor",
    angulo: 0,
    centroCurto: "Amor",
    tituloEsfera: "Amor e Relacionamentos",
    Icon: Heart,
    headline: "Clareza para saber quando se aproximar, quando conversar e quando silenciar",
    subtitulo:
      "Em vez de agir no impulso emocional e desgastar quem está ao seu lado, você passa a enxergar o momento real da sua vida afetiva:",
    posStyle: { top: "13%", left: "50%" },
    pontos: [
      {
        titulo: "O timing das conversas delicadas",
        texto:
          "Saiba se o momento favorece diálogo e reconciliação ou se tocar num assunto difícil hoje só vai gerar defesa e desgaste inútil.",
      },
      {
        titulo: "Abertura para novas conexões",
        texto:
          "Identifique os períodos em que seu magnetismo e sua área afetiva estão abertos para encontros que realmente têm futuro.",
      },
      {
        titulo: "Fim dos ciclos repetitivos no amor",
        texto:
          "Entenda o que o seu mapa pede nas relações para parar de cobrar do outro aquilo que é apenas uma fase passageira do seu próprio ciclo.",
      },
    ],
  },
  {
    id: "carreira",
    angulo: 60,
    centroCurto: "Carreira",
    tituloEsfera: "Carreira e Propósito",
    Icon: Crown,
    headline: "Direção para parar de dar murro em ponta de faca e avançar na hora certa",
    subtitulo:
      "Quem cresce de verdade não trabalha o dobro de horas no escuro; age quando o caminho de autoridade e reconhecimento está aberto:",
    posStyle: { top: "31.5%", left: "82%" },
    pontos: [
      {
        titulo: "A hora exata de se posicionar e ousar",
        texto:
          "Veja quando o seu mapa favorece reuniões decisivas, lançamentos, pedidos de promoção ou passos de maior visibilidade profissional.",
      },
      {
        titulo: "Quando mudar de rota vs. quando estruturar",
        texto:
          "Diferencie uma semana de cansaço passageiro do momento real de encerrar um ciclo e dar um salto maior na sua carreira ou negócio.",
      },
      {
        titulo: "Alinhamento com a sua vocação real",
        texto:
          "Tenha clareza de onde colocar sua ambição para construir respeito e resultado sem sentir que está empurrando uma parede todos os dias.",
      },
    ],
  },
  {
    id: "dinheiro",
    angulo: 120,
    centroCurto: "Dinheiro",
    tituloEsfera: "Dinheiro e Prosperidade",
    Icon: Coins,
    headline: "Inteligência prática para aproveitar janelas de ganho e proteger o seu bolso",
    subtitulo:
      "O dinheiro responde a timing. A Bússola mostra quando o seu mapa está aberto para expandir e quando pede cautela total:",
    posStyle: { top: "68.5%", left: "82%" },
    pontos: [
      {
        titulo: "Janelas de fechamento e negociação",
        texto:
          "Saiba os períodos em que sua área financeira está ativada para vender, cobrar o seu valor cheio e fechar acordos com menos resistência.",
      },
      {
        titulo: "Proteção contra decisões financeiras no impulso",
        texto:
          "Identifique os dias de névoa ou revisão em que assinar um contrato, investir ou assumir um custo grande pode virar dor de cabeça.",
      },
      {
        titulo: "Destravamento do seu fluxo material",
        texto:
          "Compreenda como o seu mapa gera riqueza de forma natural para parar de insistir na estratégia errada na semana errada.",
      },
    ],
  },
  {
    id: "autoconhecimento",
    angulo: 180,
    centroCurto: "Clareza",
    tituloEsfera: "Autoconhecimento",
    Icon: Brain,
    headline: "Paz mental de entender o que está acontecendo com você e quando vai passar",
    subtitulo:
      "A maior angústia vem de não saber por que certos dias parecem tão pesados. Quando você enxerga o seu ciclo, a ansiedade dá lugar ao comando:",
    posStyle: { top: "87%", left: "50%" },
    pontos: [
      {
        titulo: "Todo ciclo difícil tem data para acabar",
        texto:
          "Pare de achar que a sua vida travou quando você está apenas atravessando uma pressão curta de poucos dias no seu mapa.",
      },
      {
        titulo: "Decisões tomadas com lucidez, não com medo",
        texto:
          "Reconheça quando sua mente está acelerada ou reativa por um movimento do dia e evite chutar o balde por impulso.",
      },
      {
        titulo: "Domínio sobre o seu próprio padrão",
        texto:
          "Ao registrar seus dias no Diário da Bússola, você passa a enxergar com precisão matemática como cada fase funciona na sua vida.",
      },
    ],
  },
  {
    id: "familia",
    angulo: 240,
    centroCurto: "Família",
    tituloEsfera: "Família e Origens",
    Icon: Home,
    headline: "Segurança para proteger a paz da sua casa e decidir com chão firme",
    subtitulo:
      "Quando a sua base emocional e familiar está em paz, todo o resto anda. Veja o que a Bússola ilumina na sua vida íntima e patrimonial:",
    posStyle: { top: "68.5%", left: "18%" },
    pontos: [
      {
        titulo: "Timing para mudanças, imóveis e reformas",
        texto:
          "Consulte as janelas mais estáveis do seu mapa antes de mudar de casa, mexer no seu lar ou assumir compromissos patrimoniais.",
      },
      {
        titulo: "Blindagem contra atritos dentro de casa",
        texto:
          "Saiba quando o ambiente familiar está mais sensível e evite comprar brigas desnecessárias com quem você mais ama.",
      },
      {
        titulo: "Fortalecimento das suas raízes e estrutura",
        texto:
          "Entenda o que traz segurança emocional real para você construir um lar que recarrega sua energia em vez de drená-la.",
      },
    ],
  },
  {
    id: "energia",
    angulo: 300,
    centroCurto: "Energia",
    tituloEsfera: "Energia e Saúde",
    Icon: Zap,
    headline: "Produtividade alta sem esgotamento, respeitando o ritmo real do seu corpo",
    subtitulo:
      "Você não tem a mesma bateria todos os dias. Saber quando acelerar e quando recarregar transforma sua rotina e sua disposição:",
    posStyle: { top: "31.5%", left: "18%" },
    pontos: [
      {
        titulo: "Aproveitamento máximo dos dias de pico",
        texto:
          "Identifique os dias em que sua vitalidade, foco e disciplina estão em alta para resolver o que é pesado com metade do esforço.",
      },
      {
        titulo: "Descanso estratégico sem peso na consciência",
        texto:
          "Reconheça os dias naturais de recolhimento do seu ciclo pessoal para pausar sem se culpar e voltar muito mais forte no dia seguinte.",
      },
      {
        titulo: "O momento certo para novos hábitos",
        texto:
          "Use as janelas de impulso físico do seu mapa para iniciar treinos, cuidados com a saúde e rotinas que realmente permanecem.",
      },
    ],
  },
];

type Props = {
  onCtaClick?: () => void;
};

export default function BlocoRadar6Areas({ onCtaClick }: Props) {
  const [areaIdx, setAreaIdx] = useState(2); // Inicia em Dinheiro e Prosperidade

  const areaAtual = AREAS[areaIdx] ?? AREAS[2]!;
  const IconAtivo = areaAtual.Icon;

  return (
    <section
      aria-label="A Bússola nas 6 áreas da sua vida"
      className="relative isolate w-full overflow-hidden bg-background py-14 sm:py-20 md:py-28"
    >
      {/* Brilho radial cósmico dourado */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(52% 42% at 50% 32%, color-mix(in oklab, var(--gold) 11%, transparent) 0%, transparent 74%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* Cabeçalho */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-[10.5px] font-bold uppercase tracking-[0.24em] text-gold-soft/80 sm:text-[11px]">
            Um guia prático para o seu momento atual
          </p>

          <h2 className="mt-2.5 font-display text-[1.75rem] font-semibold leading-[1.16] text-foreground sm:mt-3 sm:text-4xl md:text-[2.6rem]">
            Uma única Bússola guiando as decisões das{" "}
            <span className="text-gold-gradient italic">6 áreas da sua vida</span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-[14.5px] leading-relaxed text-muted-foreground sm:mt-4 sm:text-lg">
            Toque em cada esfera abaixo para girar a Bússola e ver o que você passa a enxergar no
            seu dia a dia:
          </p>
        </motion.div>

        {/* Palco Interativo com minmax(0,1fr) para impedir estouro de largura no mobile */}
        <div className="mt-8 grid w-full grid-cols-1 items-center gap-8 sm:mt-12 sm:gap-10 lg:mt-16 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-14">
          {/* Coluna Esquerda: Roda Interativa 100% proporcional e centralizada */}
          <div className="min-w-0 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: EASE }}
              className="relative mx-auto aspect-square w-full max-w-[336px] select-none sm:max-w-[440px] md:max-w-[490px]"
            >
              {/* Anéis astronômicos */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-[8%] animate-[spin_90s_linear_infinite] rounded-full border border-dashed border-gold/25"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-[16%] rounded-full border border-gold/25 shadow-[inset_0_0_50px_rgba(226,184,87,0.06)]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-[29%] rounded-full border border-gold/35"
                style={{
                  background:
                    "radial-gradient(circle, color-mix(in oklab, var(--gold) 14%, transparent) 0%, transparent 75%)",
                }}
              />

              {/* Camada SVG: Eixos e Agulha Dourada */}
              <svg
                viewBox="0 0 560 560"
                fill="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="bussolaNeedleGrad"
                    x1="280"
                    y1="280"
                    x2="280"
                    y2="78"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#e2b857" stopOpacity="0.12" />
                    <stop offset="65%" stopColor="#e2b857" stopOpacity="0.88" />
                    <stop offset="100%" stopColor="#fff3d1" stopOpacity="1" />
                  </linearGradient>
                </defs>

                <line
                  x1="280"
                  y1="74"
                  x2="280"
                  y2="486"
                  stroke="rgba(226,184,87,0.16)"
                  strokeDasharray="3 5"
                />
                <line
                  x1="101"
                  y1="176"
                  x2="459"
                  y2="384"
                  stroke="rgba(226,184,87,0.16)"
                  strokeDasharray="3 5"
                />
                <line
                  x1="459"
                  y1="176"
                  x2="101"
                  y2="384"
                  stroke="rgba(226,184,87,0.16)"
                  strokeDasharray="3 5"
                />

                <g
                  style={{
                    transformOrigin: "280px 280px",
                    transform: `rotate(${areaAtual.angulo}deg)`,
                    transition: "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <polygon
                    points="274,280 286,280 282,102 278,102"
                    fill="url(#bussolaNeedleGrad)"
                  />
                  <polygon points="280,82 270,110 280,103 290,110" fill="#f6dc99" />
                </g>
              </svg>

              {/* Núcleo Central da Bússola (dimensionado em % da roda para nunca truncar texto) */}
              <div className="absolute left-1/2 top-1/2 z-10 flex h-[25.5%] w-[25.5%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-gold bg-background/95 p-1.5 text-center shadow-[0_0_32px_rgba(226,184,87,0.3)]">
                <Compass className="h-4 w-4 text-gold sm:h-6 sm:w-6" />
                <span className="mt-0.5 font-display text-[8px] font-bold uppercase tracking-[0.12em] text-gold-soft sm:mt-1 sm:text-[10.5px]">
                  Sua Bússola
                </span>
                <span className="mt-0.5 text-[9px] font-medium text-muted-foreground sm:text-[11px]">
                  {areaAtual.centroCurto}
                </span>
              </div>

              {/* As 6 Esferas Clicáveis (dimensionadas em 25% da roda para caberem todas as palavras com folga) */}
              {AREAS.map((item, idx) => {
                const Icon = item.Icon;
                const ativo = idx === areaIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setAreaIdx(idx)}
                    aria-pressed={ativo}
                    style={item.posStyle}
                    className={`group absolute z-20 flex h-[25%] w-[25%] -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center rounded-full border px-1.5 text-center transition-all duration-300 active:scale-95 sm:px-2.5 ${
                      ativo
                        ? "scale-105 border-2 border-gold bg-[oklch(0.15_0.04_265/0.96)] shadow-[0_0_28px_rgba(226,184,87,0.5)] sm:scale-108"
                        : "border-gold/30 bg-[oklch(0.10_0.03_265/0.94)] hover:scale-105 hover:border-gold/70"
                    }`}
                  >
                    <Icon
                      className={`h-3.5 w-3.5 shrink-0 transition-transform duration-300 sm:h-5 sm:w-5 ${
                        ativo ? "scale-110 text-gold" : "text-gold/75 group-hover:text-gold"
                      }`}
                    />
                    <span
                      className={`mt-1 block max-w-full font-display text-[8.5px] font-semibold leading-[1.15] tracking-tight sm:mt-1.5 sm:text-[11.5px] ${
                        ativo ? "text-gold-soft" : "text-foreground"
                      }`}
                    >
                      {item.tituloEsfera}
                    </span>
                  </button>
                );
              })}
            </motion.div>
          </div>

          {/* Coluna Direita: Card de Direção Prática com min-w-0 e 100% contido na tela */}
          <div className="min-w-0 w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={areaAtual.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: EASE }}
                className="ds-vidro relative w-full overflow-hidden rounded-[22px] border border-gold/30 p-5 sm:rounded-[26px] sm:p-9"
              >
                {/* Cabeçalho do Pilar Selecionado */}
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-gold/35 bg-gold/10 text-gold sm:h-10 sm:w-10">
                    <IconAtivo className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-soft/80 sm:text-[10.5px]">
                      Área selecionada
                    </p>
                    <p className="truncate font-display text-base font-semibold text-gold sm:text-xl">
                      {areaAtual.tituloEsfera}
                    </p>
                  </div>
                </div>

                {/* Headline e Subtítulo diretos */}
                <h3 className="mt-4 font-display text-[1.25rem] font-semibold leading-snug text-foreground sm:mt-5 sm:text-[1.75rem]">
                  {areaAtual.headline}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground sm:mt-2.5 sm:text-[15px]">
                  {areaAtual.subtitulo}
                </p>

                {/* Os 3 poderes práticos dessa área */}
                <div className="mt-4 space-y-2.5 sm:mt-6 sm:space-y-3.5">
                  {areaAtual.pontos.map((ponto) => (
                    <div
                      key={ponto.titulo}
                      className="flex items-start gap-3 rounded-2xl border border-gold/15 bg-background/55 p-3.5 sm:gap-3.5 sm:p-4"
                    >
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold sm:h-6 sm:w-6">
                        <Check className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <h4 className="font-display text-[15px] font-semibold leading-snug text-foreground sm:text-[17px]">
                          {ponto.titulo}
                        </h4>
                        <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground sm:text-[14.5px]">
                          {ponto.texto}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Navegação rápida entre as 6 áreas + CTA */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 sm:mt-7 sm:pt-5">
                  <div className="flex items-center gap-1.5">
                    {AREAS.map((a, i) => (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => setAreaIdx(i)}
                        aria-label={`Ver ${a.tituloEsfera}`}
                        className={`h-2 cursor-pointer rounded-full transition-all ${
                          i === areaIdx ? "w-7 bg-gold" : "w-2 bg-white/20 hover:bg-white/40"
                        }`}
                      />
                    ))}
                  </div>

                  {onCtaClick && (
                    <button
                      type="button"
                      onClick={onCtaClick}
                      className="group inline-flex cursor-pointer items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-gold transition-colors hover:text-gold-soft"
                    >
                      <span>Destravar minha Bússola completa</span>
                      <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                    </button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
