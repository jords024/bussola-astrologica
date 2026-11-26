import { useEffect, useState } from "react";

/**
 * A faixa de prova social logo abaixo da VSL.
 *
 * O pedido original era um contador de "N pessoas assistindo agora"
 * com número inventado girando. Isso é uma afirmação específica e
 * falsa sobre o presente — o tipo de coisa que o art. 37 do CDC trata
 * como publicidade enganosa, e que qualquer pessoa descobre abrindo a
 * página em duas abas e vendo números diferentes para o mesmo instante.
 *
 * Então este componente tem dois modos:
 *
 * 1. AO VIVO (`endpoint`): busca o número real de pessoas assistindo
 *    agora e mostra. O efeito manada é o mesmo, e é verdade. Qualquer
 *    rota que devolva `{ "assistindo": 259 }` serve; o player já roda
 *    num backend seu (turb-front.aryaraj.shop), que é o lugar natural
 *    para expor isso.
 *
 * 2. SEM FONTE (padrão): cai no que é verificável — o número de mapas
 *    que o Crassus já leu e o tempo de profissão. Não diz "agora", não
 *    finge tempo real, e continua sendo prova social.
 *
 * O modo ao vivo só aparece quando há um número de verdade na mão. Se
 * a chamada falhar, a faixa some em vez de inventar: prova social que
 * não existe é pior do que nenhuma.
 */

type Props = {
  /** Rota que devolve { assistindo: number }. Sem ela, mostra o fixo. */
  endpoint?: string;
  /** De quanto em quanto tempo reconsultar, em segundos. */
  intervalo?: number;
};

const Ponto = () => (
  <span className="relative flex h-2 w-2 shrink-0">
    <span
      className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-70"
      style={{ background: "var(--ds-amber)" }}
    />
    <span
      className="relative inline-flex h-2 w-2 rounded-full"
      style={{ background: "var(--ds-amber)" }}
    />
  </span>
);

export default function ProvaAoVivo({ endpoint, intervalo = 30 }: Props) {
  const [assistindo, setAssistindo] = useState<number | null>(null);
  const [falhou, setFalhou] = useState(false);

  useEffect(() => {
    if (!endpoint) return;
    let vivo = true;

    const buscar = async () => {
      try {
        const r = await fetch(endpoint, { headers: { accept: "application/json" } });
        if (!r.ok) throw new Error(String(r.status));
        const dados: unknown = await r.json();
        const n =
          typeof dados === "object" && dados !== null && "assistindo" in dados
            ? Number((dados as { assistindo: unknown }).assistindo)
            : NaN;
        if (!vivo) return;
        if (Number.isFinite(n) && n >= 0) {
          setAssistindo(Math.floor(n));
          setFalhou(false);
        } else {
          throw new Error("resposta sem o campo assistindo");
        }
      } catch {
        // Falhou: a faixa ao vivo some. Não há número de reserva —
        // inventar aqui seria exatamente o que este componente evita.
        if (vivo) {
          setAssistindo(null);
          setFalhou(true);
        }
      }
    };

    void buscar();
    const t = setInterval(() => void buscar(), Math.max(10, intervalo) * 1000);
    return () => {
      vivo = false;
      clearInterval(t);
    };
  }, [endpoint, intervalo]);

  const aoVivo = endpoint && assistindo !== null && !falhou;

  return (
    <div className="mx-auto mt-4 flex w-full max-w-xl justify-center">
      {aoVivo ? (
        <span
          className="inline-flex items-center gap-2.5 rounded-full border px-4 py-2"
          style={{
            borderColor: "color-mix(in oklab, var(--ds-amber) 32%, transparent)",
            background: "color-mix(in oklab, var(--ds-amber) 8%, transparent)",
          }}
        >
          <Ponto />
          <span className="text-[13.5px] text-foreground">
            <strong className="font-semibold">{assistindo.toLocaleString("pt-BR")}</strong>{" "}
            {assistindo === 1 ? "pessoa assistindo" : "pessoas assistindo"} agora
          </span>
        </span>
      ) : (
        <span
          className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border px-4 py-2 text-center"
          style={{
            borderColor: "var(--ds-glass-border)",
            background: "var(--ds-glass)",
          }}
        >
          <span className="text-[13.5px] text-muted-foreground">
            <strong className="font-semibold text-foreground">+5.000 mapas</strong> lidos por
            Crassus
          </span>
          <span className="hidden text-muted-foreground/40 sm:inline">·</span>
          <span className="text-[13.5px] text-muted-foreground">
            <strong className="font-semibold text-foreground">+10 anos</strong> de profissão
          </span>
        </span>
      )}
    </div>
  );
}
