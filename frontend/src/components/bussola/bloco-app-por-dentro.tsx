import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, DoorOpen, CalendarDays, NotebookPen, Smartphone, WifiOff, Lock } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;

/* ------------------------------------------------------------------ *
 * As telas
 *
 * Reconstruí cada uma a partir do design system do app
 * (bussola-design-system/project): Cover, BigThree, TransitCard,
 * DayScrubber e TabBar, com os mesmos tokens de cor e a mesma escala.
 * Não inventei função nenhuma — o que está aqui é o que o app faz.
 *
 * Os dados são de exemplo, de propósito: uma pessoa chamada Bruna, um
 * dia concreto, um trânsito com data de fim. O README do design system
 * é explícito sobre isso — "Marte na sua Casa 10, até 28 de dezembro",
 * nunca "energias intensas se aproximam". Tela de vendas com texto
 * genérico é o que faz a pessoa achar que não vai receber nada.
 * ------------------------------------------------------------------ */

const Rotulo = ({ children, cor = "ink" }: { children: React.ReactNode; cor?: "ink" | "amber" | "rebel" }) => (
  <span
    className="text-[9px] font-semibold uppercase tracking-[0.14em]"
    style={{
      color:
        cor === "amber" ? "var(--ds-amber)" : cor === "rebel" ? "var(--ds-rebel)" : "var(--ds-ink-muted)",
    }}
  >
    {children}
  </span>
);

const CartaoTransito = ({
  planeta,
  casa,
  ate,
  estado,
  texto,
}: {
  planeta: string;
  casa: string;
  ate: string;
  estado: "Porta aberta" | "Atrito";
  texto: string;
}) => (
  <div
    className="rounded-[18px] border p-3.5"
    style={{
      background: "var(--ds-glass)",
      borderColor: "var(--ds-glass-border)",
    }}
  >
    <div className="flex items-start justify-between gap-2">
      <div>
        <p className="text-[15px] font-semibold leading-tight" style={{ color: "var(--ds-ink)" }}>
          {planeta} na sua {casa}
        </p>
        <p className="mt-1 whitespace-nowrap text-[11px]" style={{ color: "var(--ds-ink-muted)" }}>
          até {ate}
        </p>
      </div>
      <span
        className="shrink-0 rounded-full px-2 py-0.5 text-[9px] font-semibold"
        style={{
          color: estado === "Porta aberta" ? "var(--ds-amber)" : "var(--ds-rebel)",
          background:
            estado === "Porta aberta"
              ? "color-mix(in oklab, var(--ds-amber) 14%, transparent)"
              : "color-mix(in oklab, var(--ds-rebel) 14%, transparent)",
        }}
      >
        {estado}
      </span>
    </div>
    <p className="mt-2.5 text-[11.5px] leading-[1.5]" style={{ color: "var(--ds-ink-muted)" }}>
      {texto}
    </p>
  </div>
);

const TelaLeitura = () => (
  <div className="flex h-full flex-col gap-3 px-4 pt-5">
    <div>
      <Rotulo>Quinta, 27 de novembro</Rotulo>
      <p
        className="mt-1 text-[26px] leading-[1.05]"
        style={{ fontFamily: "var(--font-display)", fontStyle: "italic", color: "var(--ds-ink)" }}
      >
        A leitura da Bruna
      </p>
    </div>

    {/* o seletor de dia */}
    <div
      className="flex items-center justify-between rounded-full px-1 py-1"
      style={{ background: "var(--ds-glass)", border: "1px solid var(--ds-glass-border)" }}
    >
      {["24", "25", "26", "27", "28", "29"].map((d) => (
        <span
          key={d}
          className="rounded-full px-2.5 py-1 text-[11px] font-semibold"
          style={
            d === "27"
              ? { background: "var(--ds-amber)", color: "var(--ds-on-amber)" }
              : { color: "var(--ds-ink-muted)" }
          }
        >
          {d}
        </span>
      ))}
    </div>

    <div className="flex flex-col gap-2.5">
      <CartaoTransito
        planeta="Vênus"
        casa="Casa 2"
        ate="12 de dezembro"
        estado="Porta aberta"
        texto="Sua maior janela financeira do trimestre. Semana ideal para fechar contratos, cobrar o que te devem e exigir seu valor cheio sem dar desconto."
      />
      <CartaoTransito
        planeta="Marte"
        casa="Casa 10"
        ate="28 de dezembro"
        estado="Atrito"
        texto="Risco de choque com sócios, chefes ou clientes difíceis. Não compre briga no calor de hoje: segure a resposta e imponha seus termos na sexta-feira."
      />
    </div>
  </div>
);

const TelaBussola = () => (
  <div className="flex h-full flex-col gap-4 px-4 pt-5">
    <div>
      <Rotulo>Minha Bússola</Rotulo>
      <p
        className="mt-1 text-[26px] leading-[1.05]"
        style={{ fontFamily: "var(--font-display)", fontStyle: "italic", color: "var(--ds-ink)" }}
      >
        A bússola da Bruna
      </p>
    </div>

    {/* o anel do céu: geometria, nunca estrelinha brilhando */}
    <div className="flex justify-center py-1">
      <svg viewBox="0 0 160 160" className="h-[132px] w-[132px]" aria-hidden="true">
        <circle cx="80" cy="80" r="74" fill="none" stroke="var(--ds-line)" strokeWidth="1" />
        <circle cx="80" cy="80" r="56" fill="none" stroke="var(--ds-line)" strokeWidth="1" />
        <circle cx="80" cy="80" r="34" fill="none" stroke="var(--ds-line)" strokeWidth="1" />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={80 + 34 * Math.cos(a)}
              y1={80 + 34 * Math.sin(a)}
              x2={80 + 74 * Math.cos(a)}
              y2={80 + 74 * Math.sin(a)}
              stroke="var(--ds-line)"
              strokeWidth="0.75"
            />
          );
        })}
        <circle cx={80 + 65 * Math.cos(-0.9)} cy={80 + 65 * Math.sin(-0.9)} r="4" fill="var(--ds-amber)" />
        <circle cx={80 + 45 * Math.cos(2.1)} cy={80 + 45 * Math.sin(2.1)} r="3" fill="var(--ds-lavender)" />
        <circle cx={80 + 62 * Math.cos(1.3)} cy={80 + 62 * Math.sin(1.3)} r="3" fill="var(--ds-lavender)" />
      </svg>
    </div>

    {/* o trio */}
    <div className="grid grid-cols-3 gap-2">
      {[
        { t: "Sol", s: "Peixes", f: "sente antes" },
        { t: "Lua", s: "Virgem", f: "cuida resolvendo" },
        { t: "Asc", s: "Leão", f: "entra chegando" },
      ].map((x) => (
        <div
          key={x.t}
          className="rounded-[16px] border p-2.5 text-center"
          style={{ background: "var(--ds-glass)", borderColor: "var(--ds-glass-border)" }}
        >
          <Rotulo>{x.t}</Rotulo>
          <p className="mt-1 text-[13px] font-semibold" style={{ color: "var(--ds-ink)" }}>
            {x.s}
          </p>
          <p className="mt-1 text-[9.5px] leading-tight" style={{ color: "var(--ds-ink-muted)" }}>
            {x.f}
          </p>
        </div>
      ))}
    </div>
  </div>
);

const TelaData = () => (
  <div className="flex h-full flex-col gap-4 px-4 pt-5">
    <div>
      <Rotulo>Escolher data</Rotulo>
      <p
        className="mt-1 text-[26px] leading-[1.05]"
        style={{ fontFamily: "var(--font-display)", fontStyle: "italic", color: "var(--ds-ink)" }}
      >
        9 de janeiro
      </p>
      <p className="mt-1 text-[11px]" style={{ color: "var(--ds-ink-muted)" }}>
        daqui a 43 dias
      </p>
    </div>

    <div
      className="rounded-[18px] border p-4"
      style={{ background: "var(--ds-glass)", borderColor: "var(--ds-glass-border)" }}
    >
      <Rotulo cor="amber">O dia da reunião</Rotulo>
      <p className="mt-2 text-[13px] leading-[1.55]" style={{ color: "var(--ds-ink)" }}>
        Mercúrio volta a andar para a frente dois dias antes. Para assinar contrato e fechar
        proposta, é melhor do que hoje.
      </p>
    </div>

    <div className="grid grid-cols-7 gap-1.5">
      {Array.from({ length: 21 }).map((_, i) => (
        <span
          key={i}
          className="flex h-6 items-center justify-center rounded-md text-[10px] font-medium"
          style={
            i === 9
              ? { background: "var(--ds-amber)", color: "var(--ds-on-amber)" }
              : {
                  background: "var(--ds-glass)",
                  color: "var(--ds-ink-muted)",
                  border: "1px solid var(--ds-glass-border)",
                }
          }
        >
          {i + 1}
        </span>
      ))}
    </div>
  </div>
);

const TelaDiario = () => (
  <div className="flex h-full flex-col gap-3.5 px-4 pt-5">
    <div>
      <Rotulo>Diário</Rotulo>
      <p
        className="mt-1 text-[26px] leading-[1.05]"
        style={{ fontFamily: "var(--font-display)", fontStyle: "italic", color: "var(--ds-ink)" }}
      >
        O seu padrão
      </p>
    </div>

    {[
      { d: "26 nov", c: "Apresentei a proposta com valor cheio. Cliente fechou na hora sem pedir desconto.", t: "Vênus · Casa 2" },
      { d: "21 nov", c: "Segurei uma conversa tensa no relacionamento. Evitei uma briga enorme.", t: "Lua · Casa 7" },
      { d: "14 nov", c: "Respeitei meu dia de pausa sem culpa. No dia seguinte produzi o dobro.", t: "Lua · Casa 12" },
    ].map((x) => (
      <div
        key={x.d}
        className="rounded-[16px] border p-3"
        style={{ background: "var(--ds-glass)", borderColor: "var(--ds-glass-border)" }}
      >
        <div className="flex items-center justify-between">
          <Rotulo>{x.d}</Rotulo>
          <Rotulo cor="amber">{x.t}</Rotulo>
        </div>
        <p className="mt-1.5 text-[12px] leading-[1.5]" style={{ color: "var(--ds-ink)" }}>
          {x.c}
        </p>
      </div>
    ))}
  </div>
);

const TELAS = [
  {
    id: "leitura",
    icon: Compass,
    nome: "A leitura de hoje",
    frase: "Você abre e já está lá: o que o céu está fazendo com você agora, e até quando.",
    tela: <TelaLeitura />,
    aba: 0,
  },
  {
    id: "bussola",
    icon: DoorOpen,
    nome: "Minha Bússola",
    frase: "O seu mapa montado uma vez: o anel do seu céu, o seu Sol, a sua Lua e o seu Ascendente.",
    tela: <TelaBussola />,
    aba: 1,
  },
  {
    id: "data",
    icon: CalendarDays,
    nome: "Qualquer data",
    frase: "Arraste até o dia da reunião e leia aquele dia contra o seu mapa, antes de marcar.",
    tela: <TelaData />,
    aba: 2,
  },
  {
    id: "diario",
    icon: NotebookPen,
    nome: "Diário",
    frase: "Você anota o que aconteceu e o app guarda ao lado do céu daquele dia.",
    tela: <TelaDiario />,
    aba: 3,
  },
] as const;

const ABAS = [
  { icon: Compass, nome: "Hoje" },
  { icon: DoorOpen, nome: "Bússola" },
  { icon: CalendarDays, nome: "Datas" },
  { icon: NotebookPen, nome: "Diário" },
];

/** O aparelho. Moldura escura, tela com o céu do app, tab bar de vidro. */
const Aparelho = ({ children, abaAtiva }: { children: React.ReactNode; abaAtiva: number }) => (
  <div
    className="relative mx-auto w-[278px] shrink-0 rounded-[42px] p-2.5 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.85)] sm:w-[300px]"
    style={{ background: "#17161f", border: "1px solid rgba(255,255,255,0.1)" }}
  >
    <div
      className="relative h-[560px] overflow-hidden rounded-[34px] sm:h-[600px]"
      style={{
        background: "var(--ds-ground)",
        backgroundImage:
          "radial-gradient(ellipse 110% 46% at 50% -6%, color-mix(in oklab, var(--ds-lavender-brand) 34%, transparent), transparent 70%)",
      }}
    >
      {/* a ilha do topo */}
      <div className="absolute left-1/2 top-2.5 z-20 h-5 w-[86px] -translate-x-1/2 rounded-full bg-black/85" />

      <div className="h-full pb-[72px] pt-7">{children}</div>

      {/* tab bar de vidro, com o indicador no item ativo */}
      <div
        className="absolute inset-x-3 bottom-3 flex items-center justify-around rounded-[22px] px-1.5 py-2"
        style={{
          background: "var(--ds-glass-strong)",
          border: "1px solid var(--ds-glass-border)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
        }}
      >
        {ABAS.map((a, i) => {
          const Icon = a.icon;
          const ativo = i === abaAtiva;
          return (
            <span
              key={a.nome}
              className="flex flex-col items-center gap-1 rounded-2xl px-2.5 py-1 transition-colors"
              style={ativo ? { background: "var(--ds-glass-strong)" } : undefined}
            >
              <Icon
                className="h-4 w-4"
                style={{ color: ativo ? "var(--ds-lavender)" : "var(--ds-ink-muted)" }}
              />
              <span
                className="text-[8.5px] font-semibold"
                style={{ color: ativo ? "var(--ds-lavender)" : "var(--ds-ink-muted)" }}
              >
                {a.nome}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  </div>
);

export default function BlocoAppPorDentro() {
  const [ativa, setAtiva] = useState(0);
  // noUncheckedIndexedAccess está ligado: o índice vem do próprio estado,
  // mas o tipo não sabe disso. O fallback é a primeira tela.
  const atual = TELAS[ativa] ?? TELAS[0];

  return (
    <section
      aria-label="O aplicativo por dentro"
      className="relative isolate w-full overflow-hidden bg-background py-20 md:py-28"
    >
      <div className="relative mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="text-center"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold-soft/80">
            Por dentro do seu novo guia de decisões
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
            Em 30 segundos pela manhã, você já sabe onde está o dinheiro, onde está o perigo e quando agir
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-relaxed text-muted-foreground sm:text-base">
            Toque em cada aba abaixo para explorar o aplicativo real que vai guiar suas decisões
            financeiras, amorosas e profissionais assim que o seu acesso for confirmado:
          </p>
        </motion.div>

        <div className="mt-12 flex flex-col items-center gap-10 md:flex-row md:items-start md:gap-14">
          {/* o aparelho */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <Aparelho abaAtiva={atual.aba}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={atual.id}
                  initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full"
                >
                  {atual.tela}
                </motion.div>
              </AnimatePresence>
            </Aparelho>
          </motion.div>

          {/* a lista de telas */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
            className="flex w-full flex-col gap-3"
          >
            {TELAS.map((t, i) => {
              const Icon = t.icon;
              const ativo = i === ativa;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setAtiva(i)}
                  aria-pressed={ativo}
                  className="flex cursor-pointer items-start gap-4 rounded-2xl border p-5 text-left transition-colors"
                  style={{
                    background: ativo ? "var(--ds-glass-strong)" : "var(--ds-glass)",
                    borderColor: ativo ? "color-mix(in oklab, var(--ds-amber) 40%, transparent)" : "var(--ds-glass-border)",
                  }}
                >
                  <Icon
                    className="mt-0.5 h-5 w-5 shrink-0"
                    style={{ color: ativo ? "var(--ds-amber)" : "var(--ds-ink-muted)" }}
                  />
                  <span>
                    <span className="block font-display text-lg font-semibold text-foreground">
                      {t.nome}
                    </span>
                    <span className="mt-1.5 block text-[14.5px] leading-relaxed text-muted-foreground">
                      {t.frase}
                    </span>
                  </span>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* as três garantias de que é mesmo um app, e de que ele abre */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          className="mt-12 grid gap-4 sm:grid-cols-3"
        >
          {[
            {
              icon: Smartphone,
              titulo: "No iPhone e no Android",
              corpo: "Abre no navegador do celular e fica na sua tela de início como qualquer outro app.",
            },
            {
              icon: WifiOff,
              titulo: "Sem instalar nada",
              corpo: "Você recebe o acesso e entra. Não ocupa espaço no aparelho e atualiza sozinho.",
            },
            {
              icon: Lock,
              titulo: "A sua conta é sua",
              corpo: "Mapa, diário e histórico ficam guardados na sua conta e acompanham você de aparelho para aparelho.",
            },
          ].map((x) => {
            const Icon = x.icon;
            return (
              <div key={x.titulo} className="ds-vidro p-5">
                <Icon className="h-5 w-5 text-gold" />
                <h3 className="mt-3 font-display text-lg font-semibold text-foreground">
                  {x.titulo}
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">{x.corpo}</p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
